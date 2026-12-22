" Vim syntax file
" Language:    Ericsson MoShell / AMOS (26.0y)
" Maintainer:  MervanA (https://github.com/MervanA/vscode-moshell)
" License:     MIT
" Portable user-local install:
"   Vim:    ~/.vim/syntax/moshell.vim
"   Neovim: ~/.config/nvim/syntax/moshell.vim

if exists('b:current_syntax')
  finish
endif

let s:cpo_save = &cpo
set cpo&vim

" ---------------------------------------------------------------------------
" Comments (# standard and // silent)
" ---------------------------------------------------------------------------
syn keyword moshellTodo contained TODO FIXME XXX NOTE HACK
syn match   moshellComment '\v(^|\s)\zs(#|//).*$' contains=moshellTodo,@Spell

" ---------------------------------------------------------------------------
" Linux Shell Escapes (! line)
" ---------------------------------------------------------------------------
syn match   moshellShellEscape '\v^\s*!.*$' contains=moshellShellBang,moshellDoubleString,moshellSingleString,moshellPresetVar,moshellHashVar,moshellVar
syn match   moshellShellBang   '\v^\s*\zs!' contained

" ---------------------------------------------------------------------------
" Strings & Backticks
" ---------------------------------------------------------------------------
syn match   moshellEscape       '\v\\.' contained
syn region  moshellDoubleString start='"' skip='\\"' end='"' oneline contains=moshellEscape,moshellPresetVar,moshellHashVar,moshellVar
syn region  moshellSingleString start="'" end="'" oneline
syn region  moshellBacktick     start='`' skip='\\`' end='`' oneline contains=moshellEscape,moshellPresetVar,moshellHashVar,moshellVar

" ---------------------------------------------------------------------------
" Functions & Control Flow
" ---------------------------------------------------------------------------
syn match   moshellFuncDef   '\v^\s*\zsfunc\ze\s+[A-Za-z_][A-Za-z0-9_-]*' nextgroup=moshellFuncName skipwhite
syn match   moshellFuncName  '\v[A-Za-z_][A-Za-z0-9_-]*' contained
syn match   moshellControl   '\v^\s*\zs(else\s+if|if|else|fi|for|done|endfunc|return)\ze(\s|$|#)'
syn keyword moshellLoopClause in to ever

" ---------------------------------------------------------------------------
" Mode Toggles (safe+, u+, l+m, s+, confb-, etc.)
" ---------------------------------------------------------------------------
syn match   moshellToggle '\v^\s*\zs(safe[+-?]|s\+\+|s[+-?]|u\+s?|u-|u\?|u!!|u!|r\+s?|r-|r\?|l\+[mso]*|l-s?|l\?|c\+|c[012?-]|sql[+-?]|prox[+-]?|conf[bld]*[+-]?|gsg?[+-]?|col|ul)\ze(\s|$|#)'

" ---------------------------------------------------------------------------
" Commands: Write / Modifying (distinct keyword highlight)
" ---------------------------------------------------------------------------
syn match   moshellCmdWrite '\v^\s*\zs(l?set[mc1ipx]*|l?eset[c1]*|l?rset[1s]*|l?fset[i]?|l?bl[s1]*|l?deb[1]?|l?acc[eny]*|l?facc|cr[en1x]*|l?del[b1x]*|l?rdel|l?fdel|sc[gwd]*|l?pcr[pcfpdazg]*|pcrk[fvd]*|pbl|pdeb|pdel|pset[d]?|cv(mk|ms|set|rm[us]*|rbrm|put|re)|pgu[cfr]*|progkill|fclean[fade]*|ftput[1c]*|ftdel[1a]*|edit|resub|rinp[cm]*|orxio[ad]*|orxs[d]?|ors[vdiacp]*)\ze(\s|$|#)'

" ---------------------------------------------------------------------------
" Commands: PM / Counters
" ---------------------------------------------------------------------------
syn match   moshellCmdPm '\v^\s*\zs(pmom[acdpo]*|kmom[d]?|l?pget[m]?|l?spget|l?hpget[cm]*|l?pdiff|l?hpdiff[m]?|pmx2?[hfdnsckwlb3zeityjp89]*|pmr[agfkwop3z]*|pme[fdcgurvxyz]*|pst|pgets[mnr]*|emom)\ze(\s|$|#)'

