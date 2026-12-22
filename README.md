# MoShell / AMOS Language Support

Syntax highlighting, hover documentation, context-aware autocomplete, live linting, and snippets for **Ericsson MoShell / AMOS (`.mos`)** scripts, built against **MoShell 26.0y**.

![MoShell / AMOS Language Support Demo](images/demo.gif)

## Features

### Syntax Highlighting (`.mos`, `.moshell`, `moshellrc`, `globmoshellrc`)
- **All MoShell 26.0y command families:** Basic MO read/write (`lt`, `pr`, `get`, `hget`, `st`, `ma`, `set`, `bl`, `deb`, `acc`, `cr`, `del`, `safe+`/`-`, `u+`/`-`), Node & O&M (`inv*`, `cab*`, `cv*`, `lg*`, `al`, `hc`, `dcg`, Open-Radio `or*`), and PM (`pmx`, `pmr`, `pget`, `hpget`, `pmom`, `pst`, `pcr`).
- **Config files (`moshellrc`):** Automatically highlights `moshellrc`, `.moshellrc`, `globmoshellrc`, and `*moshellrc*` files (`uv`, `alias`, `col`, `confb-`, `prox+`, etc.).
- **XML-aligned MO paths & subtle regex accents:** Highlights PascalCase and lowercase MO classes (`EUtranCellFDD=1`, `eutrancellfdd=.*[8L]`, `Lm=1,EmergencyUnlock=1`, `SubNetwork=...,ManagedElement=1`) cleanly without visual noise.
- **Control flow, variables & shell escapes:** `if`/`else if`/`else`/`fi`, `for`/`done`, `func`/`endfunc`, preset & user `$variables`, hashtables (`$band[C0]`), struct fields (`productData@productName`), backtick captures, and `!` shell escapes.
- **Code folding & auto-indentation:** Automatic folding and indentation for `if`/`fi`, `for`/`done`, and `func`/`endfunc`.

### Hover Documentation
- **Commands:** Hover any MoShell command (including `l`-prefixed variants like `lhget`/`lget` and flag suffixes like `invlc`/`invxtyg`/`l+m`) for syntax, description, and tips.
- **Smart MO target analyzer:** Hover an MO filter to see whether MoShell treats it as an **FDN**, **LDN + children** (`l`-prefix), **LDN (excludes children)**, **Exact Anchored RDN** (`^...$`), **Regex RDN filter**, or **Unanchored RDN regex**.
- **Preset variables:** Hover `$nodename`, `$nr_of_mos`, `$comcli`, `$rats`, `$Me`, `$logfile`, etc. (works even inside `!` Linux shell lines).

### Context-Aware Autocomplete
- Type **`$`** anywhere (including `!` shell lines) for all MoShell preset variables **plus** variables defined in your current script.
- Type at the **start of a line** for MoShell commands and their `l`-prefixed LDN variants (automatically suppressed on `!` and `l ` Linux shell lines).
- Type **`for $mo in `** to autocomplete MO groups created with `ma` / `lma` in the current file.

### Live Linter (Diagnostics)
Shell-escape aware (ignores `!` and `l ` Linux lines and backtick captures to avoid false positives):
- **Unclosed / mismatched blocks & nesting quirks:** Catches unclosed `if`/`fi`, `for`/`done`, `func`/`endfunc`, invalid `else` typos (`else~`, `elseif`, `elif`), and MoShell's **no nested `if` inside `if`** / **no nested `for` inside `for`** runtime limits.
- **MoShell expression quirks:** Errors on mixing `&&` and `||` on one `if` line, grouping with `(...)`, multiple arithmetic operations on one line (`$a = $b + $c + $d`), or missing spaces around `=` / `==` / `!=` / `~` / `!~`.
- **Unanchored MO write warning:** Warns on plain `Class=Id` targets in `set`/`bl`/`deb`/`acc`/`del`/`rdel` when `safe+` is not active (e.g. `bl EUtranCellFDD=1` can also match `EUtranCellFDD=10`).
- **Loop safety:** Warns on `sleep` inside a `for` loop (suggests `wait`, since `sleep` hangs on abort).
- **Operator spacing:** Errors on missing spaces around `=` in `$var = value` or `==`/`!=`/`~`/`!~` in `if` / `else if`.
- **Performance hint:** Advises narrow `lt` regexes instead of `lt all`.

### Code Snippets
Snippets are ready-made `.mos` templates that follow MoShell 26.0y best practices.

**How to use them:**
1. Open any `.mos` file and type a prefix below (for example, `formo`).
2. Press **`Tab`** (or `Enter`) to expand the template.
3. Type your values and press **`Tab`** to jump to the next highlighted placeholder.

For example, typing `formo` + `Tab` expands to:
```mos
ma moGrp ^EUtranCell[FT]DD
if $nr_of_mos > 0
  for $mo in moGrp
    get $mo attribute > $val
  done
fi
mr moGrp
```

| Prefix | Description |
| :--- | :--- |
| `header` | Script header with writable `logpath` fallback and narrow `lt` |
| `lt` | Targeted `lt` MO tree load |
| `if` / `ifelse` / `ifelif` | `if` / `else if` / `else` / `fi` blocks |
| `formo` | Create MO group (`ma`), guard `$nr_of_mos > 0`, loop, and `mr` cleanup |
| `forhash` | Iterate over keys of a hashtable |
| `forrange` | Numeric `for $i = start to end` loop |
| `func` | User-defined `func` / `endfunc` block |
| `log` | Capture MO output with `l+m $logfile` ... `l-` |
| `getvar` | Assign MO attribute to a variable (`get ... > $var`) |
| `hget` | Horizontal attribute table (`hget`) |
| `sub` | String substitution (`$out = $in -s pattern -r replacement -g`) |
| `invl` / `invx` | License/HWAC (`invl`) and CPRI/RF topology (`invxtyg`) |
| `safe` | Safe write guard (`safe+` / `u+` ... `u-` / `safe-`) |
| `waitloop` | Polling loop using `wait` |

## Packaging & Publishing

```bash
npm install
npm run compile
npx @vscode/vsce package
```

Install locally:
```bash
code --install-extension moshell-language-0.1.0.vsix
```

Publish to the Visual Studio Marketplace:
```bash
npx @vscode/vsce publish
```

## Support

If MoShell / AMOS Language Support brightens your workflow, feel free to humbly [buy me a coffee](https://buymeacoffee.com/mervana). Thank you!

## License

MIT — see [LICENSE](LICENSE).
