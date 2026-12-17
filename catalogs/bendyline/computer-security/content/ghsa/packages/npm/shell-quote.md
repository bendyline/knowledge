---
id: "ghsa-package-npm-shell-quote"
title: "shell-quote"
aliases:
  - "npm/shell-quote"
  - "shell-quote (npm)"
  - "pkg:npm/shell-quote"
ghsaPackage:
  ecosystem: "npm"
  name: "shell-quote"
  advisories: 5
  critical: 4
  high: 1
  latest: "2026-10-06"
---

# shell-quote

Security advisories reviewed by GitHub for the npm package shell-quote: 5 advisories (4 critical, 1 high), most recently published 2026-10-06. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=shell-quote>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-pqg4-j6r4-53mv](../../2026/10/GHSA-pqg4-j6r4-53mv.md) (CVE-2026-102422) | CRITICAL | shell-quote: \`quote()\` command injection via a line terminator in a token after a \`\{ comment \}\` token | introduced 1.8.4, fixed 1.11.0 | 1.11.0 | 2026-10-06 |
| [GHSA-395f-4hp3-45gv](https://github.com/advisories/GHSA-395f-4hp3-45gv) (CVE-2026-13311) | HIGH | shell-quote: Quadratic-complexity Denial of Service in \`parse()\` (CWE-407) | introduced 0, fixed 1.9.0 | 1.9.0 | 2026-07-20 |
| [GHSA-w7jw-789q-3m8p](https://github.com/advisories/GHSA-w7jw-789q-3m8p) (CVE-2026-9277) | CRITICAL | shell-quote quote() does not escape newlines in object .op values | introduced 1.1.0, fixed 1.8.4 | 1.8.4 | 2026-06-09 |
| [GHSA-g4rg-993r-mgx7](https://github.com/advisories/GHSA-g4rg-993r-mgx7) (CVE-2021-42740) | CRITICAL | Improper Neutralization of Special Elements used in a Command in Shell-quote | introduced 1.6.3, fixed 1.7.3 | 1.7.3 | 2022-05-24 |
| [GHSA-qg8p-v9q4-gh34](https://github.com/advisories/GHSA-qg8p-v9q4-gh34) (CVE-2016-10541) | CRITICAL | Potential Command Injection in shell-quote | introduced 0, fixed 1.6.1 | 1.6.1 | 2019-02-18 |
