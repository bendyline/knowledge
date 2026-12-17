---
id: "ghsa-package-pypi-asyncssh"
title: "asyncssh"
aliases:
  - "PyPI/asyncssh"
  - "asyncssh (PyPI)"
  - "pkg:pypi/asyncssh"
ghsaPackage:
  ecosystem: "PyPI"
  name: "asyncssh"
  advisories: 7
  moderate: 5
  high: 2
  latest: "2026-09-17"
---

# asyncssh

Security advisories reviewed by GitHub for the PyPI package asyncssh: 7 advisories (2 high, 5 moderate), most recently published 2026-09-17. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=asyncssh>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-rw4j-r22c-9gc3](https://github.com/advisories/GHSA-rw4j-r22c-9gc3) (CVE-2026-62949) | MODERATE | AsyncSSH: asyncio event-loop freeze via SSH maximum packet size = 0 in SSH_MSG_CHANNEL_OPEN / OPEN_CONFIRMATION | introduced 0, fixed 2.24.0 | 2.24.0 | 2026-09-17 |
| [GHSA-2wxc-x7rj-hg8f](https://github.com/advisories/GHSA-2wxc-x7rj-hg8f) (CVE-2026-54591) | HIGH | asyncssh has SCP Path Traversal to Arbitrary File Write | introduced 0, fixed 2.23.1 | 2.23.1 | 2026-08-26 |
| [GHSA-qr67-gv47-xwwh](https://github.com/advisories/GHSA-qr67-gv47-xwwh) (CVE-2026-54590) | MODERATE | asyncssh has an incomplete fix for CVE-2026-45309 — AuthorizedKeysFile %u still escapes the intended directory via a leading \~ (and weakly via \$\{ENV\}) username substitution | introduced 0, fixed 2.23.1 | 2.23.1 | 2026-08-26 |
| [GHSA-g794-3fmp-753h](https://github.com/advisories/GHSA-g794-3fmp-753h) (CVE-2026-45309) | MODERATE | AsyncSSH \`AuthorizedKeysFile %u\` path traversal allows attacker-selected authorized keys to authenticate a traversal username | introduced 0, fixed 2.23.0 | 2.23.0 | 2026-05-27 |
| [GHSA-hfmc-7525-mj55](https://github.com/advisories/GHSA-hfmc-7525-mj55) | MODERATE | AsyncSSH vulnerable to Prefix Truncation Attack (a.k.a. Terrapin Attack) against ChaCha20-Poly1305 and Encrypt-then-MAC | introduced 0, fixed 2.14.2 | 2.14.2 | 2023-12-18 |
| [GHSA-c35q-ffpf-5qpm](https://github.com/advisories/GHSA-c35q-ffpf-5qpm) (CVE-2023-46446) | HIGH | AsyncSSH Rogue Session Attack | introduced 0, fixed 2.14.1 | 2.14.1 | 2023-11-09 |
| [GHSA-cfc2-wr2v-gxm5](https://github.com/advisories/GHSA-cfc2-wr2v-gxm5) (CVE-2023-46445) | MODERATE | AsyncSSH Rogue Extension Negotiation | introduced 0, fixed 2.14.1 | 2.14.1 | 2023-11-09 |
