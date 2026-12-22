<div align="center">

# MoShell / AMOS Language Support

**Write Ericsson MoShell scripts without guessing flags, breaking loops, or locking the wrong cell.**

[![Visual Studio Marketplace](https://img.shields.io/badge/VS%20Code%20Marketplace-v0.1.3-00B874?style=flat-square)](https://marketplace.visualstudio.com/items?itemName=MervanA.moshell-language)
[![MoShell](https://img.shields.io/badge/MoShell-26.0y-6592EB?style=flat-square)](https://github.com/MervanA/vscode-moshell)
[![License](https://img.shields.io/badge/License-MIT-F59632?style=flat-square)](LICENSE)

*Syntax highlighting, smart hover docs, context-aware autocomplete, live linting, and snippets for `.mos`, `.moshell`, and `moshellrc`.*

<br />

![MoShell / AMOS Language Support Demo](images/demo.gif)

</div>

---

## What It Does

### Calm, Readable Syntax
- Highlights all **MoShell 26.0y** command families (MO read/write, PM, Node/O&M, Open-Radio, and mode toggles).
- Distinguishes **MO classes, literal IDs, and regex filters** (`EUtranCellFDD=1`, `eutrancellfdd=.*[8L]`, `Lm=1,EmergencyUnlock=1`) cleanly—no rainbow clutter.
- Auto-folds and indents `if`/`fi`, `for`/`done`, and `func`/`endfunc`, and recognizes `moshellrc` / `globmoshellrc` automatically.

### Smart Hover Docs
Hover any **command**, **preset `$variable`**, or **MO target** to see what MoShell will actually do:
- **Commands:** Syntax, summary, and tips for the full MoShell 26.0y command set—including `l`-prefixed variants (`lget`, `lhget`, `lpr`) and flag suffixes (`invlc`, `invxtyg`, `l+m`).
- **MO Target Analyzer:** Instantly tells you whether a filter is an **FDN**, **LDN + children** (`l`-prefix), **LDN**, **Anchored RDN** (`^...$`), **Regex RDN**, or **Unanchored RDN** (reminding you that `=1` also matches `=10`).

### Context-Aware Autocomplete
- Type **`$`** anywhere (even inside `!` Linux lines) → completes preset variables (`$nodename`, `$nr_of_mos`, `$Me`, `$rats`, …) **plus variables defined in your script**.
- Type at the **start of a line** → completes commands and their `l`-prefixed LDN variants (automatically suppressed on `!` and `l ` Linux shell lines).
- Type **`for $mo in `** → completes MO groups created with `ma` / `lma` in the current file.

### Live MoShell Linter
Catches real MoShell runtime traps *before* you run on a live node (while staying quiet on `!` / `l ` Linux shell escapes):

| Caught Before Runtime | Why It Matters |
| :--- | :--- |
| Nested `if` inside `if` / `for` inside `for` | MoShell throws a runtime error—use a `func` instead |
| Unanchored `bl` / `set` / `del` without `safe+` | `bl EUtranCellFDD=1` can also lock `EUtranCellFDD=10` |
| `sleep` inside a `for` loop | Hangs if the loop is aborted—use `wait` |
| Mixing `&&` and `||`, or `(...)` in `if` | Not supported by MoShell's expression parser |
| Multi-op math (`$a = $b + $c + $d`) | MoShell allows only one arithmetic op per line |
| `==` in `if` or missing spaces around `=` / `!=` / `~` / `!~` | MoShell uses single `=` in `if` and requires spaces on both sides |
| Unclosed blocks & `else` typos (`elseif`, `else~`) | Catches broken control flow immediately |
| `lt all` | Hint to load only the MO classes you need |

---

## Snippets

Type a prefix in any `.mos` file, press **`Tab`** to expand, and press **`Tab`** again to jump between placeholders.

```mos
# Typing `formo` + Tab expands to:
ma moGrp ^EUtranCell[FT]DD
if $nr_of_mos > 0
  for $mo in moGrp
    get $mo attribute > $val
  done
fi
mr moGrp
```

| Prefix | Expands To |
| :--- | :--- |
| `header` | Script header with writable `logpath` fallback & narrow `lt` |
| `lt` | Targeted `lt` MO load |
| `if` / `ifelse` / `ifelif` | `if` / `else if` / `else` / `fi` blocks |
| `formo` / `forhash` / `forrange` | MO group loop (`ma`…`mr`), hashtable loop, or numeric `for` |
| `func` | User-defined `func` / `endfunc` block |
| `safe` | Safe write guard (`safe+` + `u+` undo log … `u-` + `safe-`) |
| `log` | Capture MO output (`l+m $logfile` … `l-` + `! grep`) |
| `getvar` / `hget` / `sub` | `get > $var`, horizontal `hget`, and `-s`/`-r` substitution |
| `invl` / `invx` | License/HWAC (`invl`) and CPRI/RF topology (`invxtyg`) |
| `waitloop` | Safe polling loop using `wait` |

---

## Supported Files

`.mos` · `.moshell` · `moshellrc` · `.moshellrc` · `globmoshellrc`

---

## Portable Vim / Neovim Support

Working directly on a Linux server, jumpbox, or ENM host? The [`vim/`](vim/) folder includes standalone, zero-dependency syntax highlighting and filetype detection that installs **only in your home directory** (no root or server-wide changes).

```sh
# Install into ~/.vim (and/or ~/.config/nvim if present)
sh vim/install.sh
```

Or copy the 3 files manually into `~/.vim/` (Vim) or `~/.config/nvim/` (Neovim):

```sh
mkdir -p ~/.vim/ftdetect ~/.vim/ftplugin ~/.vim/syntax
cp vim/ftdetect/moshell.vim ~/.vim/ftdetect/
cp vim/ftplugin/moshell.vim ~/.vim/ftplugin/
cp vim/syntax/moshell.vim   ~/.vim/syntax/
```

Uses standard Vim highlight groups (`Tag`, `Constant`, `String`, `Function`, `Keyword`, `Special`), so it matches [Midnight Oasis for Vim](https://github.com/MervanA/midnight-oasis) and any other Vim colorscheme out of the box.

---

## Support

If MoShell / AMOS Language Support brightens your workflow, feel free to humbly [buy me a coffee](https://buymeacoffee.com/mervana). Thank you!

## License

MIT — see [LICENSE](LICENSE).
