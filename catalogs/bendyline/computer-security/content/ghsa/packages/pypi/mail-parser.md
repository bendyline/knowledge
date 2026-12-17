---
id: "ghsa-package-pypi-mail-parser"
title: "mail-parser"
aliases:
  - "PyPI/mail-parser"
  - "mail-parser (PyPI)"
  - "pkg:pypi/mail-parser"
ghsaPackage:
  ecosystem: "PyPI"
  name: "mail-parser"
  advisories: 6
  moderate: 4
  high: 2
  latest: "2026-11-16"
---

# mail-parser

Security advisories reviewed by GitHub for the PyPI package mail-parser: 6 advisories (2 high, 4 moderate), most recently published 2026-11-16. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=mail-parser>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-8cgq-x343-p74c](https://github.com/advisories/GHSA-8cgq-x343-p74c) (CVE-2026-129301) | MODERATE | mail-parser: One hostile attachment aborts \`write_attachments()\` and silently drops the rest of the batch | introduced 4.6.0, fixed 4.6.3 | 4.6.3 | 2026-11-16 |
| [GHSA-xhrq-2mqv-q8wx](https://github.com/advisories/GHSA-xhrq-2mqv-q8wx) (CVE-2026-129300) | MODERATE | mail-parser: Uncaught \`OverflowError\` / \`OSError\` on an out-of-range \`Received\` date | introduced 3.7.0, fixed 4.6.3 | 4.6.3 | 2026-11-16 |
| [GHSA-24mq-4vc6-2prf](https://github.com/advisories/GHSA-24mq-4vc6-2prf) (CVE-2026-129299) | MODERATE | mail-parser: Uncaught exceptions and silent header loss in mail-parser on attacker-controlled input | introduced 0, fixed 4.6.2 | 4.6.2 | 2026-11-16 |
| [GHSA-72px-j8gh-p79x](../../2026/11/GHSA-72px-j8gh-p79x.md) (CVE-2026-129297) | HIGH | mail-parser: Sender IP address spoofing in get_server_ipaddress() | introduced 0, fixed 4.6.2 | 4.6.2 | 2026-11-16 |
| [GHSA-r7w7-vpq8-c5vv](../../2026/11/GHSA-r7w7-vpq8-c5vv.md) (CVE-2026-129295) | HIGH | mail-parser is vulnerable to polynomial ReDoS in email header parsing | introduced 4.2.0, fixed 4.6.1 | 4.6.1 | 2026-11-16 |
| [GHSA-fr3h-cpq2-9496](https://github.com/advisories/GHSA-fr3h-cpq2-9496) (CVE-2026-129296) | MODERATE | mail-parser: Path Traversal vulnerability in attachment extraction | introduced 3.8.0, fixed 4.6.0 | 4.6.0 | 2026-11-16 |
