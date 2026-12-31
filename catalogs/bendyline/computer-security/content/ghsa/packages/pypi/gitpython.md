---
id: "ghsa-package-pypi-gitpython"
title: "gitpython"
aliases:
  - "PyPI/gitpython"
  - "gitpython (PyPI)"
  - "pkg:pypi/gitpython"
ghsaPackage:
  ecosystem: "PyPI"
  name: "gitpython"
  advisories: 18
  moderate: 1
  high: 16
  critical: 1
  latest: "2026-09-30"
---

# gitpython

Security advisories reviewed by GitHub for the PyPI package gitpython: 18 advisories (1 critical, 16 high, 1 moderate), most recently published 2026-09-30. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=gitpython>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-whh4-5q6c-9v3x](https://github.com/advisories/GHSA-whh4-5q6c-9v3x) | MODERATE | GitPython: --no-index bypasses diff unsafe-option protections and enables a blind local-file content oracle | introduced 3.1.59, fixed 3.1.60 | 3.1.60 | 2026-09-30 |
| [GHSA-239g-whfq-7xj9](https://github.com/advisories/GHSA-239g-whfq-7xj9) (CVE-2026-87817) | HIGH | GitPython: Repository content can impersonate the git directory, leading to arbitrary code execution | introduced 0, fixed 3.1.60 | 3.1.60 | 2026-09-30 |
| [GHSA-2pxq-5vcg-rq29](https://github.com/advisories/GHSA-2pxq-5vcg-rq29) (withdrawn) | HIGH | Duplicate Advisory: Repository content can impersonate the git directory, leading to arbitrary code execution | introduced 0, last_affected 3.1.59 |  | 2026-09-09 |
| [GHSA-qpf5-3wfw-fh7q](https://github.com/advisories/GHSA-qpf5-3wfw-fh7q) (withdrawn) | HIGH | Duplicate Advisory: Denial of Service via catastrophic backtracking (ReDoS) in Actor.name_email_regex — commit author/committer field parsing | introduced 0, last_affected 3.1.59 |  | 2026-09-09 |
| [GHSA-rw58-wc66-99g4](https://github.com/advisories/GHSA-rw58-wc66-99g4) (CVE-2026-87818) (withdrawn) | HIGH | Duplicate Advisory: GitPython 3.1.59: --no-index bypasses diff unsafe-option protections and enables a blind local-file content oracle | introduced 3.1.59 |  | 2026-09-09 |
| [GHSA-89ff-m8wv-p99r](https://github.com/advisories/GHSA-89ff-m8wv-p99r) (withdrawn) | HIGH | Duplicate Advisory: GitPython: Incomplete unsafe_git_revision_options denylist omits --contents/-S, enabling arbitrary file read via Repo.blame() | introduced 0, last_affected 3.1.58 |  | 2026-08-25 |
| [GHSA-7r39-6q8m-qw68](https://github.com/advisories/GHSA-7r39-6q8m-qw68) (withdrawn) | HIGH | Duplicate Advisory: clone_from()/clone() omit --separate-git-dir from unsafe_git_clone_options, enabling arbitrary git-directory creation outside the destination | introduced 0, last_affected 3.1.58 |  | 2026-08-25 |
| [GHSA-crmc-f4m7-33fj](https://github.com/advisories/GHSA-crmc-f4m7-33fj) (withdrawn) | HIGH | Duplicate Advisory: Arbitrary local file content disclosure via \[include\] directive in untrusted .gitmodules (SubmoduleConfigParser never disables merge_includes) | introduced 0, last_affected 3.1.58 |  | 2026-08-25 |
| [GHSA-3vrx-526r-64rm](https://github.com/advisories/GHSA-3vrx-526r-64rm) (withdrawn) | HIGH | Duplicate Advisory: GitPython: Arbitrary Git Repository Creation Outside the Working Tree via Unvalidated .gitmodules Submodule Name in GitPython | introduced 0, last_affected 3.1.57 |  | 2026-08-19 |
| [GHSA-7jx3-jqcp-hhgc](https://github.com/advisories/GHSA-7jx3-jqcp-hhgc) (withdrawn) | HIGH | Duplicate Advisory: GitPython: Unguarded git read-tree option forwarding in IndexFile.from_tree/reset/merge_tree enables arbitrary file overwrite | introduced 0, last_affected 3.1.57 |  | 2026-08-19 |
| [GHSA-w672-239g-c3gr](https://github.com/advisories/GHSA-w672-239g-c3gr) (withdrawn) | HIGH | Duplicate Advisory: GitPython: Arbitrary file read via --pathspec-from-file in IndexFile.remove() and Head.checkout() | introduced 0, last_affected 3.1.57 |  | 2026-08-19 |
| [GHSA-wv46-xpj8-pw53](https://github.com/advisories/GHSA-wv46-xpj8-pw53) (withdrawn) | HIGH | Duplicate Advisory: GitPython: Unsafe git option guard bypass via split_single_char_options=False short-option token smuggling enables command execution | introduced 0, last_affected 3.1.57 |  | 2026-08-19 |
| [GHSA-9xx9-hw38-h2w9](https://github.com/advisories/GHSA-9xx9-hw38-h2w9) (withdrawn) | HIGH | Duplicate Advisory: GitPython: git-config section-name injection enables arbitrary config directives (core.sshCommand RCE) | introduced 0, fixed 3.1.53 | 3.1.53 | 2026-08-03 |
| [GHSA-4vpg-pfj8-m33q](https://github.com/advisories/GHSA-4vpg-pfj8-m33q) (withdrawn) | HIGH | Duplicate Advisory: GitPython: command injection via unguarded Git options in \`Repo.archive()\`, \`git.ls_remote()\`, and arbitrary file overwrite via \`Repo.iter_commits()\` / \`Repo.blame()\` | introduced 0, last_affected 3.1.50 |  | 2026-08-01 |
| [GHSA-6r2r-ww24-7h52](https://github.com/advisories/GHSA-6r2r-ww24-7h52) (withdrawn) | HIGH | Duplicate Advisory: GitPython: Command Injection via git long-option prefix abbreviation bypass of CVE-2026-42215 blocklist | introduced 0, last_affected 3.1.50 |  | 2026-08-01 |
| [GHSA-cw2r-r7mw-j3hc](https://github.com/advisories/GHSA-cw2r-r7mw-j3hc) (withdrawn) | CRITICAL | Duplicate Advisory: GitPython unsafe clone option gate bypass through joined short options | versions 3.1.50 |  | 2026-08-01 |
| [GHSA-m4f3-g4cq-hqrx](https://github.com/advisories/GHSA-m4f3-g4cq-hqrx) (withdrawn) | HIGH | Duplicate Advisory: GitPython: Environment-variable exfiltration via os.path.expandvars() on Repo.clone_from() URL | introduced 0, last_affected 3.1.51 |  | 2026-08-01 |
| [GHSA-3rp5-jjmw-4wv2](https://github.com/advisories/GHSA-3rp5-jjmw-4wv2) (CVE-2026-69097) | HIGH | GitPython: git-config section-name injection enables arbitrary config directives (core.sshCommand RCE) | introduced 0, fixed 3.1.53 | 3.1.53 | 2026-07-24 |
