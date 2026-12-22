import * as vscode from 'vscode';
import { COMMAND_DOCS, PRESET_VAR_DOCS } from './docs';

/**
 * Scan the current .mos document for user-defined variables ($foo = ..., > $foo, for $foo ...).
 */
function collectScriptVariables(doc: vscode.TextDocument): Set<string> {
  const vars = new Set<string>();
  const text = doc.getText();
  const patterns = [
    /^\s*(\$[A-Za-z_][A-Za-z0-9_]*)(?:\[[^\]]+\])?\s*=/gm,
    />\s*(\$[A-Za-z_][A-Za-z0-9_]*)/g,
    /^\s*for\s+(\$[A-Za-z_][A-Za-z0-9_]*)\b/gm,
  ];
  for (const rx of patterns) {
    let m: RegExpExecArray | null;
    while ((m = rx.exec(text)) !== null) {
      if (!PRESET_VAR_DOCS[m[1]]) {
        vars.add(m[1]);
      }
    }
  }
  return vars;
}

/**
 * Scan the current .mos document for MO groups created with `ma` / `lma`.
 */
function collectMoGroups(doc: vscode.TextDocument): Set<string> {
  const groups = new Set<string>();
  const rx = /^\s*l?ma[i]?\s+([A-Za-z_][A-Za-z0-9_-]*)\b/gm;
  const text = doc.getText();
  let m: RegExpExecArray | null;
  while ((m = rx.exec(text)) !== null) {
    groups.add(m[1]);
  }
  return groups;
}

export function createCompletionProvider(): vscode.CompletionItemProvider {
  return {
    provideCompletionItems(
      doc: vscode.TextDocument,
      position: vscode.Position
    ): vscode.CompletionItem[] | undefined {
      const linePrefix = doc.lineAt(position.line).text.slice(0, position.character);
      const trimmedPrefix = linePrefix.trimStart();

      // Ignore comment lines (# or //) and inline comments
      if (trimmedPrefix.startsWith('#') || trimmedPrefix.startsWith('//') || /\s(?:#|\/\/)/.test(linePrefix)) {
        return undefined;
      }

      // 1. Variable completion right after `$` (works everywhere, including `!` shell lines)
      const varMatch = linePrefix.match(/\$[A-Za-z0-9_]*$/);
      if (varMatch) {
        const startCol = position.character - varMatch[0].length;
        // Replace the `$...` span so accepting `$nodename` doesn't create `$$nodename`
        const replaceRange = new vscode.Range(position.line, startCol, position.line, position.character);
        const items: vscode.CompletionItem[] = [];

        for (const [name, desc] of Object.entries(PRESET_VAR_DOCS)) {
          const item = new vscode.CompletionItem(name, vscode.CompletionItemKind.Constant);
          item.detail = 'MoShell preset variable';
          item.documentation = new vscode.MarkdownString(desc);
          item.range = replaceRange;
          items.push(item);
        }

        for (const name of collectScriptVariables(doc)) {
          const item = new vscode.CompletionItem(name, vscode.CompletionItemKind.Variable);
          item.detail = 'Script variable';
          item.range = replaceRange;
          items.push(item);
        }

        return items;
      }

      // Do not suggest MoShell commands on Linux shell escape lines (`!` or `l `)
      if (trimmedPrefix.startsWith('!') || /^l\s+/.test(trimmedPrefix)) {
        return undefined;
      }

      // 2. MO group completion after `for $mo in `
      if (/^\s*for\s+\$[A-Za-z_][A-Za-z0-9_]*\s+in\s+[A-Za-z0-9_-]*$/.test(linePrefix)) {
        const items: vscode.CompletionItem[] = [];
        for (const grp of collectMoGroups(doc)) {
          const item = new vscode.CompletionItem(grp, vscode.CompletionItemKind.Struct);
          item.detail = 'MO group defined via ma/lma';
          items.push(item);
        }
        return items;
      }

      // 3. Command completion at the start of a line
      if (/^\s*[A-Za-z0-9_+-]*$/.test(linePrefix)) {
        const items: vscode.CompletionItem[] = [];

        for (const [cmd, docEntry] of Object.entries(COMMAND_DOCS)) {
          const item = new vscode.CompletionItem(cmd, vscode.CompletionItemKind.Function);
          item.detail = `[${docEntry.category}] ${docEntry.syntax}`;
          const md = new vscode.MarkdownString(docEntry.summary);
          if (docEntry.tip) {
            md.appendMarkdown(`\n\n*Tip:* ${docEntry.tip}`);
          }
          item.documentation = md;
          items.push(item);

          // Also suggest the `l`-prefixed LDN variant (lget, lhget, lpr, lst, lma, ...)
          if (docEntry.supportsLPrefix) {
            const lCmd = `l${cmd}`;
            const lItem = new vscode.CompletionItem(lCmd, vscode.CompletionItemKind.Function);
            lItem.detail = `[${docEntry.category} · LDN+children] ${docEntry.syntax}`;
            lItem.documentation = new vscode.MarkdownString(
              `${docEntry.summary}\n\n> **\`l\`-prefix:** matches **LDN including children**.`
            );
            items.push(lItem);
          }
        }

        return items;
      }

      return undefined;
    },
  };
}