" ---------------------------------------------------------------------------
" Commands: MO Read / Query / Scripting
" ---------------------------------------------------------------------------
syn match   moshellCmdRead '\v^\s*\zs(mom[abcdfloprtuxin]*|c?ltc?[1-9]?|lcc?[1-9]?|ld[c]?|l?lu|l?pr[sm]*|l?ma[i]?|l?mr[i]?|mp|l?get[dmi]*|l?hget[cdmi]*|l?kget[m]?|l?zget|l?fro[m]?|sql|select|l?st|prod|l?lk[ox]*|l?acl|l?gm[cd]*|irun|run[x1prz]*|trun[is1cr]*|pol[bcdghikmpsruwy]*|re[i]?|getmom|flt[c]?|l?fget[i]?|l?eget|l?s(get|kget|hget)|l?diff[admoxirq]*|l?rget[d]?|diffs|w2f)\ze(\s|$|#)'

" ---------------------------------------------------------------------------
" Commands: Node / O&M / Utilities
" ---------------------------------------------------------------------------
syn match   moshellCmdUtil '\v^\s*\zs(cv(ls1?|cu|get[fud]*|fa|fd)|inv[hlxbpctyrgfausd]*|cab[adefghlmrstxc]*|sdi[cjrxd]*|sdx[arc]*|stc[pr]*|std[ar]*|stv[br]*|stt[r]?|sta[rc01]*|ste[gr]*|sti[bcfopr]*|sts[c]?|str|stz[hrc01]*|hc[iuzdv]*|dcg[meiabsrfkxo]*|trg[idfubgs]*|lkr[a]?|ir[cdpsomt]*|gr[acdfprsx]*|tg[rcd]*|ueregprint|uer[dtispv]*|ced[hpsgr]*|al[atkcguz]*|lg[a-z0-8]*|mfa[grcpln]*|mfc[rc]*|mfh|mfi[trcgln]*|mfs[hvgrc]*|mft[adshy]*|mfm[adshy]*|oran|orx[acglpr]*|ori[shxc]*|orf[elptb]*|ort[se]*|orp[icdseurlxth]*|uv|pv|dbc[isa]*|dbd[p]?|dbcv[r]?|coli|comcli|ecli|esci|yangcli\+?|netconf[ygx]*|mcl[d]?|l?mcc|bo[ar]?|ba[swdpmu]*|br[wdm]*|be\d*|bp|lh[zx]*|mon[?dubcfstkaxevwz46-]*|procload|proctemp|proglist|fte|tc[lesap]*|goxb[acib]*|ftree[fd1]*|ftget[1c]*|ftrun|htget|hi|time[mt]*|pipe|lmid[ch]*|upid[om]*|ip2d|d2ip|h2ip|h2d|d2h|h2b|b2h|d2b|b2d|rb2ip|z2f|encpw[f]?|mos2ro|gpg|esi2dcg[k]?|enm|wait|wf[oat]*|print|alias[f]?|unalias|lf[c]?|bg[gsw]?|smd[slcr]*|split|dia[a-z]*|pe[clk]*|q|by|exit|quit)\ze(\s|$|#)'

" ---------------------------------------------------------------------------
" Built-in Functions
" ---------------------------------------------------------------------------
syn match   moshellBuiltin '\v<(readinput|readinputsilent|readfile|split|check_ip_contact|proxy)\ze\s*\('

" ---------------------------------------------------------------------------
" Variables (User first, then Hashtables & Preset so specific rules win in Vim)
" ---------------------------------------------------------------------------
syn match   moshellVar       '\v\$[A-Za-z_][A-Za-z0-9_]*'

syn match   moshellHashVar   '\v\$[A-Za-z_][A-Za-z0-9_]*\[[^\]]+\]' contains=moshellHashBracket
syn region  moshellHashBracket matchgroup=moshellDelimiter start='\[' end='\]' contained contains=moshellPresetVar,moshellVar,moshellHashKey
syn match   moshellHashKey   '\v[^\]$]+' contained

