---
id: "ghsa-84vh-m24q-wjjx"
title: "GHSA-84vh-m24q-wjjx: Pocketbase: Unhandled panic in worker goroutines"
aliases:
  - "GHSA-84vh-m24q-wjjx"
  - "CVE-2026-82410"
order: 79739082
ghsa:
  id: "GHSA-84vh-m24q-wjjx"
  severity: "HIGH"
  published: "2026-09-17T14:58:42Z"
  modified: "2026-09-17T14:58:42Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/pocketbase/pocketbase"
  cwes:
    - "CWE-248"
---

# GHSA-84vh-m24q-wjjx: Pocketbase: Unhandled panic in worker goroutines

| Field | Value |
| --- | --- |
| Advisory | GHSA-84vh-m24q-wjjx |
| Aliases | CVE-2026-82410 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-248](https://cwe.mitre.org/data/definitions/248.html) |
| Published | 2026-09-17T14:58:42Z |
| Modified | 2026-09-17T14:58:42Z |
| Reviewed by GitHub | 2026-09-17T14:58:42Z |
| Published by NVD | 2026-09-16T15:17:54Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/pocketbase/pocketbase | introduced 0, fixed 0.22.48 |  |
| Go | github.com/pocketbase/pocketbase | introduced 0.23.0, fixed 0.39.7 |  |

## Details

PocketBase already has builtin panic-recover middleware for the regular requests handling but it doesn't cover panics in internal child/worker goroutines which in some situations could cause termination of the server process.

To prevent this from hapenning all existing internal worker functions were wrapped with the new helper `routine.SafeWrap(f)` _(auto recovers and returns any eventual panic as regular error)_.

The vulnerability was reported by @gigioneggiando and it is strongly recommended to upgrade to PocketBase **[v0.39.7](https://github.com/pocketbase/pocketbase/releases/tag/v0.39.7)** _(the fix was also backported in [v0.22.48](https://github.com/pocketbase/pocketbase/releases/tag/v0.22.48) in case you are using older PocketBase < v0.23.0)_.

## References

- WEB: <https://github.com/pocketbase/pocketbase/security/advisories/GHSA-84vh-m24q-wjjx>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-82410>
- WEB: <https://github.com/pocketbase/pocketbase/commit/30b4184305904fae0d1b78216c4e3cc34700b220>
- WEB: <https://github.com/pocketbase/pocketbase/commit/f1618ee59b6d1c0308bb474c827a2b1f24b12a95>
- PACKAGE: <https://github.com/pocketbase/pocketbase>
- WEB: <https://github.com/pocketbase/pocketbase/discussions/7762>
- WEB: <https://github.com/pocketbase/pocketbase/releases/tag/v0.22.48>
- WEB: <https://github.com/pocketbase/pocketbase/releases/tag/v0.39.7>
