#!/usr/bin/env sh
# Portable user-local installer for MoShell / AMOS Vim & Neovim syntax support.
# Installs ONLY into your home directory (~/.vim and/or ~/.config/nvim). No root required.

set -eu

SCRIPT_DIR=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)

install_into() {
  target="$1"
  mkdir -p "$target/ftdetect" "$target/ftplugin" "$target/syntax"
  cp "$SCRIPT_DIR/ftdetect/moshell.vim" "$target/ftdetect/moshell.vim"
  cp "$SCRIPT_DIR/ftplugin/moshell.vim" "$target/ftplugin/moshell.vim"
  cp "$SCRIPT_DIR/syntax/moshell.vim"   "$target/syntax/moshell.vim"
  printf 'Installed MoShell syntax into %s\n' "$target"
}

installed=0

if command -v vim >/dev/null 2>&1 || [ -d "$HOME/.vim" ]; then
  install_into "$HOME/.vim"
  installed=1
fi

if command -v nvim >/dev/null 2>&1 || [ -d "${XDG_CONFIG_HOME:-$HOME/.config}/nvim" ]; then
  install_into "${XDG_CONFIG_HOME:-$HOME/.config}/nvim"
  installed=1
fi

if [ "$installed" -eq 0 ]; then
  install_into "$HOME/.vim"
fi

printf 'Done. Make sure `syntax on` and `filetype plugin on` are in your ~/.vimrc.\n'