syn match   moshellPresetVar '\v\$(moshell_version|moshelldir|moshellrc|globmoshellrc|gawk|scripts|logdir|tempdir|jarxmldir|moshell_cmdfile|ipaddress|ws_ip|local_ws_ip|nodename|uname|os|password|amosrb_pid|gawk_pid|session_id|sshdpid|sshdport|cpplinux|comcli|yangcli|cloudmom|momversion|momfile|nodetype|Me|comtopmomversion|momparts|rats|gnbfunctions|mibprefix|momdocnumber|momdocrevision|cellomomversion|cppversion|returncode|command_result|action_result|nr_of_mos_ok|nr_of_mos|nr_of_alarms|nr_of_scanners|nr_of_counter_instances|nr_of_vars|nr_of_lines|split_last|split_separator|errorline|errorcmdline|nextcmdline|bg_status|bg_log|bg_runtime|bg_command|logfile|[0-9]+)>'

" ---------------------------------------------------------------------------
" MO Identifiers (FDN / LDN / RDN): Class=ID or Class= (all instances)
" ---------------------------------------------------------------------------
syn match   moshellMoPair  '\v([A-Za-z0-9_$-])@<!\^?[A-Za-z][A-Za-z0-9_\[\]\.]*\=([^=])@=[^[:space:],;]*' contains=moshellRegexToken,moshellMoClass,moshellMoEq,moshellMoId
syn match   moshellMoClass '\v\^?\zs[A-Za-z][A-Za-z0-9_\[\]\.]*\ze\=' contained contains=moshellRegexToken
syn match   moshellMoEq    '\v\=' contained
syn match   moshellMoId    '\v(\=)@<=[^[:space:],;]+' contained contains=moshellPresetVar,moshellHashVar,moshellVar,moshellRegexToken

" Subtle regex tokens inside MO filters or standalone filters
syn match   moshellRegexToken '\v((^|\s|,|\=|\|)@<=\^|\$(\s|,|\||$)@=|\.\*|\.\+|\.\?|\[[^\] \t]+\])'

" ---------------------------------------------------------------------------
" Struct Access (structAttr@member)
" ---------------------------------------------------------------------------
syn match   moshellStruct '\v<[a-z][A-Za-z0-9_]*\@[A-Za-z0-9_]+>' contains=moshellStructAt
syn match   moshellStructAt '@' contained

" ---------------------------------------------------------------------------
" CLI Flags, Operators, Numbers
" ---------------------------------------------------------------------------
syn match   moshellFlag     '\v(^|\s)\zs-[A-Za-z0-9]+\ze(\s|$)'
syn match   moshellOperator '\v(\=\=|!\=|!\~|\~|\&\&|\|\||\s[><=]\s|\||\s[+\-*/]\s)'
syn match   moshellNumber   '\v<(0[xX][0-9a-fA-F]+|\d+(s|m|h|d|rop)|\d+(\.\d+)?)>'

" ---------------------------------------------------------------------------
" Highlight Links (standard Vim groups — matches Midnight Oasis & any theme)
" ---------------------------------------------------------------------------
hi def link moshellTodo          Todo
hi def link moshellComment       Comment
hi def link moshellShellBang     PreProc
hi def link moshellEscape        SpecialChar
hi def link moshellDoubleString  String
hi def link moshellSingleString  String
hi def link moshellBacktick      String
hi def link moshellFuncDef       Keyword
hi def link moshellFuncName      Function
hi def link moshellControl       Conditional
hi def link moshellLoopClause    Repeat
hi def link moshellToggle        StorageClass
hi def link moshellCmdWrite      Keyword
hi def link moshellCmdPm         Function
hi def link moshellCmdRead       Function
hi def link moshellCmdUtil       Function
hi def link moshellBuiltin       Function
hi def link moshellPresetVar     Special
hi def link moshellHashVar       Identifier
hi def link moshellHashKey       String
hi def link moshellVar           Identifier
hi def link moshellMoClass       Tag
hi def link moshellMoEq          Delimiter
hi def link moshellMoId          Constant
hi def link moshellRegexToken    String
hi def link moshellStruct        Identifier
hi def link moshellStructAt      Delimiter
hi def link moshellDelimiter     Delimiter
hi def link moshellFlag          Special
hi def link moshellOperator      Operator
hi def link moshellNumber        Number

let b:current_syntax = 'moshell'
let &cpo = s:cpo_save
unlet s:cpo_save
