---
id: "ghsa-package-go-github.com-authzed-spicedb"
title: "github.com/authzed/spicedb"
aliases:
  - "Go/github.com/authzed/spicedb"
  - "github.com/authzed/spicedb (Go)"
  - "pkg:golang/github.com/authzed/spicedb"
  - "spicedb"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/authzed/spicedb"
  advisories: 16
  low: 9
  moderate: 4
  high: 3
  latest: "2026-06-19"
---

# github.com/authzed/spicedb

Security advisories reviewed by GitHub for the Go package github.com/authzed/spicedb: 16 advisories (3 high, 4 moderate, 9 low), most recently published 2026-06-19. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fauthzed%2Fspicedb>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-4vrg-r928-h5vv](https://github.com/advisories/GHSA-4vrg-r928-h5vv) (CVE-2026-55866) | LOW | SpiceDB: Checks involving relations with caveats can result in unconditional permission when conditional permission is expected | introduced 1.34.0, fixed 1.54.0 | 1.54.0 | 2026-06-19 |
| [GHSA-mqcf-gqvg-rmhm](https://github.com/advisories/GHSA-mqcf-gqvg-rmhm) (CVE-2026-46668) | LOW | SpiceDB: Caveat structures with nested lists can result in improper cache reuse | introduced 1.15.0, fixed 1.52.0 | 1.52.0 | 2026-05-21 |
| [GHSA-jf4f-rr2c-9m58](https://github.com/advisories/GHSA-jf4f-rr2c-9m58) (CVE-2026-40091) | MODERATE | SpiceDB's SPICEDB_DATASTORE_CONN_URI is leaked on startup logs | introduced 1.49.0, fixed 1.51.1 | 1.51.1 | 2026-04-14 |
| [GHSA-vhvq-fv9f-wh4q](https://github.com/advisories/GHSA-vhvq-fv9f-wh4q) | LOW | LookupResources Cursor section tampering can crash SpiceDB process via tuple.MustParse panic | introduced 1.29.3, fixed 1.49.1 | 1.49.1 | 2026-02-06 |
| [GHSA-9m7r-g8hg-x3vr](https://github.com/advisories/GHSA-9m7r-g8hg-x3vr) (CVE-2025-65111) | LOW | SpiceDB: LookupResources with Multiple Entrypoints across Different Definitions Can Return Incomplete Results | introduced 0, fixed 1.47.1 | 1.47.1 | 2025-11-21 |
| [GHSA-pm3x-jrhh-qcr7](https://github.com/advisories/GHSA-pm3x-jrhh-qcr7) (CVE-2025-64529) | LOW | SpiceDB WriteRelationships fails silently if payload is too big | introduced 0, fixed 1.45.2 | 1.45.2 | 2025-11-13 |
| [GHSA-cwwm-hr97-qfxm](https://github.com/advisories/GHSA-cwwm-hr97-qfxm) (CVE-2025-49011) | LOW | SpiceDB checks involving relations with caveats can result in no permission when permission is expected | introduced 0, fixed 1.44.2 | 1.44.2 | 2025-06-06 |
| [GHSA-3c32-4hq9-6wgj](https://github.com/advisories/GHSA-3c32-4hq9-6wgj) (CVE-2024-48909) | LOW | SpiceDB calls to LookupResources using LookupResources2 with caveats may return context is missing when it is not | introduced 1.35.0, fixed 1.37.1 | 1.37.1 | 2024-10-14 |
| [GHSA-jhg6-6qrx-38mr](https://github.com/advisories/GHSA-jhg6-6qrx-38mr) (CVE-2024-46989) | MODERATE | SpiceDB having multiple caveats on resources of the same type may improperly result in no permission | introduced 0, fixed 1.35.3 | 1.35.3 | 2024-09-18 |
| [GHSA-grjv-gjgr-66g2](https://github.com/advisories/GHSA-grjv-gjgr-66g2) (CVE-2024-38361) | MODERATE | SpiceDB exclusions can result in no permission returned when permission expected | introduced 0, fixed 1.33.1 | 1.33.1 | 2024-06-20 |
| [GHSA-j85q-46hg-36p2](https://github.com/advisories/GHSA-j85q-46hg-36p2) (CVE-2024-32001) | LOW | SpiceDB: LookupSubjects may return partial results if a specific kind of relation is used | introduced 0, fixed 1.30.1 | 1.30.1 | 2024-04-10 |
| [GHSA-h3m7-rqc4-7h9p](https://github.com/advisories/GHSA-h3m7-rqc4-7h9p) (CVE-2024-27101) | HIGH | Integer overflow in chunking helper causes dispatching to miss elements or panic | introduced 0, fixed 1.29.2 | 1.29.2 | 2024-03-01 |
| [GHSA-jg7w-cxjv-98c2](https://github.com/advisories/GHSA-jg7w-cxjv-98c2) (CVE-2023-46255) | MODERATE | SpiceDB leaks information in log files when URI cannot be parsed | introduced 0, fixed 1.27.0-rc1 | 1.27.0-rc1 | 2023-10-31 |
| [GHSA-m54h-5x5f-5m6r](https://github.com/advisories/GHSA-m54h-5x5f-5m6r) (CVE-2023-35930) | LOW | SpiceDB's LookupResources may return partial results | introduced 1.22.0, fixed 1.22.2; versions 1.22.0 | 1.22.2 | 2023-06-28 |
| [GHSA-cjr9-mr35-7xh6](https://github.com/advisories/GHSA-cjr9-mr35-7xh6) (CVE-2023-29193) | HIGH | SpiceDB binding metrics port to untrusted networks and can leak command-line flags | introduced 0, fixed 1.19.1 | 1.19.1 | 2023-04-13 |
| [GHSA-7p8f-8hjm-wm92](https://github.com/advisories/GHSA-7p8f-8hjm-wm92) (CVE-2022-21646) | HIGH | Lookup operations do not take into account wildcards in SpiceDB | introduced 1.3.0, fixed 1.4.0; versions 1.3.0 | 1.4.0 | 2022-01-13 |
