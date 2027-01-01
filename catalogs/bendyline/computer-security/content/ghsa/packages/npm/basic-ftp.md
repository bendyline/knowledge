---
id: "ghsa-package-npm-basic-ftp"
title: "basic-ftp"
aliases:
  - "npm/basic-ftp"
  - "basic-ftp (npm)"
  - "pkg:npm/basic-ftp"
ghsaPackage:
  ecosystem: "npm"
  name: "basic-ftp"
  advisories: 8
  moderate: 2
  high: 5
  critical: 1
  latest: "2026-11-12"
---

# basic-ftp

Security advisories reviewed by GitHub for the npm package basic-ftp: 8 advisories (1 critical, 5 high, 2 moderate), most recently published 2026-11-12. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=basic-ftp>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-r4jh-29pc-gfqr](https://github.com/advisories/GHSA-r4jh-29pc-gfqr) (CVE-2026-126346) | MODERATE | basic-ftp: Uncaught exception crashes the Node.js process when a password (or resumed-download path) contains CR/LF | introduced 0, fixed 6.2.3 | 6.2.3 | 2026-11-12 |
| [GHSA-5pm8-86m8-9m6r](https://github.com/advisories/GHSA-5pm8-86m8-9m6r) (CVE-2026-126345) | MODERATE | basic-ftp: Uncaught TypeError in MLSD directory-listing parser via \_\_proto\_\_ fact name causes DoS in Client.list() | introduced 0, fixed 6.2.4 | 6.2.4 | 2026-11-12 |
| [GHSA-c475-qrg2-pj4r](https://github.com/advisories/GHSA-c475-qrg2-pj4r) (CVE-2026-102990) | HIGH | basic-ftp: Quadratic-time CPU denial of service in Client.list() Unix directory-listing parser (RE_LINE backtracking) | introduced 0, fixed 6.2.1 | 6.2.1 | 2026-10-01 |
| [GHSA-rpmf-866q-6p89](https://github.com/advisories/GHSA-rpmf-866q-6p89) (CVE-2026-44240) | HIGH | basic-ftp allows a malicious FTP server to cause client-side denial of service via unbounded multiline control response buffering | introduced 0, fixed 5.3.1 | 5.3.1 | 2026-05-06 |
| [GHSA-rp42-5vxx-qpwr](https://github.com/advisories/GHSA-rp42-5vxx-qpwr) (CVE-2026-41324) | HIGH | basic-ftp vulnerable to denial of service via unbounded memory consumption in Client.list() | introduced 0, fixed 5.3.0 | 5.3.0 | 2026-04-16 |
| [GHSA-6v7q-wjvx-w8wg](https://github.com/advisories/GHSA-6v7q-wjvx-w8wg) | HIGH | basic-ftp: Incomplete CRLF Injection Protection Allows Arbitrary FTP Command Execution via Credentials and MKD Commands | introduced 0, fixed 5.2.2 | 5.2.2 | 2026-04-10 |
| [GHSA-chqc-8p9q-pq6q](https://github.com/advisories/GHSA-chqc-8p9q-pq6q) (CVE-2026-39983) | HIGH | basic-ftp has FTP Command Injection via CRLF | introduced 5.2.0, fixed 5.2.1; versions 5.2.0 | 5.2.1 | 2026-04-08 |
| [GHSA-5rq4-664w-9x2c](https://github.com/advisories/GHSA-5rq4-664w-9x2c) (CVE-2026-27699) | CRITICAL | Basic FTP has Path Traversal Vulnerability in its downloadToDir() method | introduced 0, fixed 5.2.0 | 5.2.0 | 2026-02-25 |
