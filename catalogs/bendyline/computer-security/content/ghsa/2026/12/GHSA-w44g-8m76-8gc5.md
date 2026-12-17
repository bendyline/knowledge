---
id: "ghsa-w44g-8m76-8gc5"
title: "GHSA-w44g-8m76-8gc5: Istio: AuthorizationPolicy method rules are bypassed over HTTP/2 by changing the method case"
aliases:
  - "GHSA-w44g-8m76-8gc5"
  - "CVE-2026-144419"
order: 79738795
ghsa:
  id: "GHSA-w44g-8m76-8gc5"
  severity: "HIGH"
  published: "2026-12-04T21:27:29Z"
  modified: "2026-12-04T22:20:19Z"
  ecosystems:
    - "Go"
  packages:
    - "istio.io/istio"
  cwes:
    - "CWE-178"
---

# GHSA-w44g-8m76-8gc5: Istio: AuthorizationPolicy method rules are bypassed over HTTP/2 by changing the method case

| Field | Value |
| --- | --- |
| Advisory | GHSA-w44g-8m76-8gc5 |
| Aliases | CVE-2026-144419 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-178](https://cwe.mitre.org/data/definitions/178.html) |
| Published | 2026-12-04T21:27:29Z |
| Modified | 2026-12-04T22:20:19Z |
| Reviewed by GitHub | 2026-12-04T21:27:29Z |
| Published by NVD | 2026-12-04T21:17:55Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | istio.io/istio | introduced 0.0.0-20251015190908-65bd03319f07, fixed 0.0.0-20261020195841-fd5cd63c869d |  |

## Details

##### Impact
An `AuthorizationPolicy` `DENY` rule with `methods` (or an `ALLOW` rule with `notMethods`) is compiled to a case-sensitive `:method` matcher. Over HTTP/2 a request whose method differs only in case (e.g. `post` instead of `POST`) does not match the rule and is forwarded to the workload, bypassing the authorization policy. HTTP/1.1 is not affected because the codec rejects non-uppercase methods before authorization.

##### Patches
Fixes are available in 1.29.9, 1.30.6 and 1.31.2.

##### Workarounds
Use `ALLOW` policies with an explicit `methods` allow-list instead of `DENY` / `notMethods` rules; a case-mismatched method does not match the allow-list and is denied.

## References

- WEB: <https://github.com/istio/istio/security/advisories/GHSA-w44g-8m76-8gc5>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-144419>
- WEB: <https://github.com/istio/istio/pull/62336>
- WEB: <https://github.com/istio/istio/pull/62300>
- WEB: <https://github.com/istio/istio/pull/62293>
- WEB: <https://github.com/istio/istio/pull/62291>
- WEB: <https://github.com/istio/istio/pull/62289>
- WEB: <https://github.com/istio/istio/commit/fd5cd63c869d8d122fd25e167b3aa5cf58c2b9cf>
- WEB: <https://github.com/istio/istio/commit/893180edd7b0649c8d5cd8454e1729a1d747bca4>
- WEB: <https://github.com/istio/istio/commit/7e19159f628455d8ed11f178254ceab711b98109>
- WEB: <https://github.com/istio/istio/commit/6b6c07c9448fa4827c106480719e429d16aeb64c>
- WEB: <https://github.com/istio/istio/commit/4a07b6966a6f6ef912d9ee2f51de443b97b8d8dd>
- WEB: <https://github.com/istio/istio/releases/tag/1.29.9>
- WEB: <https://github.com/istio/istio/releases/tag/1.30.6>
- WEB: <https://github.com/istio/istio/releases/tag/1.31.2>
- WEB: <https://github.com/istio/istio/releases/tag/1.32.0>
- WEB: <https://istio.io/latest/news/security/istio-security-2026-007>
- PACKAGE: <https://github.com/istio/istio>
