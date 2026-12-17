---
id: "ghsa-package-go-github.com-tomwright-dasel-v3"
title: "github.com/tomwright/dasel/v3"
aliases:
  - "Go/github.com/tomwright/dasel/v3"
  - "github.com/tomwright/dasel/v3 (Go)"
  - "pkg:golang/github.com/tomwright/dasel/v3"
  - "dasel"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/tomwright/dasel/v3"
  advisories: 5
  moderate: 3
  high: 2
  latest: "2026-09-22"
---

# github.com/tomwright/dasel/v3

Security advisories reviewed by GitHub for the Go package github.com/tomwright/dasel/v3: 5 advisories (2 high, 3 moderate), most recently published 2026-09-22. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Ftomwright%2Fdasel%2Fv3>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-65gg-g7rw-6cpc](https://github.com/advisories/GHSA-65gg-g7rw-6cpc) (CVE-2026-62866) | MODERATE | Dasel: Selector lexer panics on trailing whitespace in \`parseCurRune\` | introduced 3.0.0, fixed 3.11.2 | 3.11.2 | 2026-09-22 |
| [GHSA-cqxr-jxr2-85pq](https://github.com/advisories/GHSA-cqxr-jxr2-85pq) (CVE-2026-59168) | MODERATE | Dasel: Unbounded recursion in JSON and XML readers causes unrecoverable stack-overflow DoS | introduced 3.0.0, fixed 3.11.1 | 3.11.1 | 2026-09-22 |
| [GHSA-m6xr-fvfg-5g64](https://github.com/advisories/GHSA-m6xr-fvfg-5g64) (CVE-2026-46378) | HIGH | Dasel: Denial of service in dasel selector lexer due to infinite loop on unterminated regex literal | introduced 3.0.0, fixed 3.10.1 | 3.10.1 | 2026-05-19 |
| [GHSA-m5j3-4634-c2vq](https://github.com/advisories/GHSA-m5j3-4634-c2vq) (CVE-2026-46377) | HIGH | Dasel: Index-out-of-range panic in dasel selector lexer on trailing backslash in quoted string | introduced 3.0.0, last_affected 3.10.0 |  | 2026-05-19 |
| [GHSA-4fcp-jxh7-23x8](https://github.com/advisories/GHSA-4fcp-jxh7-23x8) (CVE-2026-33320) | MODERATE | Dasel has unbounded YAML alias expansion in dasel leads to CPU/memory denial of service | introduced 3.0.0, fixed 3.3.2 | 3.3.2 | 2026-03-19 |
