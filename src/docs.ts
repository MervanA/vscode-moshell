export interface CommandDoc {
  syntax: string;
  summary: string;
  category: 'MO Read' | 'MO Write' | 'PM' | 'Node / O&M' | 'Open-Radio' | 'Scripting' | 'Mode';
  supportsLPrefix?: boolean;
  tip?: string;
}

/**
 * Complete MoShell 26.0y command reference (1553-CXC1328930 Rev HP, Section 4).
 * Keys are base command names; lookupCommandDoc() also resolves `l`-prefixed
 * variants (e.g. `lget`, `lhget`, `lpr`) and flag suffixes (e.g. `invlc`, `invxtyg`).
 */
export const COMMAND_DOCS: Record<string, CommandDoc> = {
  // =========================================================================
  // Basic MO Commands
  // =========================================================================
  mom: {
    syntax: 'mom[abcdfloprtuxin] [<moClass/struct/enum>] [<attr/action>] [<type>] [<flags>] [<desc>]',
    summary: 'Print descriptions of MO classes, CM/FM attributes, actions, enumerations, and structures.',
    category: 'MO Read',
  },
  lt: {
    syntax: 'lt/clt/ltc[1-9] <moType-filter>|root|all [<attr==val> AND/OR <attr==val>]',
    summary: 'Load MO tree and build the proxy table (COM, YANG, and CPP nodes).',
    category: 'MO Read',
    tip: 'Prefer narrow regexes (e.g. `lt ManagedElement|FieldReplaceableUnit|Lm$`) instead of `lt all` on large RadioNodes.',
  },
  clt: {
    syntax: 'clt <moType-filter>|root|all',
    summary: 'Clear and reload the MO tree and proxy table (CPP nodes).',
    category: 'MO Read',
  },
  lc: {
    syntax: 'lc/lcc[1-9] <moGroup>|<moFilter>|<proxy(s)>|all',
    summary: 'Load MO tree (full or partial) and build proxy table for matching MOs and children.',
    category: 'MO Read',
  },
  ld: {
    syntax: 'ld[c] <ldn>',
    summary: 'Load one MO instance and (with `ldc`) the MO tree below it.',
    category: 'MO Read',
  },
  lu: {
    syntax: 'lu / llu <moGroup>|<moFilter>|<proxy(s)>',
    summary: 'Unload MOs from the in-memory MO tree.',
    category: 'MO Read',
    supportsLPrefix: true,
  },
  pr: {
    syntax: 'pr[s][m] / lpr[s][m] [<moGroup>|<moFilter>|<proxy(s)>] [<mimName>]',
    summary: 'Print MO LDNs and proxy IDs currently loaded in MoShell (`prs` = proxy sorted/silent count).',
    category: 'MO Read',
    supportsLPrefix: true,
  },
  ma: {
    syntax: 'ma[i] / lma[i] <moGroup> <moFilter>|all [<attr-filter>] [<val-filter>]',
    summary: 'Add MO(s) to an MO group (updates `$nr_of_mos`).',
    category: 'MO Read',
    supportsLPrefix: true,
  },
  mr: {
    syntax: 'mr[i] / lmr[i] <moGroup>|all [<moFilter>] [<attr-filter>] [<val-filter>]',
    summary: 'Remove an MO group or remove MOs from a group (does NOT delete MOs on the node).',
    category: 'MO Read',
    supportsLPrefix: true,
  },
  mp: {
    syntax: 'mp',
    summary: 'Print all defined MO groups.',
    category: 'MO Read',
  },
  get: {
    syntax: 'get[d][m][i] / lget[d][m][i] [<moFilter>|all] [<attr-filter>|all] [<val-filter>]',
    summary: 'Read CM/FM attribute(s) from MO(s). Redirect to a variable with `> $var`.',
    category: 'MO Read',
    supportsLPrefix: true,
    tip: 'Use `^attr$` when redirecting to a variable so partial attribute names do not collide.',
  },
  hget: {
    syntax: 'hget[c][d][m][i] / lhget[c][d][m][i] <moFilter> [<attr1|attr2|struct@field>] [<val-filters>]',
    summary: 'Read CM/FM attributes horizontally—one line per MO (`c` = CSV format).',
    category: 'MO Read',
    supportsLPrefix: true,
  },
  kget: {
    syntax: 'kget[m] / lkget[m] [<moFilter>] [<attr-filter>] [<type>] [<flag>] [<desc>]',
    summary: 'Display CM/FM attributes in exportable printout format.',
    category: 'MO Read',
    supportsLPrefix: true,
  },
  zget: {
    syntax: 'zget / lzget [-n <num>] [-t <timeout>] [-i <interval>] <moFilter> <attr-filter> <val-filter>',
    summary: 'Read attribute(s) repeatedly until the value matches `<val-filter>`.',
    category: 'MO Read',
    supportsLPrefix: true,
  },
  fro: {
    syntax: 'fro / lfro[m] <moFilter>|all [<attr-filter>|all] [<val-filter>]',
    summary: 'Read MO persistent data from the node database via SQL.',
    category: 'MO Read',
    supportsLPrefix: true,
  },
  sql: {
    syntax: 'sql / select <command> [| <unix-cmds>]',
    summary: 'Run a SQL command while in offline `db.dat` / `cv.zip` mode (`moshell -d`).',
    category: 'MO Read',
  },
  select: {
    syntax: 'select <sql-query> [| <unix-cmds>]',
    summary: 'Execute a SQL `SELECT` query in offline `db.dat` / `cv.zip` mode (`moshell -d`).',
    category: 'MO Read',
  },
  st: {
    syntax: 'st / lst <moFilter>|all [<state-filter>]',
    summary: 'Print state of MOs (`operationalState` and `administrativeState` when applicable).',
    category: 'MO Read',
    supportsLPrefix: true,
  },
  prod: {
    syntax: 'prod <moGroup>|<moFilter> [<productdata-filter>]',
    summary: 'Print the `productData` attribute on applicable MO(s).',
    category: 'MO Read',
  },
  lk: {
    syntax: 'lk[x] / llk[x] <moGroup>|<moFilter>|<proxy(s)>',
    summary: 'View all MO(s) linked/reserved by an MO and their administrative/operational states.',
    category: 'MO Read',
    supportsLPrefix: true,
  },
  lko: {
    syntax: 'lko / llko <moGroup>|<moFilter>|<proxy(s)>',
    summary: 'Legacy `lk` command (obsolete—prefer `lk`/`llk`).',
    category: 'MO Read',
    supportsLPrefix: true,
  },
  set: {
    syntax: 'set[m][c][1][i][p][1x] / lset <moFilter> <attribute> [<value>]',
    summary: 'Set an attribute value on one or more MOs.',
    category: 'MO Write',
    supportsLPrefix: true,
    tip: 'Wrap writes with `safe+` and `u+ <undofile>` in production scripts.',
  },
  eset: {
    syntax: 'eset[c][1] / leset[c][1] <moFilter> <attribute-regex> [<value>]',
    summary: 'Set one or more attributes matching a regex on matching MOs.',
    category: 'MO Write',
    supportsLPrefix: true,
  },
  rset: {
    syntax: 'rset[1][s] / lrset[1][s] <moFilter> <attribute> [<value>]',
    summary: 'Set a restricted attribute or change the MO ID of an MO.',
    category: 'MO Write',
    supportsLPrefix: true,
  },
  bl: {
    syntax: 'bl[s][1] / lbl[s][1] [-t <timeout>] <moFilter>',
    summary: 'Lock MO(s) by setting `administrativeState` to `0` (hard-lock) or `2` (soft-lock with `bls`).',
    category: 'MO Write',
    supportsLPrefix: true,
  },
  deb: {
    syntax: 'deb[1] / ldeb[1] <moFilter>',
    summary: 'Unlock MO(s) by setting `administrativeState` to `1`.',
    category: 'MO Write',
    supportsLPrefix: true,
  },
  acl: {
    syntax: 'acl / lacl <moFilter>|all [<action-filter>]',
    summary: 'List available MO actions on matching MOs.',
    category: 'MO Read',
    supportsLPrefix: true,
  },
  acc: {
    syntax: 'acc[e][n][y] / lacc[e][n][y] <moFilter>|all <action>',
    summary: 'Execute an MO action on matching MO(s).',
    category: 'MO Write',
    supportsLPrefix: true,
  },
  cr: {
    syntax: 'cr[e][n][1x] <ldn>',
    summary: 'Create an MO instance at `<ldn>`.',
    category: 'MO Write',
  },
  del: {
    syntax: 'del[b][1x] / ldel[b][1x] <moFilter>',
    summary: 'Delete MO(s).',
    category: 'MO Write',
    supportsLPrefix: true,
  },
  rdel: {
    syntax: 'rdel / lrdel <moFilter>',
    summary: 'Delete MO(s) together with child MOs and reserving MOs.',
    category: 'MO Write',
    supportsLPrefix: true,
  },
  gm: {
    syntax: 'gm[c][d] / lgm[c][d] <moFilter>',
    summary: 'Generate an MO Creation (`gmc`) or Deletion (`gmd`) script.',
    category: 'MO Read',
    supportsLPrefix: true,
  },
  sc: {
    syntax: 'sc[g][w][d] [<paramList>|all] [<namespaceList>|all]',
    summary: 'Read (`scg`), write (`scw`), or reset (`scd`) SystemConstants on RBS/ERBS/MSRBS.',
    category: 'MO Write',
  },
  'safe+': {
    syntax: 'safe+ / safe- / safe?',
    summary: 'Apply strict MO matching rules on MO write commands.',
    category: 'Mode',
  },
  'safe-': {
    syntax: 'safe-',
    summary: 'Disable strict MO matching rules on MO write commands.',
    category: 'Mode',
  },
  'safe?': {
    syntax: 'safe?',
    summary: 'Display current `safe` mode status.',
    category: 'Mode',
  },
  's+': {
    syntax: 's+ / s++ / s- / s?',
    summary: 'Sort MO list in alphabetical order instead of proxy order.',
    category: 'Mode',
  },
  's-': {
    syntax: 's-',
    summary: 'Restore default proxy-order MO sorting.',
    category: 'Mode',
  },
  'u+': {
    syntax: 'u+[s] [<file>] / u- / u? / u! / u!!',
    summary: 'Enable undo mode to record rollback commands for `cr`/`del`/`rdel`/`set`/`bl`/`deb`/`acc`.',
    category: 'Mode',
  },
  'u-': {
    syntax: 'u-',
    summary: 'Disable undo mode and close the undo file.',
    category: 'Mode',
  },
  'r+': {
    syntax: 'r+[s] [<file>] / r- / r?',
    summary: 'Enable redo mode to record MO write commands into a script file.',
    category: 'Mode',
  },
  'r-': {
    syntax: 'r-',
    summary: 'Disable redo mode.',
    category: 'Mode',
  },
  irun: {
    syntax: 'irun [<commands>]',
    summary: 'Run multiple MoShell commands inline from the command line.',
    category: 'Scripting',
  },
  run: {
    syntax: 'run[x][1][1p][1r][1z] [-l <lineNr>] <commandFile> [<var1>] [<var2>] ...',
    summary: 'Run a command file in MoShell `.mos` format (arguments passed as `$1`, `$2`, ...).',
    category: 'Scripting',
  },
  trun: {
    syntax: 'trun[is1cr] <moScript>|<http://ip/script>',
    summary: 'Run a command file in EMAS/MoTester XML format.',
    category: 'Scripting',
  },
  pol: {
    syntax: 'pol[bcdghikmpsruwy] [-m <mo>] [<interval>] [<waitTime>] [<checkTime>]',
    summary: 'Poll the node until the MO service is up or an operation completes.',
    category: 'Scripting',
  },
  re: {
    syntax: 're[i]',
    summary: 'Disconnect and reconnect to the CM service (`mobrowser`) and/or PM service (`pmtester`).',
    category: 'Mode',
  },
  getmom: {
    syntax: 'getmom [<momversion>]',
    summary: 'Check the MOM version on the node or download a MOM.',
    category: 'MO Read',
  },
  flt: {
    syntax: 'flt / fltc <moType-filter>',
    summary: 'Force-load proxies for an MO type not defined in the MOM.',
    category: 'MO Read',
  },
  fget: {
    syntax: 'fget[i] / lfget[i] <moFilter>|all [<attribute>]',
    summary: 'Force-read attributes that are not listed in the MOM.',
    category: 'MO Read',
    supportsLPrefix: true,
  },
  eget: {
    syntax: 'eget / leget <moFilter>|all [<attribute>]',
    summary: 'Extended-read attributes that are not listed in the MOM.',
    category: 'MO Read',
    supportsLPrefix: true,
  },
  sget: {
    syntax: 'sget / lsget / skget / lskget / shget / lshget <moFilter>|all',
    summary: 'Slow-get: read CM/FM attributes from MO(s) one by one.',
    category: 'MO Read',
    supportsLPrefix: true,
  },
  fset: {
    syntax: 'fset[i] / lfset[i] <moFilter>|all <attribute> [<value>] [<attr-type>]',
    summary: 'Force-set an attribute not described in the MOM.',
    category: 'MO Write',
    supportsLPrefix: true,
  },
  facc: {
    syntax: 'facc / lfacc <moFilter>|all <action> [<param1>] [<param2>]',
    summary: 'Force-execute an MO action not defined in the MOM.',
    category: 'MO Write',
    supportsLPrefix: true,
  },
  fdel: {
    syntax: 'fdel / lfdel <moFilter>',
    summary: 'Force-delete MO(s), including `systemCreated` MOs.',
    category: 'MO Write',
    supportsLPrefix: true,
  },

  // =========================================================================
  // Other MO Commands (HW/SW, Transport, Logs, Healthcheck, Audits, MF, Open-Radio)
  // =========================================================================
  cvls: {
    syntax: 'cvls / cvls1',
    summary: 'List Configuration Versions (CVs) / backups stored on the node.',
    category: 'Node / O&M',
  },
  cvmk: {
    syntax: 'cvmk <cvName> [<comment>]',
    summary: 'Create a local Configuration Version (CV) without setting it startable.',
    category: 'MO Write',
  },
  cvms: {
    syntax: 'cvms <cvName> [<comment>]',
    summary: 'Create a CV backup and set it startable.',
    category: 'MO Write',
  },
  cvset: {
    syntax: 'cvset <cvName>',
    summary: 'Set an existing CV as startable.',
    category: 'MO Write',
  },
  cvrm: {
    syntax: 'cvrm[u][s] <cvName>',
    summary: 'Remove a Configuration Version (CV) from the node.',
    category: 'MO Write',
  },
  cvrbrm: {
    syntax: 'cvrbrm <cvName>',
    summary: 'Remove a CV from the rollback list.',
    category: 'MO Write',
  },
  cvcu: {
    syntax: 'cvcu',
    summary: 'Display current, startable, and rollback CV status.',
    category: 'Node / O&M',
  },
  cvget: {
    syntax: 'cvget[f][u][d] <cvName>',
    summary: 'Download a CV backup from the node to the workstation.',
    category: 'Node / O&M',
  },
  cvput: {
    syntax: 'cvput <cvZipFile>',
    summary: 'Upload a CV backup from the workstation to the node.',
    category: 'MO Write',
  },
  cvre: {
    syntax: 'cvre <cvName>',
    summary: 'Restore a CV backup on the node.',
    category: 'MO Write',
  },
  cvfa: {
    syntax: 'cvfa',
    summary: 'Display CV fault/alarm status.',
    category: 'Node / O&M',
  },
  cvfd: {
    syntax: 'cvfd',
    summary: 'Display CV file details.',
    category: 'Node / O&M',
  },
  inv: {
    syntax: 'inv[hlxbpctyrgfausd] [<filter>] [<stateFilter>]',
    summary: 'Complete HW/SW/licensing/CPRI inventory (`invl` licenses, `invlc` CSV, `invxtyg` CPRI+RF topology).',
    category: 'Node / O&M',
    tip: 'On COM/RadioNode (`$comcli > 0`), `cab`/`cabx` alias to `invx`.',
  },
  cab: {
    syntax: 'cab[adefghlmrstxc] [| <unix-cmds>]',
    summary: 'COLI printouts for HW, SW, restarts, LEDs, CPU load, errors, and disk/RAM usage.',
    category: 'Node / O&M',
  },
  sdi: {
    syntax: 'sdi[cjrxd]',
    summary: 'System Diagnostics CPRI.',
    category: 'Node / O&M',
  },
  sdx: {
    syntax: 'sdx[arc] <RiLink(s)> [-m <hrs>] [-p <hrs>] [-s <start>] [-e <end>]',
    summary: 'CPRI diagnostics historical values.',
    category: 'Node / O&M',
  },
  stc: {
    syntax: 'stc[p][r] [<filter>] [<stateFilter>]',
    summary: 'Display state and configuration of ATM/TDM CrossConnections.',
    category: 'Node / O&M',
  },
  std: {
    syntax: 'std[ar] [<filter>]',
    summary: 'Display state and configuration of devices (RNC and MGW only).',
    category: 'Node / O&M',
  },
  stv: {
    syntax: 'stv[b][r] [<filter>] [<stateFilter>]',
    summary: 'Display state, user, and bandwidth usage for ATM ports and channels.',
    category: 'Node / O&M',
  },
  stt: {
    syntax: 'stt[r] [<filter>] [<stateFilter>]',
    summary: 'Display state and user of Physical Ports and Ds0Bundles.',
    category: 'Node / O&M',
  },
  sta: {
    syntax: 'sta[rc01] [<filter>]',
    summary: 'Print configuration and status of `SctpAssociations` in MSRBS.',
    category: 'Node / O&M',
  },
  ste: {
    syntax: 'ste[gr] [<filter>] [<stateFilter>]',
    summary: 'Display state and configuration of Ethernet Ports.',
    category: 'Node / O&M',
  },
  sti: {
    syntax: 'sti[bcfopr] [<filter>] [<stateFilter>]',
    summary: 'Display state and configuration of IP interfaces.',
    category: 'Node / O&M',
  },
  sts: {
    syntax: 'sts[c]',
    summary: 'Display state and configuration of Network Synchronization.',
    category: 'Node / O&M',
  },
  str: {
    syntax: 'str',
    summary: 'Print status of IubLinks/AbisLinks and associated Cells/Channels (RNC/BSC).',
    category: 'Node / O&M',
  },
  stz: {
    syntax: 'stz[hrc01] [<filter>]',
    summary: 'Print configuration and status of cells in MSRBS/ERBS.',
    category: 'Node / O&M',
  },
  hc: {
    syntax: 'hc[iuzd][v] [-r|-x <nums>] [<hclogfile|dir>] [<hclogfile2|dir2>]',
    summary: 'Run a healthcheck report or compare healthcheck logs.',
    category: 'Node / O&M',
  },
  dcg: {
    syntax: 'dcg[meiabsrfkxo] [-m <ropHrs>] [-e <evHrs>] [-d <days>] [-r <moGrp>] [<logdir>]',
    summary: 'Fetch Data Collection Guidelines (DCG) logs for TRs/CSRs.',
    category: 'Node / O&M',
  },
  trg: {
    syntax: 'trg[idfubgs] [-e <section>] [-f <fault>] [-s <search>] [<NodeIP|dcgm.zip>]',
    summary: 'Generate RBS TR observation template.',
    category: 'Node / O&M',
  },
  diff: {
    syntax: 'diff[admoxirq] / ldiff[admoxirq] <refFile|dump>',
    summary: 'Parameter auditing or MO dump comparisons.',
    category: 'MO Read',
    supportsLPrefix: true,
  },
  rget: {
    syntax: 'rget[d] / lrget[d] [<moFilter>] [<attr-filter>] [<val-filter>]',
    summary: 'Read attributes in parameter-reference format suitable for `diff`.',
    category: 'MO Read',
    supportsLPrefix: true,
  },
  diffs: {
    syntax: 'diffs <scRefFile>|<modumpFile>',
    summary: 'Audit or compare System Constants (MSRBS only).',
    category: 'MO Read',
  },
  w2f: {
    syntax: 'w2f <UP>',
    summary: 'Generate MO parameter and System Constant reference files for an MSRBS UP.',
    category: 'MO Read',
  },
  lkr: {
    syntax: 'lkr[a]',
    summary: 'Print RNC Iub resource allocation.',
    category: 'Node / O&M',
  },
  resub: {
    syntax: 'resub <IubLink> [<VplTp>|<Subrack>] [<VplTp>]',
    summary: 'Move Iub resources within or across Subracks (RNC).',
    category: 'MO Write',
  },
  ir: {
    syntax: 'ir[cdpsomt] [<IubLink>] [<CM>] [<period>]',
    summary: 'Iub Redundancy operations for RNC in Pool (RNC <= 21.Q1).',
    category: 'Node / O&M',
  },
  rinp: {
    syntax: 'rinp[c][m] </path/to/rinpm.json>',
    summary: 'Live Node Migration to RNC in Pool (RNC <= 21.Q1).',
    category: 'MO Write',
  },
  gr: {
    syntax: 'gr[acdfprsx] [<IubLink>] [<OtherRNC>]',
    summary: 'Geo-Redundancy operations for RNC.',
    category: 'Node / O&M',
  },
  tg: {
    syntax: 'tg[r][c][d]',
    summary: 'Print Resource Object info for all MOs in LmCell (RNC only).',
    category: 'Node / O&M',
  },
  ueregprint: {
    syntax: 'ueregprint / uer[dtispv] [-m <mod>|-i <imsi>|-c <utrancell>] [<attr>|all]',
    summary: 'Print UE registry or UE context data for active calls (RNC only).',
    category: 'Node / O&M',
  },
  uer: {
    syntax: 'uer[dtispv] [-m <mod>|-i <imsi>|-u <ueref>|-c <utrancell>] [<attr>|all]',
    summary: 'Print UE registry or UE context data for active calls (RNC only).',
    category: 'Node / O&M',
  },
  ced: {
    syntax: 'ced[hpsgr] [-m <mod>|-c <utrancell>|-r <iublink>|-s <rsite>]',
    summary: 'Print cell resource/RBS HW consumption, features, and coordinates (RNC only).',
    category: 'Node / O&M',
  },
  al: {
    syntax: 'al[atkcg][u][z] [-tz <hrs>] [-a|-u <alarm-id>] [-c <alarm-id> <comment>]',
    summary: 'Print active alarms or acknowledge/unacknowledge an alarm.',
    category: 'Node / O&M',
  },
  lg: {
    syntax: 'lg[a-z0-8] [-m <minustime>] [-p <plustime>] [-s <start>] [-e <end>] [<destDir>]',
    summary: 'Fetch and process node logs (`lga` alarm, `lgg` audit/event, `lgn` availability, `lgs` system, `lgd` downtime).',
    category: 'Node / O&M',
  },
  mfa: {
    syntax: 'mfa[grcpln] [-m <hrs>]',
    summary: 'Misc Functions: Find Faulty Antenna for LTE cells.',
    category: 'Node / O&M',
  },
  mfc: {
    syntax: 'mfc[rc] [<filter>]',
    summary: 'Misc Functions: Radio Carrier list and Cell mapping in MSRBS/ERBS.',
    category: 'Node / O&M',
  },
  mfh: {
    syntax: 'mfh',
    summary: 'Misc Functions: RBS hardware checks.',
    category: 'Node / O&M',
  },
  mfi: {
    syntax: 'mfi[trcgln] [-m <hrs>] [-a] [<filter>]',
    summary: 'Misc Functions: Display Uplink Interference per branch on LTE and NR cells.',
    category: 'Node / O&M',
  },
  mfs: {
    syntax: 'mfs[hvgrc] [<rfports>] [<samplingstep>]',
    summary: 'Misc Functions: Return-loss (VSWR) frequency sweep.',
    category: 'Node / O&M',
  },
  mft: {
    syntax: 'mft[adshy] [-c <cellId>] [-u <ues>] [-t <timeout>] <TraceProfile(s)>',
    summary: 'Misc Functions: Trace profile handling.',
    category: 'Node / O&M',
  },
  mfm: {
    syntax: 'mfm[adshy] <profile numbers> | -v <profile numbers> | <trace name> <IEs>',
    summary: 'Misc Functions: Trace profile handling using metadata and RMDI API.',
    category: 'Node / O&M',
  },

  // --- Open-Radio (M-Plane NG-OLLS) ---
  oran: {
    syntax: 'oran [-r <radios>] <subcommand>',
    summary: 'Open-Radio parent command for M-Plane NG-OLLS radios.',
    category: 'Open-Radio',
  },
  orx: {
    syntax: 'orx[acglpr] [-r <radios>]',
    summary: 'Open-Radio miscellaneous commands (list, get, alarm, restart).',
    category: 'Open-Radio',
  },
  orxio: {
    syntax: 'orxio[ad] [-r <radios>] [-p name=<name> [-p line-out=<true|false>]]',
    summary: 'Open-Radio external IO output-setting management.',
    category: 'Open-Radio',
  },
  orxs: {
    syntax: 'orxs[d] [-r <radios>] [SSM1,SSM2,...]',
    summary: 'Open-Radio SyncE SSM acceptance-list management.',
    category: 'Open-Radio',
  },
  ori: {
    syntax: 'ori[shxc] [-r <radios>]',
    summary: 'Open-Radio HW/SW inventory.',
    category: 'Open-Radio',
  },
  ors: {
    syntax: 'ors[vdiacp] [-r <radios>]',
    summary: 'Open-Radio SW upgrade.',
    category: 'Open-Radio',
  },
  orf: {
    syntax: 'orf[elptb] [-r <radios>] [directory]',
    summary: 'Open-Radio File Management.',
    category: 'Open-Radio',
  },
  ort: {
    syntax: 'ort[se] -r <radio>',
    summary: 'Open-Radio troubleshooting.',
    category: 'Open-Radio',
  },
  orp: {
    syntax: 'orp[icdseurlxth] [<flags>] [<measurement-object>]',
    summary: 'Open-Radio Performance Monitoring.',
    category: 'Open-Radio',
  },

  // =========================================================================
  // Other / Utility / Shell / Scripting Commands
  // =========================================================================
  uv: {
    syntax: 'uv [<pattern>|<var>=<value>]',
    summary: 'Display or change MoShell configuration settings (user variables).',
    category: 'Scripting',
  },
  pv: {
    syntax: 'pv [<pattern>]',
    summary: 'Print all scripting variables (or those matching `<pattern>`).',
    category: 'Scripting',
  },
  'l+': {
    syntax: 'l+[m][s][o] [<logfile>] / l- / l?',
    summary: 'Open a MoShell logfile (`l+m` = quiet/minimal capture for Unix/Perl post-processing).',
    category: 'Mode',
  },
  'l-': {
    syntax: 'l-[s]',
    summary: 'Close the active MoShell logfile.',
    category: 'Mode',
  },
  'l?': {
    syntax: 'l?',
    summary: 'Show active MoShell logfile status.',
    category: 'Mode',
  },
  dbc: {
    syntax: 'dbc[i|s|a] [<cvname|dbdat|cvzip|mobatch-folder>]',
    summary: 'Database consistency check for RCS (`dbci`) or CPP nodes.',
    category: 'Node / O&M',
  },
  dbd: {
    syntax: 'dbd[p] <cv1|dbdat1> <cv2|dbdat2>',
    summary: 'Compare the database contents of two CVs or `db.dat` files.',
    category: 'Node / O&M',
  },
  dbcv: {
    syntax: 'dbcv[r]',
    summary: 'Perform a DB consistency check (`dbc`) on the `db.dat` files of CVs stored on the node.',
    category: 'Node / O&M',
  },
  coli: {
    syntax: 'coli',
    summary: 'Open an interactive COLI or RCS-COLI session to the node.',
    category: 'Mode',
  },
  comcli: {
    syntax: 'comcli',
    summary: 'Open an interactive COMCLI/ECLI session to the node (COM nodes).',
    category: 'Mode',
  },
  ecli: {
    syntax: 'ecli',
    summary: 'Open an interactive ECLI session to the node (COM nodes).',
    category: 'Mode',
  },
  esci: {
    syntax: 'esci',
    summary: 'Start Ericsson Support Command Interface mode (RCS nodes).',
    category: 'Mode',
  },
  yangcli: {
    syntax: 'yangcli[+]',
    summary: 'Start command line to `yangbrowser` or generate yangbrowser logs (YANG nodes).',
    category: 'Mode',
  },
  netconf: {
    syntax: 'netconf[y][g][gx] [<commandFile>]',
    summary: 'Open an interactive NETCONF session or execute a NETCONF command file (COM/YANG nodes).',
    category: 'Mode',
  },
  'c+': {
    syntax: 'c+ / c1 / c2 / c- / c? / c0',
    summary: 'Switch between COM node Linux shell, RCS-COLI shell, or COMCLI shell.',
    category: 'Mode',
  },
  mcl: {
    syntax: 'mcl[d] [<moClass-filter>] [<command-filter>]',
    summary: 'List available MO-Context TN commands.',
    category: 'Node / O&M',
  },
  mcc: {
    syntax: 'mcc / lmcc <moFilter> <comcli-commands>',
    summary: 'Execute MO-Context COMCLI/TN commands.',
    category: 'Node / O&M',
    supportsLPrefix: true,
  },
  bo: {
    syntax: 'bo[ar] / ba[swdpmu] / br[wdm] / be[0-50] / bp',
    summary: 'Manage board groups for running COLI commands across multiple boards.',
    category: 'Node / O&M',
  },
  ba: {
    syntax: 'ba[swdpmu] <boardGroup> <boards>',
    summary: 'Add boards to a board group.',
    category: 'Node / O&M',
  },
  br: {
    syntax: 'br[wdm] <boardGroup>',
    summary: 'Remove a board group or boards from a board group.',
    category: 'Node / O&M',
  },
  bp: {
    syntax: 'bp',
    summary: 'Print all defined board groups.',
    category: 'Node / O&M',
  },
  lh: {
    syntax: 'lh[z][x] <boardGroup>|<moGroup> {<OSE-command>|run <cmdFile>} [| <unix-cmds>]',
    summary: 'Run COLI commands on all boards of a board group or MO group.',
    category: 'Node / O&M',
  },
  mon: {
    syntax: 'mon[?dubcfstkaxevwz46-] [<board(s)|boardGroup>] [</path/to/logfile>]',
    summary: 'Start/stop/check CPP target monitor or Linux monitor session (TCP/UDP/disk mode).',
    category: 'Node / O&M',
  },
  'sql+': {
    syntax: 'sql+ / sql- / sql? [<heap>]',
    summary: 'Start/stop/check the SQL client on the node.',
    category: 'Mode',
  },
  pgu: {
    syntax: 'pgu[c][f][r] [-p <boards>] /path/to/newLM [<cvcomment>]',
    summary: 'Program Upgrade (lab use—load black loadmodules).',
    category: 'MO Write',
  },
  procload: {
    syntax: 'procload [| <unix-cmds>]',
    summary: 'Print processor load on node boards.',
    category: 'Node / O&M',
  },
  proctemp: {
    syntax: 'proctemp [| <unix-cmds>]',
    summary: 'Print processor temperature on node boards.',
    category: 'Node / O&M',
  },
  proglist: {
    syntax: 'proglist [-e] [<string>] [| <unix-cmds>]',
    summary: 'List running programs on boards or board groups.',
    category: 'Node / O&M',
  },
  progkill: {
    syntax: 'progkill [-e] [<string>]',
    summary: 'Restart/kill programs on boards or board groups.',
    category: 'MO Write',
  },
  fte: {
    syntax: 'fte <te-command> [<trace-groups>|all] [<string>]',
    summary: 'Filtered `te` (trace and error) command.',
    category: 'Node / O&M',
  },
  tc: {
    syntax: 'tc[les][a][p] [-f <filter>] [-l <loglevels>] [<provider|event>]',
    summary: 'Trace event handling for MSRBS and Cloud RAN (list/enable/filter).',
    category: 'Node / O&M',
  },
  goxb: {
    syntax: 'goxb[acib] [-p <advpw>] <commands>',
    summary: 'Run shell commands in XB boards (CMXB/SCXB/SMXB).',
    category: 'Node / O&M',
  },
  ftree: {
    syntax: 'ftree[f][d][1] [<lnh>/][<directory>]',
    summary: 'Recursive listing of a directory on the node or workstation filesystem.',
    category: 'Node / O&M',
  },
  ftget: {
    syntax: 'ftget[1][c] [<options>] <source> [<destination>]',
    summary: 'Download files or directories from the node via FTP/SFTP.',
    category: 'Node / O&M',
  },
  ftput: {
    syntax: 'ftput[1][c] [<options>] <source> [<destination>]',
    summary: 'Upload files or directories to the node via FTP/SFTP.',
    category: 'MO Write',
  },
  ftdel: {
    syntax: 'ftdel[1][a] <remotePath>',
    summary: 'Delete files or directories on the node via FTP/SFTP.',
    category: 'MO Write',
  },
  ftrun: {
    syntax: 'ftrun <options>',
    summary: 'Execute FTP/SFTP batch transfer operations.',
    category: 'Node / O&M',
  },
  htget: {
    syntax: 'htget <remoteFile> [<localFile|localDir>]',
    summary: 'Download files using HTTP or HTTPS.',
    category: 'Node / O&M',
  },
  edit: {
    syntax: 'edit <remoteFile>',
    summary: 'Edit a file on the node.',
    category: 'MO Write',
  },
  fclean: {
    syntax: 'fclean[f|ff|a|d|e] [<lnh>/][<directory>] [-f <filename-filter>]',
    summary: 'Remove obsolete loadmodules or recursively remove a directory on the node.',
    category: 'MO Write',
  },
  hi: {
    syntax: 'hi [<commandFilter>]',
    summary: 'Print history of MoShell commands entered in the current session.',
    category: 'Scripting',
  },
  time: {
    syntax: 'time[mt] <command>|<logfile>',
    summary: 'Measure execution time of a MoShell command or each command in a script.',
    category: 'Scripting',
  },
  pipe: {
    syntax: 'pipe <moshell-cmd> | <unix-cmd>',
    summary: 'Execute a MoShell command and pipe its output to a local Unix command.',
    category: 'Scripting',
  },
  lmid: {
    syntax: 'lmid[c][h] <pattern>|refresh',
    summary: 'Print translation of loadmodule product numbers or T&E error codes.',
    category: 'Node / O&M',
  },
  upid: {
    syntax: 'upid[om] <pattern>|refresh',
    summary: 'Print translation of UpgradePackage product numbers.',
    category: 'Node / O&M',
  },
  prox: {
    syntax: 'prox[+-]',
    summary: 'Toggle display of proxy IDs in `get <mo> <attribute>` printouts.',
    category: 'Mode',
  },
  col: {
    syntax: 'col',
    summary: 'Toggle ANSI color output in MoShell.',
    category: 'Mode',
  },
  ul: {
    syntax: 'ul',
    summary: 'Toggle display of `userLabel` in `st`/`lst` and `pget`/`lpget` printouts.',
    category: 'Mode',
  },
  conf: {
    syntax: 'conf[bld][+-]',
    summary: 'Toggle confirmation prompts on MO commands (`confb-` disables confirmation).',
    category: 'Mode',
  },
  gs: {
    syntax: 'gs[+-] / gsg[+-]',
    summary: 'Toggle display of old/new attribute values in `set`/`bl`/`deb` commands.',
    category: 'Mode',
  },
  ip2d: {
    syntax: 'ip2d <ip-address>',
    summary: 'Convert an IP address to a decimal integer.',
    category: 'Scripting',
  },
  d2ip: {
    syntax: 'd2ip <decimal>',
    summary: 'Convert a decimal integer to an IP address.',
    category: 'Scripting',
  },
  h2ip: {
    syntax: 'h2ip <hex>',
    summary: 'Convert a hexadecimal number to an IP address.',
    category: 'Scripting',
  },
  h2d: {
    syntax: 'h2d <hex>',
    summary: 'Convert a hexadecimal number to decimal.',
    category: 'Scripting',
  },
  d2h: {
    syntax: 'd2h <decimal>',
    summary: 'Convert a decimal integer to hexadecimal.',
    category: 'Scripting',
  },
  h2b: {
    syntax: 'h2b <hex>',
    summary: 'Convert hexadecimal to binary.',
    category: 'Scripting',
  },
  b2h: {
    syntax: 'b2h <binary>',
    summary: 'Convert binary to hexadecimal.',
    category: 'Scripting',
  },
  d2b: {
    syntax: 'd2b <decimal>',
    summary: 'Convert decimal to binary.',
    category: 'Scripting',
  },
  b2d: {
    syntax: 'b2d <binary>',
    summary: 'Convert binary to decimal.',
    category: 'Scripting',
  },
  rb2ip: {
    syntax: 'rb2ip [<iublink>]',
    summary: 'Print mapping of RNC IubLink MOs to RBS O&M IP addresses (OSS-RC).',
    category: 'Node / O&M',
  },
  z2f: {
    syntax: 'z2f [<zipfile>]',
    summary: 'Convert an Evo8300 T&E ramdisk zipfile to a text file.',
    category: 'Node / O&M',
  },
  encpw: {
    syntax: 'encpw[f]',
    summary: 'Create an encoded password or encrypt a `.mos` / `.xml` command file.',
    category: 'Scripting',
  },
  mos2ro: {
    syntax: 'mos2ro <moshell.zip> [/path/to/dest/]',
    summary: 'Generate an installation package for the MoShell read-only version.',
    category: 'Scripting',
  },
  gpg: {
    syntax: 'gpg <file>',
    summary: 'Decrypt a GPG-encrypted ESI/DDB or PMD file (standalone or inside zip/tgz).',
    category: 'Node / O&M',
  },
  esi2dcg: {
    syntax: 'esi2dcg[k] <file> [/path/to/dest/]',
    summary: 'Convert a decrypted MSRBS ESI file to a `dcgm.zip` archive.',
    category: 'Node / O&M',
  },
  enm: {
    syntax: 'enm <command>',
    summary: 'Run an ENM-CLI command (`cmedit` or `alarm`) or ENM-CLI command file.',
    category: 'Node / O&M',
  },
  wait: {
    syntax: 'wait <delay>|<HH:MM:SS>',
    summary: 'Wait for a duration (`5s`, `2m`, `1h`, `1rop`) or until a target time. Safe inside loops.',
    category: 'Scripting',
    tip: 'Always prefer `wait` over `sleep` inside `for` loops.',
  },
  wf: {
    syntax: 'wf[o][a][t] <file>',
    summary: 'Write lines to a file (`wfo` overwrite, `wfa` append, `wft` timestamp).',
    category: 'Scripting',
  },
  return: {
    syntax: 'return',
    summary: 'Exit the current `.mos` script without exiting MoShell.',
    category: 'Scripting',
  },
  print: {
    syntax: 'print <text or $variables>',
    summary: 'Print a line or expanded script variable values.',
    category: 'Scripting',
  },
  alias: {
    syntax: 'alias[f] [<alias> <command>]',
    summary: 'Print or define MoShell command aliases (commonly used in `moshellrc`).',
    category: 'Scripting',
  },
  unalias: {
    syntax: 'unalias <alias>',
    summary: 'Remove a previously defined MoShell alias.',
    category: 'Scripting',
  },
  lf: {
    syntax: 'lf[c] <file>',
    summary: 'Load a `moshellrc` file or an offline COLI file.',
    category: 'Scripting',
  },
  bg: {
    syntax: 'bg[g] / bgs / bgw [-t <secs>] [<commands>|<id(s)>|all] [<maxtime>]',
    summary: 'Run MoShell commands in the background (`bg`), check status (`bgs`), or wait (`bgw`).',
    category: 'Scripting',
  },
  bgs: {
    syntax: 'bgs [<id(s)>|all]',
    summary: 'Check status of background MoShell jobs.',
    category: 'Scripting',
  },
  bgw: {
    syntax: 'bgw [-t <secs>] [<id(s)>|all] [<maxtime>]',
    summary: 'Wait for background MoShell jobs to complete.',
    category: 'Scripting',
  },
  smd: {
    syntax: 'smd[slcr] [-m <days>] [-s <size>] [-f <filter>] [-d <dir>]',
    summary: 'Server Maintenance: disk usage inspection and cleanup.',
    category: 'Node / O&M',
  },
  split: {
    syntax: 'split [<size>] <file>',
    summary: 'Split a file into smaller parts for upload to MHWeb or SMSWeb.',
    category: 'Scripting',
  },
  dia: {
    syntax: 'dia[v|x|g|ls|ds|os|...] [<ME addr|ME Name> ...]',
    summary: 'Create/manage a DIA user session connected to primary and neighbor MEs.',
    category: 'Mode',
  },
  pe: {
    syntax: 'pe[c][l][k] [<interval>|<pid>] [<trigger>] [<actionScript>] [<iterations>]',
    summary: 'CPP post-event functions.',
    category: 'Node / O&M',
  },
  q: {
    syntax: 'q / by / exit / quit [<exitcode>]',
    summary: 'Exit MoShell (optionally with a numeric exit code).',
    category: 'Scripting',
  },
  quit: {
    syntax: 'quit [<exitcode>]',
    summary: 'Exit MoShell.',
    category: 'Scripting',
  },
  exit: {
    syntax: 'exit [<exitcode>]',
    summary: 'Exit MoShell.',
    category: 'Scripting',
  },

  // =========================================================================
  // PM Commands
  // =========================================================================
  pmom: {
    syntax: 'pmom[acdpo] [<moClass>] [<counter>] [<data-type>] [<flags>] [<desc>]',
    summary: 'Print description of PM counters.',
    category: 'PM',
  },
  kmom: {
    syntax: 'kmom[d] [<area>] [<kpiName>] [<moClass>] [<formula>] [<desc>]',
    summary: 'Print description and formulas of KPIs.',
    category: 'PM',
  },
  pget: {
    syntax: 'pget[m] / lpget[m] [<moFilter>|all] [<attr-filter>|all] [<val-filter>]',
    summary: 'Read PM counter attribute(s) from MO(s).',
    category: 'PM',
    supportsLPrefix: true,
  },
  spget: {
    syntax: 'spget / lspget [<moFilter>|all] [<attr-filter>|all] [<val-filter>]',
    summary: 'Read PM counter attribute(s) one by one ("slow pget").',
    category: 'PM',
    supportsLPrefix: true,
  },
  hpget: {
    syntax: 'hpget[c][m] / lhpget[c][m] <moFilter> [<attr-filter>] [<val-filters>]',
    summary: 'Read PM counter attribute(s) horizontally—one line per MO.',
    category: 'PM',
    supportsLPrefix: true,
  },
  pdiff: {
    syntax: 'pdiff / lpdiff [<moFilter>|all] [<attr-filter>|all] [<val-filter>]',
    summary: 'Print incrementation of PM attributes between two reads.',
    category: 'PM',
    supportsLPrefix: true,
  },
  hpdiff: {
    syntax: 'hpdiff[m] / lhpdiff[m] [<moFilter>|all] [<attr-filter>|all] [<val-filters>]',
    summary: 'Print incrementation of PM attributes horizontally—one line per MO.',
    category: 'PM',
    supportsLPrefix: true,
  },
  pmx: {
    syntax: 'pmx[flags] [<moFilter>] [<counter|kpi>] [-m <hrs>] [-s <start>] [-e <end>] [-o <fmt>]',
    summary: 'Display counter or KPI values from statistics ROP files or real-time MOs.',
    category: 'PM',
  },
  pmx2: {
    syntax: 'pmx2[h][f] <moFilter> <counter-filter> [-u] [-i 0|1|2] [<time options>]',
    summary: 'Display real-time radio performance counter values.',
    category: 'PM',
  },
  pmr: {
    syntax: 'pmr[agfkwop3z] [-r <report(s)>] [-m <hrs>] [-s <start>] [-e <end>] [-o <fmt>]',
    summary: 'Produce PM KPI reports from statistics ROP files and CPI formulas.',
    category: 'PM',
  },
  pme: {
    syntax: 'pme[fd][cgurvxyz] [<pm_logdir|uehexcep.zip>] [-m <hrs>] [-s <start>] [-e <end>]',
    summary: 'Fetch and decode event ROP files (RNC/RBS/ERBS/MSRBS/YRBS).',
    category: 'PM',
  },
  pst: {
    syntax: 'pst [<scan-filter>|<scan-proxy>] [<scan-state>]',
    summary: 'List all PM scanners and their current state.',
    category: 'PM',
  },
  pgets: {
    syntax: 'pgets[m][n][r] [<scan-filter>|<scan-proxy>] [<contents-filter>]',
    summary: 'Print the counters defined in PM scanner(s).',
    category: 'PM',
  },
  pcr: {
    syntax: 'pcr[pcfpdazg] / lpcr <ScannerName|JobName> <moFilter|moGroup|counterFile> [<counter>] [<granularity>]',
    summary: 'Create a Statistics Scanner or PmJob.',
    category: 'PM',
    supportsLPrefix: true,
  },
  pcrk: {
    syntax: 'pcrk[f][v][d] [<kpiDefFile>] [<granularity>]',
    summary: 'Create `PmKpi` definitions on the node.',
    category: 'PM',
  },
  pbl: {
    syntax: 'pbl <scan-filter>|<scan-proxy>',
    summary: 'Suspend a PM scanner.',
    category: 'PM',
  },
  pdeb: {
    syntax: 'pdeb <scan-filter>|<scan-proxy>',
    summary: 'Resume a suspended PM scanner.',
    category: 'PM',
  },
  pdel: {
    syntax: 'pdel <scan-filter>|<scan-proxy>',
    summary: 'Delete a PM scanner.',
    category: 'PM',
  },
  emom: {
    syntax: 'emom [uetr|gpeh|ctr|all] [<event-filter>]',
    summary: 'Display list of events available for event-based scanners (RNC/RBS).',
    category: 'PM',
  },
  pset: {
    syntax: 'pset[d]',
    summary: 'Set the contents of an event-based scanner (RNC/RBS/LTE/ENB/MSRBS).',
    category: 'PM',
  },
};

