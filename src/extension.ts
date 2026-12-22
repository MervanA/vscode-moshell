import * as vscode from 'vscode';
import { createHoverProvider } from './hover';
import { createCompletionProvider } from './completion';

interface OpenBlock {
  kind: 'if' | 'for' | 'func';
  line: number;
}

const EXPECTED_CLOSER: Record<OpenBlock['kind'], string> = {
  if: 'fi',
  for: 'done',
  func: 'endfunc',
};

export function activate(context: vscode.ExtensionContext): void {
  // Bucket that holds squiggly-line warnings/errors for MoShell files
  const diagnostics = vscode.languages.createDiagnosticCollection('moshell');

  const runLint = (doc: vscode.TextDocument): void => {
    if (doc.languageId !== 'moshell') {
      return;
    }
    diagnostics.set(doc.uri, lintMoshell(doc));
  };

  // Lint any .mos files that are already open when the extension activates
  vscode.workspace.textDocuments.forEach(runLint);

  context.subscriptions.push(
    diagnostics,
    vscode.workspace.onDidOpenTextDocument(runLint),
    vscode.workspace.onDidChangeTextDocument((event) => runLint(event.document)),
    vscode.workspace.onDidCloseTextDocument((doc) => diagnostics.delete(doc.uri)),
    vscode.languages.registerHoverProvider('moshell', createHoverProvider()),
    vscode.languages.registerCompletionItemProvider('moshell', createCompletionProvider(), '$')
  );
}

export function deactivate(): void {
  // Nothing to clean up manually; context.subscriptions disposes everything.
}

/**
 * Strip inline comments (# ...) and backtick shell captures (`...`)
 * so MoShell operator checks don't false-positive on Linux/Perl code.
 */
