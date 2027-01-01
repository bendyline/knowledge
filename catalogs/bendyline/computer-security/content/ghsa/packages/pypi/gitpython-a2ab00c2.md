---
id: "ghsa-package-pypi-gitpython-a2ab00c2"
title: "GitPython"
aliases:
  - "PyPI/GitPython"
  - "GitPython (PyPI)"
  - "pkg:pypi/GitPython"
ghsaPackage:
  ecosystem: "PyPI"
  name: "GitPython"
  advisories: 43
  high: 30
  moderate: 9
  critical: 4
  latest: "2026-10-27"
---

# GitPython

Security advisories reviewed by GitHub for the PyPI package GitPython: 43 advisories (4 critical, 30 high, 9 moderate), most recently published 2026-10-27. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=GitPython>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-23mf-xhv8-69c2](../../2026/10/GHSA-23mf-xhv8-69c2.md) | HIGH | GitPython: arbitrary file read via attacker-controlled branch name in \`Head.checkout()\` (incomplete fix of CVE-2026-78679) | introduced 0, fixed 3.2.0 | 3.2.0 | 2026-10-27 |
| [GHSA-gq48-pqfc-9p58](https://github.com/advisories/GHSA-gq48-pqfc-9p58) | MODERATE | GitPython: Submodule.move() follows an attacker-committed intermediate symlink outside the worktree | introduced 0, fixed 3.2.0 | 3.2.0 | 2026-10-27 |
| [GHSA-f9j4-qggq-h239](../../2026/10/GHSA-f9j4-qggq-h239.md) | HIGH | GitPython Remote.pull() refspec bypasses the --upload-pack unsafe-option guard, enabling arbitrary command execution | introduced 3.1.30, fixed 3.2.0 | 3.2.0 | 2026-10-27 |
| [GHSA-w8jc-g24h-crhw](../../2026/10/GHSA-w8jc-g24h-crhw.md) | HIGH | GitPython command wrappers omit unsafe protocol and option checks | introduced 0, fixed 3.2.0 | 3.2.0 | 2026-10-27 |
| [GHSA-fx3j-rwgx-fr94](https://github.com/advisories/GHSA-fx3j-rwgx-fr94) | MODERATE | GitPython: separate_git_dir leaks env vars via crafted .gitmodules submodule name | introduced 0, fixed 3.2.0 | 3.2.0 | 2026-10-27 |
| [GHSA-m64x-33q8-m5h7](../../2026/10/GHSA-m64x-33q8-m5h7.md) | HIGH | GitPython parse_actor_and_date() is vulnerable to quadratic backtracking on malformed identity lines | introduced 0, fixed 3.2.0 | 3.2.0 | 2026-10-27 |
| [GHSA-59cr-6r3x-644w](https://github.com/advisories/GHSA-59cr-6r3x-644w) | MODERATE | GitPython submodule update path traversal can write outside the repository | introduced 0, fixed 3.1.62 | 3.1.62 | 2026-09-30 |
| [GHSA-g5vv-9gxw-82hx](https://github.com/advisories/GHSA-g5vv-9gxw-82hx) (CVE-2026-87819) | HIGH | GitPython: Denial of Service via catastrophic backtracking (ReDoS) in Actor.name_email_regex — commit author/committer field parsing | introduced 0, fixed 3.1.60 | 3.1.60 | 2026-09-30 |
| [GHSA-3wxw-xv34-2frg](https://github.com/advisories/GHSA-3wxw-xv34-2frg) (CVE-2026-78679) | MODERATE | GitPython: TagReference.create positional reference bypasses kwargs-only --file guard, enabling arbitrary file read (incomplete fix of 3af0c251) | introduced 0, fixed 3.1.59 | 3.1.59 | 2026-09-08 |
| [GHSA-8mcc-hrx5-hvxc](https://github.com/advisories/GHSA-8mcc-hrx5-hvxc) (CVE-2026-78677) | HIGH | GitPython: clone_from()/clone() omit --separate-git-dir from unsafe_git_clone_options, enabling arbitrary git-directory creation outside the destination | introduced 0, fixed 3.1.59 | 3.1.59 | 2026-09-08 |
| [GHSA-5xxx-qhh7-9287](https://github.com/advisories/GHSA-5xxx-qhh7-9287) (CVE-2026-78678) | MODERATE | GitPython: Incomplete unsafe_git_revision_options denylist omits --contents/-S, enabling arbitrary file read via Repo.blame() | introduced 0, fixed 3.1.59 | 3.1.59 | 2026-09-08 |
| [GHSA-284h-m62q-gf8w](https://github.com/advisories/GHSA-284h-m62q-gf8w) (CVE-2026-78676) | CRITICAL | GitPython: Dormant multi-line git-config values are corrupted into live injected directives (e.g. core.hooksPath) on any unrelated GitConfigParser write, enabling RCE | introduced 0, fixed 3.1.59 | 3.1.59 | 2026-09-08 |
| [GHSA-7833-fr7j-v32q](https://github.com/advisories/GHSA-7833-fr7j-v32q) (CVE-2026-78675) | HIGH | GitPython: Arbitrary local file content disclosure via \[include\] directive in untrusted .gitmodules (SubmoduleConfigParser never disables merge_includes) | introduced 0, fixed 3.1.59 | 3.1.59 | 2026-09-08 |
| [GHSA-6rj2-96f5-chj9](https://github.com/advisories/GHSA-6rj2-96f5-chj9) (withdrawn) | HIGH | Duplicate Advisory: GitPython: TagReference.create positional reference bypasses kwargs-only --file guard, enabling arbitrary file read (incomplete fix of 3af0c251) | introduced 0, last_affected 3.1.58 |  | 2026-08-25 |
| [GHSA-9557-234j-7rv9](https://github.com/advisories/GHSA-9557-234j-7rv9) (withdrawn) | CRITICAL | Duplicate Advisory: Dormant multi-line git-config values are corrupted into live injected directives (e.g. core.hooksPath) on any unrelated GitConfigParser write, enabling RCE | introduced 0, last_affected 3.1.58 |  | 2026-08-25 |
| [GHSA-298h-jpq4-m665](https://github.com/advisories/GHSA-298h-jpq4-m665) (withdrawn) | HIGH | Duplicate Advisory: GitPython: Unguarded git option forwarding in Repo.init enables arbitrary command execution via --template clone hooks | introduced 0, last_affected 3.1.57 |  | 2026-08-19 |
| [GHSA-wvpp-8hx9-p66j](https://github.com/advisories/GHSA-wvpp-8hx9-p66j) (CVE-2026-76220) | HIGH | GitPython: Unsafe git option guard bypass via split_single_char_options=False short-option token smuggling enables command execution | introduced 0, fixed 3.1.58 | 3.1.58 | 2026-08-07 |
| [GHSA-jm78-9fvv-mhgr](https://github.com/advisories/GHSA-jm78-9fvv-mhgr) | HIGH | GitPython: git-config OPTION-name injection via =/#/whitespace bypasses name validator, enabling forged core.sshCommand/hooksPath (RCE) | introduced 0, fixed 3.1.58 | 3.1.58 | 2026-08-07 |
| [GHSA-hmq2-w58f-27jc](https://github.com/advisories/GHSA-hmq2-w58f-27jc) (CVE-2026-76222) | HIGH | GitPython: Arbitrary Git Repository Creation Outside the Working Tree via Unvalidated .gitmodules Submodule Name in GitPython | introduced 0, fixed 3.1.58 | 3.1.58 | 2026-08-07 |
| [GHSA-hh9p-6wh2-4mfc](https://github.com/advisories/GHSA-hh9p-6wh2-4mfc) (CVE-2026-76217) | MODERATE | GitPython: Arbitrary file read via --pathspec-from-file in IndexFile.remove() and Head.checkout() | introduced 0, fixed 3.1.58 | 3.1.58 | 2026-08-07 |
| [GHSA-9rj7-rf2p-w77r](https://github.com/advisories/GHSA-9rj7-rf2p-w77r) (CVE-2026-76218) | HIGH | GitPython: Unguarded git option forwarding in Repo.init enables arbitrary command execution via --template clone hooks | introduced 0, fixed 3.1.58 | 3.1.58 | 2026-08-07 |
| [GHSA-4gmw-gg2m-w46p](https://github.com/advisories/GHSA-4gmw-gg2m-w46p) (CVE-2026-76219) | HIGH | GitPython: Unguarded git read-tree option forwarding in IndexFile.from_tree/reset/merge_tree enables arbitrary file overwrite | introduced 0, fixed 3.1.58 | 3.1.58 | 2026-08-07 |
| [GHSA-p538-c434-8v24](https://github.com/advisories/GHSA-p538-c434-8v24) | MODERATE | GitPython: Arbitrary file truncation via git rev-list --output argument injection in unguarded Commit.count | introduced 0, fixed 3.1.56 | 3.1.56 | 2026-08-03 |
| [GHSA-539m-9xh6-q6rr](https://github.com/advisories/GHSA-539m-9xh6-q6rr) | MODERATE | GitPython: Incomplete unsafe_git_archive_options denylist omits --add-file / --add-virtual-file, enabling arbitrary file read via Repo.archive() | introduced 0, fixed 3.1.57 | 3.1.57 | 2026-08-03 |
| [GHSA-3f7w-8rr8-f37f](https://github.com/advisories/GHSA-3f7w-8rr8-f37f) | HIGH | GitPython: Unguarded git option forwarding in IndexFile.checkout() and TagReference.create() enables arbitrary file overwrite and arbitrary file read | introduced 0, fixed 3.1.57 | 3.1.57 | 2026-08-03 |
| [GHSA-94p4-4cq8-9g67](https://github.com/advisories/GHSA-94p4-4cq8-9g67) | HIGH | GitPython: Environment-variable exfiltration via Repo.create_remote() / Remote.add() URL (incomplete fix of GHSA-rwj8-pgh3-r573) | introduced 0, fixed 3.1.55 | 3.1.55 | 2026-07-24 |
| [GHSA-r9mr-m37c-5fr3](https://github.com/advisories/GHSA-r9mr-m37c-5fr3) | HIGH | GitPython: Unsafe git option guard bypass via single-character kwarg value token smuggling enables arbitrary command execution | introduced 0, fixed 3.1.54 | 3.1.54 | 2026-07-24 |
| [GHSA-6p8h-3wgx-97gf](https://github.com/advisories/GHSA-6p8h-3wgx-97gf) | HIGH | GitPython: Incomplete unsafe_git_clone_options denylist omits --template enabling arbitrary command execution via clone hooks | introduced 0, fixed 3.1.54 | 3.1.54 | 2026-07-24 |
| [GHSA-fjr4-x663-mwxc](https://github.com/advisories/GHSA-fjr4-x663-mwxc) | HIGH | GitPython: Arbitrary file overwrite via git diff --output argument injection in Diffable.diff (key- and value-controlled) | introduced 0, fixed 3.1.54 | 3.1.54 | 2026-07-24 |
| [GHSA-rwj8-pgh3-r573](https://github.com/advisories/GHSA-rwj8-pgh3-r573) (CVE-2026-67322) | HIGH | GitPython: Environment-variable exfiltration via os.path.expandvars() on Repo.clone_from() URL | introduced 0, fixed 3.1.52 | 3.1.52 | 2026-07-21 |
| [GHSA-956x-8gvw-wg5v](https://github.com/advisories/GHSA-956x-8gvw-wg5v) (CVE-2026-67323) | HIGH | GitPython: command injection via unguarded Git options in \`Repo.archive()\`, \`git.ls_remote()\`, and arbitrary file overwrite via \`Repo.iter_commits()\` / \`Repo.blame()\` | introduced 0, fixed 3.1.51 | 3.1.51 | 2026-07-21 |
| [GHSA-2f96-g7mh-g2hx](https://github.com/advisories/GHSA-2f96-g7mh-g2hx) (CVE-2026-67325) | HIGH | GitPython: Command Injection via git long-option prefix abbreviation bypass of CVE-2026-42215 blocklist | introduced 0, fixed 3.1.51 | 3.1.51 | 2026-07-21 |
| [GHSA-v396-v7q4-x2qj](https://github.com/advisories/GHSA-v396-v7q4-x2qj) | HIGH | GitPython unsafe clone option gate bypass through joined short options | introduced 3.1.50, fixed 3.1.51; versions 3.1.50 | 3.1.51 | 2026-07-21 |
| [GHSA-mv93-w799-cj2w](https://github.com/advisories/GHSA-mv93-w799-cj2w) | HIGH | GitPython: Newline injection in config_writer() section parameter bypasses CVE-2026-42215 patch, enabling RCE via core.hooksPath | introduced 0, fixed 3.1.50 | 3.1.50 | 2026-05-08 |
| [GHSA-v87r-6q3f-2j67](https://github.com/advisories/GHSA-v87r-6q3f-2j67) (CVE-2026-44244) | HIGH | GitPython: Newline injection in config_writer().set_value() enables RCE via core.hooksPath | introduced 0, fixed 3.1.49 | 3.1.49 | 2026-05-06 |
| [GHSA-7545-fcxq-7j24](https://github.com/advisories/GHSA-7545-fcxq-7j24) (CVE-2026-44243) | HIGH | GitPython reference APIs has a path traversal vulnerability that allows arbitrary file write and delete outside the repository | introduced 0, fixed 3.1.48 | 3.1.48 | 2026-05-06 |
| [GHSA-rpm5-65cw-6hj4](https://github.com/advisories/GHSA-rpm5-65cw-6hj4) (CVE-2026-42215) | HIGH | GitPython has Command Injection via Git options bypass | introduced 3.1.30, fixed 3.1.47 | 3.1.47 | 2026-04-25 |
| [GHSA-x2qx-6953-8485](https://github.com/advisories/GHSA-x2qx-6953-8485) (CVE-2026-42284) | HIGH | GitPython: Unsafe option check validates multi_options before shlex.split transformation | introduced 0, fixed 3.1.47 | 3.1.47 | 2026-04-25 |
| [GHSA-2mqj-m65w-jghx](https://github.com/advisories/GHSA-2mqj-m65w-jghx) (CVE-2024-22190) | HIGH | Untrusted search path under some conditions on Windows allows arbitrary code execution | introduced 0, fixed 3.1.41 | 3.1.41 | 2024-01-10 |
| [GHSA-cwvm-v4w8-q58c](https://github.com/advisories/GHSA-cwvm-v4w8-q58c) (CVE-2023-41040) | MODERATE | GitPython blind local file inclusion | introduced 0, fixed 3.1.37 | 3.1.37 | 2023-08-30 |
| [GHSA-wfm5-v35h-vwf4](https://github.com/advisories/GHSA-wfm5-v35h-vwf4) (CVE-2023-40590) | HIGH | GitPython untrusted search path on Windows systems leading to arbitrary code execution | introduced 0, fixed 3.1.33 | 3.1.33 | 2023-08-29 |
| [GHSA-pr76-5cm5-w9cj](https://github.com/advisories/GHSA-pr76-5cm5-w9cj) (CVE-2023-40267) | CRITICAL | GitPython vulnerable to remote code execution due to insufficient sanitization of input arguments | introduced 0, fixed 3.1.32 | 3.1.32 | 2023-08-11 |
| [GHSA-hcpj-qp55-gfph](https://github.com/advisories/GHSA-hcpj-qp55-gfph) (CVE-2022-24439) | CRITICAL | GitPython vulnerable to Remote Code Execution due to improper user input validation | introduced 0, fixed 3.1.30 | 3.1.30 | 2022-12-06 |
