" MoShell / AMOS filetype detection for Vim & Neovim
" User-local install: ~/.vim/ftdetect/moshell.vim or ~/.config/nvim/ftdetect/moshell.vim

augroup moshell_ftdetect
  autocmd!
  autocmd BufRead,BufNewFile *.mos,*.moshell setfiletype moshell
  autocmd BufRead,BufNewFile moshellrc,.moshellrc,globmoshellrc,*moshellrc* setfiletype moshell
augroup END