function stripEmbeddedShellAndComments(line: string): string {
  // Replace backtick-quoted Unix commands with a safe placeholder
  const withoutBackticks = line.replace(/`[^`]*`/g, '""');
  // Strip trailing comments (# or //) preceded by whitespace
  return withoutBackticks.replace(/\s+(?:#|\/\/).*$/, '').trim();
}

function lintMoshell(doc: vscode.TextDocument): vscode.Diagnostic[] {
  const issues: vscode.Diagnostic[] = [];
  const blockStack: OpenBlock[] = [];
  let safeMode = false;

  for (let i = 0; i < doc.lineCount; i++) {
    const lineObj = doc.lineAt(i);
    const trimmed = lineObj.text.trim();

    // Skip blank lines, full-line comments (# or //), and Linux shell escapes (! or "l ")
    if (
      !trimmed ||
      trimmed.startsWith('#') ||
      trimmed.startsWith('//') ||
      trimmed.startsWith('!') ||
      /^l\s+/.test(trimmed)
    ) {
      continue;
    }

    const code = stripEmbeddedShellAndComments(trimmed);
    const lineRange = lineObj.range;

    // Track safe+ / safe- strict MO matching mode
    if (/^safe\+$/.test(code)) {
      safeMode = true;
      continue;
    }
    if (/^safe-$/.test(code)) {
      safeMode = false;
      continue;
    }

    // -------------------------------------------------------------------------
    // Block tracking: if/fi, for/done, func/endfunc, nesting & else checks
    // -------------------------------------------------------------------------
    if (/^if\b/.test(code)) {
      if (blockStack.some((b) => b.kind === 'if')) {
        issues.push(
          new vscode.Diagnostic(
            lineRange,
            'MoShell does not support nested `if` statements (`if` inside `if`). Extract the inner logic into a `func` instead.',
            vscode.DiagnosticSeverity.Error
          )
        );
      }
      blockStack.push({ kind: 'if', line: i });
    } else if (/^for\b/.test(code)) {
      if (blockStack.some((b) => b.kind === 'for')) {
        issues.push(
          new vscode.Diagnostic(
            lineRange,
            'MoShell does not support nested `for` loops (`for` inside `for`). Extract the inner loop into a `func` instead.',
            vscode.DiagnosticSeverity.Error
          )
        );
      }
      blockStack.push({ kind: 'for', line: i });
    } else if (/^func\b/.test(code)) {
      blockStack.push({ kind: 'func', line: i });
    } else if (/^(?:else|elif)\S*/.test(code)) {
      const top = blockStack[blockStack.length - 1];
      const isValidElse = /^else$/.test(code);
      const isValidElseIf = /^else\s+if\s+.+/.test(code);

      if (!isValidElse && !isValidElseIf) {
        issues.push(
          new vscode.Diagnostic(
            lineRange,
            'Invalid `else` syntax — MoShell requires `else` (alone on its line) or `else if <condition>`.',
            vscode.DiagnosticSeverity.Error
          )
        );
      } else if (!top || top.kind !== 'if') {
        issues.push(
          new vscode.Diagnostic(
            lineRange,
            `\`${isValidElse ? 'else' : 'else if'}\` can only be used inside an \`if\` block.`,
            vscode.DiagnosticSeverity.Error
          )
        );
      }
    } else if (/^(fi|done|endfunc)\b/.test(code)) {
      const closer = code.match(/^(fi|done|endfunc)\b/)![1];
      const top = blockStack[blockStack.length - 1];

      if (!top) {
        issues.push(
          new vscode.Diagnostic(
            lineRange,
            `Unexpected \`${closer}\` with no matching opening block.`,
            vscode.DiagnosticSeverity.Error
          )
        );
      } else if (EXPECTED_CLOSER[top.kind] !== closer) {
        issues.push(
          new vscode.Diagnostic(
            lineRange,
            `Mismatched \`${closer}\`: expected \`${EXPECTED_CLOSER[top.kind]}\` to close \`${top.kind}\` opened on line ${top.line + 1}.`,
            vscode.DiagnosticSeverity.Error
          )
        );
      } else {
        blockStack.pop();
      }
    }

    // -------------------------------------------------------------------------
    // Rule 1: `sleep` inside a `for` loop hangs on abort (use `wait`)
    // -------------------------------------------------------------------------
    const insideForLoop = blockStack.some((b) => b.kind === 'for');
    if (insideForLoop && /^sleep\b/.test(code)) {
      issues.push(
        new vscode.Diagnostic(
          lineRange,
          'Use `wait` instead of `sleep` inside a `for` loop (`sleep` hangs on loop abort).',
          vscode.DiagnosticSeverity.Warning
        )
      );
    }

    // -------------------------------------------------------------------------
    // Rule 2: `lt all` is slow and memory-heavy on large RadioNodes
    // -------------------------------------------------------------------------
    if (/^lt\s+all\b/.test(code)) {
      issues.push(
        new vscode.Diagnostic(
          lineRange,
          'Avoid `lt all` in batch scripts — load only the MO classes you need.',
          vscode.DiagnosticSeverity.Information
        )
      );
    }

    // -------------------------------------------------------------------------
    // Rule 3: Variable assignment spacing & single arithmetic op per line
    // -------------------------------------------------------------------------
    if (/^\$[A-Za-z_][A-Za-z0-9_]*(?:\[[^\]]+\])?\s*=/.test(code)) {
      const hasSpacesAroundEquals = /^\$[A-Za-z_][A-Za-z0-9_]*(?:\[[^\]]+\])?\s+=(?:\s+|$)/.test(code);
      if (!hasSpacesAroundEquals) {
        issues.push(
          new vscode.Diagnostic(
            lineRange,
            'MoShell variable assignments require spaces around `=` (e.g. `$var = value`).',
            vscode.DiagnosticSeverity.Error
          )
        );
      } else {
        // Check for >1 arithmetic operator on one line (skip string replacement `-s`/`-r` and quotes)
        const rhs = code.replace(/^\$[A-Za-z_][A-Za-z0-9_]*(?:\[[^\]]+\])?\s+=\s*/, '');
        if (!rhs.includes(' -s ') && !rhs.includes('"') && !rhs.includes("'")) {
          const arithOps = rhs.match(/\s[+\-*/]\s/g);
          if (arithOps && arithOps.length > 1) {
            issues.push(
              new vscode.Diagnostic(
                lineRange,
                'MoShell allows only one arithmetic operation per line (e.g. `$a = $b + $c`, not `$a = $b + $c + $d`).',
                vscode.DiagnosticSeverity.Error
              )
            );
          }
        }
      }
    }

    // -------------------------------------------------------------------------
    // Rule 4: `if` / `else if` operator spacing, mixed &&/||, and parentheses
    // -------------------------------------------------------------------------
    if (/^(?:else\s+)?if\b/.test(code)) {
      const condition = code.replace(/^(?:else\s+)?if\s+/, '');
      if (/(?:^|\s)==(?:\s|$)/.test(condition) || /\S==\S|\S==\s|\s==\S/.test(condition)) {
        issues.push(
          new vscode.Diagnostic(
            lineRange,
            'MoShell uses `=` (not `==`) for equality in `if` conditions.',
            vscode.DiagnosticSeverity.Error
          )
        );
      }
      // Check each valid MoShell condition operator (!=, !~, >=, <=, ~, >, <) as a whole token
      const opRegex = /(?<![=!<>])(?:!=|!~|>=|<=|~)(?!=)/g;
      let opMatch: RegExpExecArray | null;
      let missingOpSpace = false;
      while ((opMatch = opRegex.exec(condition)) !== null) {
        const start = opMatch.index;
        const end = start + opMatch[0].length;
        const leftOk = start > 0 && /\s/.test(condition[start - 1]);
        const rightOk = end < condition.length && /\s/.test(condition[end]);
        if (!leftOk || !rightOk) {
          missingOpSpace = true;
          break;
        }
      }
      if (missingOpSpace) {
        issues.push(
          new vscode.Diagnostic(
            lineRange,
            'MoShell condition operators (`=`, `!=`, `~`, `!~`, `>`, `<`, `>=`, `<=`) require spaces on both sides.',
            vscode.DiagnosticSeverity.Error
          )
        );
      }
      if (condition.includes('&&') && condition.includes('||')) {
        issues.push(
          new vscode.Diagnostic(
            lineRange,
            'MoShell does not allow mixing `&&` and `||` on the same `if` line.',
            vscode.DiagnosticSeverity.Error
          )
        );
      }
      // Flag condition grouping like `if ($a == 1)` without false-positiving on regex groups like `~ ^(A|B)$`
      if (/^\s*\(|(?:&&|\|\|)\s*\(/.test(condition)) {
        issues.push(
          new vscode.Diagnostic(
            lineRange,
            'Grouping conditions with parentheses `(...)` is not supported in MoShell.',
            vscode.DiagnosticSeverity.Error
          )
        );
      }
    }

    // -------------------------------------------------------------------------
    // Rule 5: Unanchored MO write command without `safe+`
    // -------------------------------------------------------------------------
    if (!safeMode) {
      const writeMatch = code.match(
        /^(l?(?:set|eset|rset|fset|bl|deb|acc|facc|del|rdel|fdel)[a-z0-9]*)\s+(?:-[a-zA-Z0-9]+\s+\S+\s+)*([^\s]+)/
      );
      if (writeMatch) {
        const writeCmd = writeMatch[1];
        const target = writeMatch[2];
        const isPlainMoTarget = /^[A-Za-z][A-Za-z0-9_]*=[^$\s*+?[\]|]+$/.test(target);
        if (isPlainMoTarget) {
          issues.push(
            new vscode.Diagnostic(
              lineRange,
              `Unanchored MO target \`${target}\` on \`${writeCmd}\` without \`safe+\`: MoShell regex matching can also hit \`${target}0\`, \`${target}1\`, etc. Anchor with \`^${target}$\` or wrap with \`safe+\`.`,
              vscode.DiagnosticSeverity.Warning
            )
          );
        }
      }
    }
  }

  // Report any blocks that were never closed before end-of-file
  for (const open of blockStack) {
    issues.push(
      new vscode.Diagnostic(
        doc.lineAt(open.line).range,
        `Unclosed \`${open.kind}\` block — missing \`${EXPECTED_CLOSER[open.kind]}\`.`,
        vscode.DiagnosticSeverity.Error
      )
    );
  }

  return issues;
}
