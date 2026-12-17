---
id: "ghsa-package-go-github.com-dgraph-io-dgraph-v25"
title: "github.com/dgraph-io/dgraph/v25"
aliases:
  - "Go/github.com/dgraph-io/dgraph/v25"
  - "github.com/dgraph-io/dgraph/v25 (Go)"
  - "pkg:golang/github.com/dgraph-io/dgraph/v25"
  - "dgraph"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/dgraph-io/dgraph/v25"
  advisories: 8
  critical: 7
  high: 1
  latest: "2026-10-15"
---

# github.com/dgraph-io/dgraph/v25

Security advisories reviewed by GitHub for the Go package github.com/dgraph-io/dgraph/v25: 8 advisories (7 critical, 1 high), most recently published 2026-10-15. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fdgraph-io%2Fdgraph%2Fv25>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-qj98-gp63-54xj](../../2026/10/GHSA-qj98-gp63-54xj.md) (CVE-2026-102748) | CRITICAL | Dgraph: Zero Unauthenticated HTTP Admin removeNode Denial of Service | introduced 0, fixed 25.4.0 | 25.4.0 | 2026-10-15 |
| [GHSA-rrwh-6jrq-wp5v](https://github.com/advisories/GHSA-rrwh-6jrq-wp5v) (CVE-2026-54061) | CRITICAL | Dgraph Alpha group stores can be replaced via unauthenticated external snapshot import | introduced 0, fixed 25.3.5 | 25.3.5 | 2026-08-20 |
| [GHSA-q2m9-6jp9-c6mc](https://github.com/advisories/GHSA-q2m9-6jp9-c6mc) (CVE-2026-44840) | HIGH | Dgraph Vulnerable to DQL Injection via checkUserPassword GraphQL Query | introduced 0, fixed 25.3.4 | 25.3.4 | 2026-06-29 |
| [GHSA-vvf7-6rmr-m29q](https://github.com/advisories/GHSA-vvf7-6rmr-m29q) (CVE-2026-41492) | CRITICAL | Dgraph: Unauthenticated Admin Token Disclosure Leading to Authentication Bypass via /debug/vars | introduced 0, fixed 25.3.3 | 25.3.3 | 2026-04-24 |
| [GHSA-x92x-px7w-4gx4](https://github.com/advisories/GHSA-x92x-px7w-4gx4) (CVE-2026-41328) | CRITICAL | Dgraph: Pre-Auth Full Database Exfiltration via DQL Injection in NQuad Lang Field | introduced 0, fixed 25.3.3 | 25.3.3 | 2026-04-24 |
| [GHSA-mrxx-39g5-ph77](https://github.com/advisories/GHSA-mrxx-39g5-ph77) (CVE-2026-41327) | CRITICAL | Dgraph: Pre-Auth Full Database Exfiltration via DQL Injection in Upsert Condition Field | introduced 0, fixed 25.3.3 | 25.3.3 | 2026-04-24 |
| [GHSA-95mq-xwj4-r47p](https://github.com/advisories/GHSA-95mq-xwj4-r47p) (CVE-2026-40173) | CRITICAL | Dgraph: Unauthenticated /debug/pprof/cmdline discloses admin auth token, enabling unauthorized access to protected Alpha admin endpoints | introduced 0, fixed 25.3.2 | 25.3.2 | 2026-04-16 |
| [GHSA-p5rh-vmhp-gvcw](https://github.com/advisories/GHSA-p5rh-vmhp-gvcw) (CVE-2026-34976) | CRITICAL | Dgraph: Pre-Auth Database Overwrite + SSRF + File Read via restoreTenant Missing Authorization | introduced 0, fixed 25.3.1 | 25.3.1 | 2026-04-02 |