export const PRESET_VAR_DOCS: Record<string, string> = {
  $nodename: 'Name of the currently connected node.',
  $ipaddress: 'O&M IP address of the connected node.',
  $ws_ip: 'Workstation IP address seen by the node.',
  $local_ws_ip: 'Local workstation IP address.',
  $nodetype: 'Detected node type (e.g. `RadioNode`, `ERBS`, `RNC`).',
  $Me: 'LDN of the root `ManagedElement` MO.',
  $mibprefix: 'FDN prefix (`SubNetwork=...,MeContext=...`).',
  $rats: 'Configured RATs on the node (e.g. `GLWN` on MSRBSv2).',
  $gnbfunctions: 'Configured gNB functions (`C`/`U`/`D` for CUCP/CUUP/DU).',
  $comcli: 'Non-zero (`>0`) on ECIM/COM / RadioNode platforms.',
  $cpplinux: 'Non-zero (`>0`) on Evo8300 / CPP-Linux nodes.',
  $yangcli: 'Non-zero (`>0`) on O1/YANG / Cloud-RAN nodes.',
  $cloudmom: '`0` = Baseband/RAN Compute, `1` = Cloud-RAN.',
  $momversion: 'Active MOM version loaded in the session.',
  $momfile: 'Path to the loaded MOM file.',
  $comtopmomversion: 'COM Top MOM version.',
  $momdocnumber: 'MOM document number.',
  $momdocrevision: 'MOM document revision.',
  $cellomomversion: 'CPP/Cello MOM version.',
  $cppversion: 'CPP platform software version.',
  $moshell_version: 'Running MoShell version string (e.g. `26.0y`).',
  $moshelldir: 'Local MoShell installation directory.',
  $moshellrc: 'Path to the user `moshellrc` file.',
  $globmoshellrc: 'Path to the global `moshellrc` file.',
  $gawk: 'Path to the `gawk` binary used by MoShell.',
  $scripts: 'Default MoShell scripts directory.',
  $logdir: 'Default MoShell log directory.',
  $logfile: 'Path of the currently open/last MoShell logfile.',
  $tempdir: 'MoShell temporary working directory.',
  $jarxmldir: 'Directory storing JAR/XML MOM files.',
  $moshell_cmdfile: 'Path to the currently executing `.mos` command file.',
  $uname: 'Operating system name (`uname`).',
  $os: 'Detected OS identifier.',
  $password: 'Current session password (clear with `$password = `).',
  $session_id: 'Unique MoShell session identifier.',
  $returncode: 'Return code of the last command (`0` = OK).',
  $command_result: 'Output/result of the last command.',
  $action_result: 'Return value of the last MO action (`acc`).',
  $nr_of_mos: 'Number of MOs matched by the last `pr`/`ma`/`st`/`get` command.',
  $nr_of_mos_ok: 'Number of MOs that succeeded in the last operation.',
  $nr_of_alarms: 'Number of active alarms from the last `al` command.',
  $nr_of_scanners: 'Number of PM scanners from `pst`.',
  $nr_of_counter_instances: 'Number of PM counter instances matched.',
  $nr_of_vars: 'Number of variables matched by `pv`.',
  $nr_of_lines: 'Number of lines read by `readfile()`.',
  $split_last: 'Number of elements produced by the last `split()` call.',
  $split_separator: 'Delimiter regex used by `split()`.',
  $errorline: 'Line number where the last script error occurred.',
  $errorcmdline: 'Command text of the line that errored.',
  $nextcmdline: 'Next command line to execute.',
  $0: 'Full `run` command line that invoked the current script.',
  $1: 'First positional argument passed to `run` or a `func`.',
  $2: 'Second positional argument passed to `run` or a `func`.',
  $3: 'Third positional argument passed to `run` or a `func`.',
};

