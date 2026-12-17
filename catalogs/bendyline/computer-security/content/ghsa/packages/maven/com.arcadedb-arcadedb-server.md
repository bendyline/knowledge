---
id: "ghsa-package-maven-com.arcadedb-arcadedb-server"
title: "com.arcadedb:arcadedb-server"
aliases:
  - "Maven/com.arcadedb:arcadedb-server"
  - "com.arcadedb:arcadedb-server (Maven)"
  - "pkg:maven/com.arcadedb/arcadedb-server"
  - "arcadedb-server"
ghsaPackage:
  ecosystem: "Maven"
  name: "com.arcadedb:arcadedb-server"
  advisories: 3
  high: 2
  critical: 1
  latest: "2026-07-16"
---

# com.arcadedb\:arcadedb-server

Security advisories reviewed by GitHub for the Maven package com.arcadedb\:arcadedb-server: 3 advisories (1 critical, 2 high), most recently published 2026-07-16. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Maven&q=com.arcadedb%3Aarcadedb-server>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-x8mg-6r4p-87pf](https://github.com/advisories/GHSA-x8mg-6r4p-87pf) | HIGH | ArcadeDB has cross-database IDOR: /ts/\*, /batch/\*, Prometheus and Grafana handlers bypass authorization | introduced 0, fixed 26.7.2 | 26.7.2 | 2026-07-16 |
| [GHSA-48qw-824m-86pr](https://github.com/advisories/GHSA-48qw-824m-86pr) | HIGH | ArcadeDB: Privilege escalation via reader role in /api/v1/command JS scripting language — arbitrary host file read | introduced 0, fixed 26.7.1 | 26.7.1 | 2026-07-16 |
| [GHSA-fxc7-fm93-6q77](https://github.com/advisories/GHSA-fxc7-fm93-6q77) (CVE-2026-44221) | CRITICAL | ArcadeDB vulnerable to cross-database authorization bypass and unsecured newly-created databases | introduced 21.10.1, fixed 26.4.2 | 26.4.2 | 2026-05-05 |
