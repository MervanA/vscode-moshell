import * as vscode from 'vscode';
import { lookupCommandDoc, PRESET_VAR_DOCS } from './docs';

const L_PREFIX_MO_CMD = /^l(?:get|hget|kget|zget|pr|prs|prm|ma|mr|st|lk|set|eset|rset|bl|deb|acl|acc|del|rdel|diff|pget|hpget)/;

/**
 * Explain what MoShell will match for an MO target token (FDN / LDN / RDN / regex).
 */
function explainMoTarget(token: string, lineCommand: string): vscode.MarkdownString | undefined {
  // Only analyze tokens that look like MO Class=ID (or comma-separated paths)
  if (!/^\^?[A-Za-z][A-Za-z0-9_[\].]*=[^\s,;]+/.test(token)) {
    return undefined;
  }

  const isLCommand = L_PREFIX_MO_CMD.test(lineCommand);
  const hasComma = token.includes(',');
  const isFdn = /(?:^|,)(?:SubNetwork|MeContext)=/i.test(token);
  const hasStartAnchor = token.startsWith('^');
  const hasEndAnchor = token.endsWith('$');
  const hasRegexMeta = /\.\*|\.\+|\.\?|\[[^\]]+\]|\|/.test(token);
  const isLowercaseClass = /^[a-z]/.test(token.replace(/^\^/, ''));

  const md = new vscode.MarkdownString();
  md.isTrusted = false;

  if (isFdn) {
    md.appendMarkdown(`**MO Target — FDN (Full Distinguished Name)**\n\n`);
    md.appendCodeblock(token, 'moshell');
    md.appendMarkdown(`Includes network prefix (\`SubNetwork=\` / \`MeContext=\`).`);
  } else if (isLCommand) {
    md.appendMarkdown(`**MO Target — LDN + Children** (\`${lineCommand}\`)\n\n`);
    md.appendCodeblock(token, 'moshell');
    md.appendMarkdown(`Because \`${lineCommand}\` uses the \`l\`-prefix, MoShell matches this **LDN and all descendant MOs** below it.`);
  } else if (hasComma) {
    md.appendMarkdown(`**MO Target — LDN (Excludes Children)**\n\n`);
    md.appendCodeblock(token, 'moshell');
    md.appendMarkdown(`Comma present without an \`l\`-prefix: matches the **LDN path** itself, excluding child MOs.`);
  } else if (hasStartAnchor && hasEndAnchor && !hasRegexMeta) {
    md.appendMarkdown(`**MO Target — Exact Anchored RDN**\n\n`);
    md.appendCodeblock(token, 'moshell');
    md.appendMarkdown(`Anchored with \`^...$\`: matches only this exact RDN.`);
  } else if (hasRegexMeta || hasStartAnchor || hasEndAnchor) {
    md.appendMarkdown(`**MO Target — Regex RDN Filter**\n\n`);
    md.appendCodeblock(token, 'moshell');
    md.appendMarkdown(
      `Matches RDNs using a case-insensitive regular expression${isLowercaseClass ? ' (lowercase class names are matched case-insensitively in MoShell)' : ''}.`
    );
  } else {
    // Plain Class=Id like EUtranCellFDD=1
    const sampleExact = `^${token}$`;
    md.appendMarkdown(`**MO Target — Unanchored RDN Regex**\n\n`);
    md.appendCodeblock(token, 'moshell');
    md.appendMarkdown(
      `MoShell treats filters as case-insensitive regexes—unanchored \`${token}\` can also match IDs like \`${token}0\` or \`${token}1\`. ` +
      `Use \`${sampleExact}\` (or \`safe+\`) when you need an exact match.`
    );
  }

  return md;
}

export function createHoverProvider(): vscode.HoverProvider {
  return {
    provideHover(doc: vscode.TextDocument, position: vscode.Position): vscode.Hover | undefined {
      const lineText = doc.lineAt(position.line).text;
      const trimmed = lineText.trim();

      // Ignore blank lines and comments (# or //)
      if (!trimmed || trimmed.startsWith('#') || trimmed.startsWith('//')) {
        return undefined;
      }

      // Ignore cursor positioned inside an inline # or // comment
      const beforeCursor = lineText.slice(0, position.character);
      if (/(?:^|\s)(?:#|\/\/)/.test(beforeCursor)) {
        return undefined;
      }

      const isShellLine = trimmed.startsWith('!') || /^l\s+/.test(trimmed);

      // 1. Check for preset $variable under cursor (works even inside `!` shell lines)
      const varRange = doc.getWordRangeAtPosition(position, /\$[A-Za-z0-9_]+/);
      if (varRange) {
        const varName = doc.getText(varRange);
        const varDoc = PRESET_VAR_DOCS[varName];
        if (varDoc) {
          const md = new vscode.MarkdownString();
          md.appendMarkdown(`**MoShell Preset Variable** \`${varName}\`\n\n${varDoc}`);
          return new vscode.Hover(md, varRange);
        }
        return undefined;
      }

      // Stop here for Linux shell lines (! or "l ") so we don't show MoShell docs on grep/awk
      if (isShellLine) {
        return undefined;
      }

      // Identify the leading command on this line
      const firstTokenMatch = lineText.match(/^\s*([^\s#]+)/);
      const firstToken = firstTokenMatch ? firstTokenMatch[1] : '';
      const firstTokenStart = firstTokenMatch ? lineText.indexOf(firstToken) : -1;
      const firstTokenEnd = firstTokenStart + firstToken.length;

      // 2. If cursor is on the leading command, show command documentation
      if (position.character >= firstTokenStart && position.character <= firstTokenEnd) {
        const result = lookupCommandDoc(firstToken);
        if (result) {
          const { doc: cmdDoc, usedLPrefix } = result;
          const md = new vscode.MarkdownString();
          md.appendMarkdown(`**\`${firstToken}\`** *(${cmdDoc.category})*\n\n`);
          md.appendCodeblock(cmdDoc.syntax, 'moshell');
          md.appendMarkdown(`${cmdDoc.summary}`);
          if (usedLPrefix) {
            md.appendMarkdown(`\n\n> **\`l\`-prefix active:** matches **LDN including children**.`);
          }
          if (cmdDoc.tip) {
            md.appendMarkdown(`\n\n*Tip:* ${cmdDoc.tip}`);
          }
          return new vscode.Hover(md, new vscode.Range(position.line, firstTokenStart, position.line, firstTokenEnd));
        }
      }

      // 3. Check for MO target (FDN / LDN / RDN / regex) under cursor
      const moRange = doc.getWordRangeAtPosition(position, /\^?[A-Za-z0-9_[\].=$,|*+?\\-]+/);
      if (moRange) {
        const token = doc.getText(moRange);
        const moMd = explainMoTarget(token, firstToken);
        if (moMd) {
          return new vscode.Hover(moMd, moRange);
        }
      }

      return undefined;
    },
  };
}