export interface CommandLookupResult {
  doc: CommandDoc;
  usedLPrefix: boolean;
}

const L_PREFIX_BASES = [
  'hpdiff', 'hpget', 'spget', 'pdiff', 'pget', 'pcr',
  'hget', 'kget', 'zget', 'fget', 'eget', 'sget', 'rget', 'get',
  'eset', 'rset', 'fset', 'set',
  'rdel', 'fdel', 'del',
  'facc', 'acc', 'acl',
  'diff', 'fro', 'lko', 'lk', 'lu', 'pr', 'ma', 'mr', 'st', 'bl', 'deb', 'gm', 'mcc',
];

const SUFFIX_FAMILIES = [
  'inv', 'cab', 'sdi', 'sdx', 'stc', 'std', 'stv', 'stt', 'sta', 'ste', 'sti', 'sts', 'stz',
  'hc', 'dcg', 'trg', 'lkr', 'rinp', 'uer', 'ced', 'al', 'lg',
  'mfa', 'mfc', 'mfi', 'mfs', 'mft', 'mfm',
  'orxio', 'orxs', 'orx', 'ori', 'ors', 'orf', 'ort', 'orp',
  'pmx2', 'pmx', 'pmr', 'pme', 'pgets', 'pcrk', 'pcr', 'pmom', 'kmom', 'hpget', 'hpdiff', 'pget',
  'hget', 'kget', 'get', 'pr', 'ma', 'mr', 'set', 'eset', 'rset', 'bl', 'deb', 'acc', 'cr', 'del',
  'diff', 'rget', 'gm', 'sc', 'mom', 'run', 'trun', 'pol', 'conf', 'prox', 'gs',
  'dbc', 'dbd', 'dbcv', 'ftget', 'ftput', 'ftdel', 'ftree', 'fclean', 'mon', 'lh', 'wf', 'time',
];

