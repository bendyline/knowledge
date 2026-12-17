---
id: "ghsa-package-rubygems-sqlite3"
title: "sqlite3"
aliases:
  - "RubyGems/sqlite3"
  - "sqlite3 (RubyGems)"
  - "pkg:gem/sqlite3"
ghsaPackage:
  ecosystem: "RubyGems"
  name: "sqlite3"
  advisories: 5
  moderate: 2
  low: 3
  latest: "2026-11-13"
---

# sqlite3

Security advisories reviewed by GitHub for the RubyGems package sqlite3: 5 advisories (2 moderate, 3 low), most recently published 2026-11-13. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=RubyGems&q=sqlite3>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-4fqr-96q8-xrfx](https://github.com/advisories/GHSA-4fqr-96q8-xrfx) (CVE-2026-128084) | MODERATE | sqlite3-ruby: Possible SQL query truncation when a string is 4 GiB or larger | introduced 0, fixed 2.10.2 | 2.10.2 | 2026-11-13 |
| [GHSA-mwm8-39rw-8826](https://github.com/advisories/GHSA-mwm8-39rw-8826) | MODERATE | sqlite3-ruby: Use-After-Free in SQLite Aggregate Arguments in Heap-Allocated Argument Array | introduced 1.4.0, fixed 2.9.6 | 2.9.6 | 2026-10-02 |
| [GHSA-j7fr-3v8c-3qc3](https://github.com/advisories/GHSA-j7fr-3v8c-3qc3) (CVE-2026-54620) | LOW | sqlite3-ruby has Use-After-Free in SQLite Aggregate Function Callbacks | introduced 2.1.0, fixed 2.9.5 | 2.9.5 | 2026-07-28 |
| [GHSA-28hh-pr2h-2w89](https://github.com/advisories/GHSA-28hh-pr2h-2w89) (CVE-2026-54619) | LOW | sqlite3-ruby has Use-After-Free When Redefining SQLite Functions with Different Arity | introduced 0, fixed 2.9.5 | 2.9.5 | 2026-07-28 |
| [GHSA-mgvv-5mxp-xq67](https://github.com/advisories/GHSA-mgvv-5mxp-xq67) | LOW | SQLite3 addresses vulnerability in packaged version of libsqlite | introduced 1.5.0, fixed 1.5.1; versions 1.5.0 | 1.5.1 | 2022-10-03 |
