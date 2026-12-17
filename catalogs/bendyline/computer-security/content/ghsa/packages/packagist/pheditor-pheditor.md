---
id: "ghsa-package-packagist-pheditor-pheditor"
title: "pheditor/pheditor"
aliases:
  - "Packagist/pheditor/pheditor"
  - "pheditor/pheditor (Packagist)"
  - "pkg:composer/pheditor/pheditor"
  - "pheditor"
ghsaPackage:
  ecosystem: "Packagist"
  name: "pheditor/pheditor"
  advisories: 6
  critical: 3
  high: 3
  latest: "2026-07-24"
---

# pheditor/pheditor

Security advisories reviewed by GitHub for the Packagist package pheditor/pheditor: 6 advisories (3 critical, 3 high), most recently published 2026-07-24. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Packagist&q=pheditor%2Fpheditor>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-f25v-x6vr-962g](https://github.com/advisories/GHSA-f25v-x6vr-962g) | CRITICAL | Pheditor: Authentication Bypass in Forced Password-Change Flow via Unverified Current Password | introduced 0, fixed 2.0.8 | 2.0.8 | 2026-07-24 |
| [GHSA-g3hq-hphg-8fhh](https://github.com/advisories/GHSA-g3hq-hphg-8fhh) | HIGH | Pheditor: Terminal command-allowlist bypass via argument injection leads to RCE — surviving vector after the metacharacter-sanitization fixes | introduced 0, fixed 2.0.7 | 2.0.7 | 2026-07-24 |
| [GHSA-p4h7-p9rj-2pq2](https://github.com/advisories/GHSA-p4h7-p9rj-2pq2) (CVE-2026-55579) | CRITICAL | Pheditor: Hardcoded default password 'admin' with no forced change enables full application compromise | introduced 2.0.1, fixed 2.0.6 | 2.0.6 | 2026-07-16 |
| [GHSA-wg4w-wr5q-6vjc](https://github.com/advisories/GHSA-wg4w-wr5q-6vjc) (CVE-2026-55578) | HIGH | Pheditor: Incomplete command sanitization in terminal feature allows RCE via pipe operator, backtick substitution, and newline injection | introduced 2.0.1, fixed 2.0.6 | 2.0.6 | 2026-07-16 |
| [GHSA-9643-6xjp-vx57](https://github.com/advisories/GHSA-9643-6xjp-vx57) (CVE-2026-54540) | HIGH | Pheditor has an authenticated terminal command whitelist bypass | introduced 0, fixed 2.0.5 | 2.0.5 | 2026-07-16 |
| [GHSA-jvc5-6g7q-c843](https://github.com/advisories/GHSA-jvc5-6g7q-c843) (CVE-2026-48030) | CRITICAL | Pheditor: OS Command Injection in terminal handler via unsanitized 'dir' parameter | introduced 2.0.1, fixed 2.0.4 | 2.0.4 | 2026-06-09 |
