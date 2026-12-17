---
id: "ghsa-package-go-github.com-dgraph-io-dgraph"
title: "github.com/dgraph-io/dgraph"
aliases:
  - "Go/github.com/dgraph-io/dgraph"
  - "github.com/dgraph-io/dgraph (Go)"
  - "pkg:golang/github.com/dgraph-io/dgraph"
  - "dgraph"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/dgraph-io/dgraph"
  advisories: 6
  critical: 5
  moderate: 1
  latest: "2026-04-24"
---

# github.com/dgraph-io/dgraph

Security advisories reviewed by GitHub for the Go package github.com/dgraph-io/dgraph: 6 advisories (5 critical, 1 moderate), most recently published 2026-04-24. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fdgraph-io%2Fdgraph>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-vvf7-6rmr-m29q](https://github.com/advisories/GHSA-vvf7-6rmr-m29q) (CVE-2026-41492) | CRITICAL | Dgraph: Unauthenticated Admin Token Disclosure Leading to Authentication Bypass via /debug/vars | introduced 0, last_affected 1.2.8 |  | 2026-04-24 |
| [GHSA-x92x-px7w-4gx4](https://github.com/advisories/GHSA-x92x-px7w-4gx4) (CVE-2026-41328) | CRITICAL | Dgraph: Pre-Auth Full Database Exfiltration via DQL Injection in NQuad Lang Field | introduced 0, last_affected 1.2.8 |  | 2026-04-24 |
| [GHSA-mrxx-39g5-ph77](https://github.com/advisories/GHSA-mrxx-39g5-ph77) (CVE-2026-41327) | CRITICAL | Dgraph: Pre-Auth Full Database Exfiltration via DQL Injection in Upsert Condition Field | introduced 0, last_affected 1.2.8 |  | 2026-04-24 |
| [GHSA-95mq-xwj4-r47p](https://github.com/advisories/GHSA-95mq-xwj4-r47p) (CVE-2026-40173) | CRITICAL | Dgraph: Unauthenticated /debug/pprof/cmdline discloses admin auth token, enabling unauthorized access to protected Alpha admin endpoints | introduced 0, last_affected 1.2.8 |  | 2026-04-16 |
| [GHSA-p5rh-vmhp-gvcw](https://github.com/advisories/GHSA-p5rh-vmhp-gvcw) (CVE-2026-34976) | CRITICAL | Dgraph: Pre-Auth Database Overwrite + SSRF + File Read via restoreTenant Missing Authorization | introduced 0, last_affected 1.2.8 |  | 2026-04-02 |
| [GHSA-92wq-q9pq-gw47](https://github.com/advisories/GHSA-92wq-q9pq-gw47) (CVE-2023-31135) | MODERATE | Dgraph Audit Log Encryption Vulnerability | introduced 0, fixed 23.0.0 | 23.0.0 | 2023-05-17 |
