# Changelog

All notable changes to the **MoShell / AMOS Language Support** extension will be documented in this file.

## [0.1.0] - 2026-12-23

### Added
- **Syntax Highlighting:** TextMate grammar for Ericsson MoShell / AMOS 26.0y (`.mos`, `.moshell`, `moshellrc`) with XML-aligned MO path scopes and subtle regex accents.
- **Hover Documentation:** Command docs (including `l`-prefixed and flag-suffixed variants), preset `$variable` docs, and a smart FDN / LDN / RDN / regex target analyzer.
- **Autocomplete:** Context-aware IntelliSense for commands, `l`-prefixed variants, preset variables, script-local `$variables`, and `ma` MO groups (shell-escape aware on `!` and `l ` lines).
- **Live Linter:** Diagnostics for unclosed/mismatched blocks, invalid `else` syntax, unanchored MO write commands without `safe+`, `sleep` inside `for` loops, missing operator spacing, and `lt all`.
- **Snippets & Language Config:** 17 `.mos` snippets plus code folding and auto-indentation for `if`/`fi`, `for`/`done`, and `func`/`endfunc`.
