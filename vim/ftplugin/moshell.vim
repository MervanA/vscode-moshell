" MoShell / AMOS buffer-local settings for Vim & Neovim
" User-local install: ~/.vim/ftplugin/moshell.vim or ~/.config/nvim/ftplugin/moshell.vim

if exists('b:did_ftplugin')
  finish
endif
let b:did_ftplugin = 1

setlocal commentstring=#\ %s
setlocal comments=b:#,b://
setlocal formatoptions-=t formatoptions+=croql

let b:undo_ftplugin = 'setlocal commentstring< comments< formatoptions<'
