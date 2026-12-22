# Changelog

All notable changes to the **MoShell / AMOS Language Support** extension will be documented in this file.

## [0.1.3] - 2026-12-23

### Fixed
- **Demo GIF:** Updated Scene 3 in `images/demo.gif` to use valid MoShell single `=` equality in `if` conditions.

## [0.1.2] - 2026-12-23

### Fixed
- **Linter `!~` False Positive:** Condition operator spacing check now tokenizes `!=`, `!~`, `>=`, `<=`, and `~` as whole operators instead of misreading `!~` as missing a space before `~`.
- **MoShell `=` vs `==` in `if`:** Linter now flags `==` inside `if` / `else if` as an error (MoShell only allows single `=`, `!=`, `~`, `!~`, `>`, `<`, `>=`, `<=`), and `if`/`ifelse`/`ifelif` snippets now default to `=`.
- **Linter Regex Groups in `if`:** Parentheses inside `~` / `!~` regexes (e.g., `if $type ~ ^(ERBS|MSRBS)$`) are no longer flagged as condition grouping.

## [0.1.1] - 2026-12-23

### Added
- **MoShell `//` Silent Comments:** Full support for `//` comments (full-line and inline) across syntax highlighting, hover, autocomplete, and linting without leaking syntax inside comments.
- **Empty-ID MO Class Filters:** Highlighting and hover support for `Class=` filters matching all instances of an MO class (e.g., `^EUtranCell[FT]DD=`, `^NRCellDU=`).
- **Portable Vim / Neovim Support:** Standalone user-local `vim/` folder in the repository (`~/.vim` / `~/.config/nvim`, no root required).

## [0.1.0] - 2026-12-23

### Added
- **Syntax Highlighting:** TextMate grammar for Ericsson MoShell / AMOS 26.0y (`.mos`, `.moshell`, `moshellrc`) with XML-aligned MO path scopes and subtle regex accents.
- **Hover Documentation:** Command docs (including `l`-prefixed and flag-suffixed variants), preset `$variable` docs, and a smart FDN / LDN / RDN / regex target analyzer.
- **Autocomplete:** Context-aware IntelliSense for commands, `l`-prefixed variants, preset variables, script-local `$variables`, and `ma` MO groups (shell-escape aware on `!` and `l ` lines).
- **Live Linter:** Diagnostics for unclosed/mismatched blocks, invalid `else` syntax, unanchored MO write commands without `safe+`, `sleep` inside `for` loops, missing operator spacing, and `lt all`.
- **Snippets & Language Config:** 17 `.mos` snippets plus code folding and auto-indentation for `if`/`fi`, `for`/`done`, and `func`/`endfunc`.