/**
 * Resolve a MoShell command token (including `l`-prefixed variants like `lhget`
 * and flag-suffixed commands like `invxtyg`, `invlc`, `l+m`, `confb-`, `prs`).
 */
export function lookupCommandDoc(rawCmd: string): CommandLookupResult | undefined {
  // 1. Exact match
  if (COMMAND_DOCS[rawCmd]) {
    return { doc: COMMAND_DOCS[rawCmd], usedLPrefix: false };
  }

  // 2. Mode toggles with flags (l+m, l+ms, u+s, r+s, s++, c1, c-, etc.)
  if (/^l\+[mso]+$/.test(rawCmd)) {
    return { doc: COMMAND_DOCS['l+'], usedLPrefix: false };
  }
  if (/^u\+s$/.test(rawCmd)) {
    return { doc: COMMAND_DOCS['u+'], usedLPrefix: false };
  }
  if (/^r\+s$/.test(rawCmd)) {
    return { doc: COMMAND_DOCS['r+'], usedLPrefix: false };
  }
  if (/^s\+\+$/.test(rawCmd)) {
    return { doc: COMMAND_DOCS['s+'], usedLPrefix: false };
  }
  if (/^c[012?-]$/.test(rawCmd)) {
    return { doc: COMMAND_DOCS['c+'], usedLPrefix: false };
  }

  // 3. `l`-prefixed MO commands (lget, lhget, lpr, lst, lma, lset, lbl, ldeb, ...)
  if (rawCmd.startsWith('l') && rawCmd.length > 2) {
    const withoutL = rawCmd.slice(1);
    const direct = COMMAND_DOCS[withoutL];
    if (direct?.supportsLPrefix) {
      return { doc: direct, usedLPrefix: true };
    }
    for (const base of L_PREFIX_BASES) {
      if (withoutL.startsWith(base) && COMMAND_DOCS[base]?.supportsLPrefix) {
        return { doc: COMMAND_DOCS[base], usedLPrefix: true };
      }
    }
  }

  // 4. Flag-suffixed base commands (invl, invlc, invxtyg, cabx, lga, lgg, pmxh, hgetc, prs, confb-, ...)
  for (const base of SUFFIX_FAMILIES) {
    if (rawCmd.startsWith(base) && COMMAND_DOCS[base]) {
      return { doc: COMMAND_DOCS[base], usedLPrefix: false };
    }
  }

  return undefined;
}
