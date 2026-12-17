---
id: "ghsa-x586-xvc8-g7q6"
title: "GHSA-x586-xvc8-g7q6: Qwik: Crashing any Qwik Server via Resource thenable"
aliases:
  - "GHSA-x586-xvc8-g7q6"
  - "CVE-2026-84994"
order: 79738984
ghsa:
  id: "GHSA-x586-xvc8-g7q6"
  severity: "HIGH"
  published: "2026-10-15T20:22:00Z"
  modified: "2026-10-15T20:22:00Z"
  ecosystems:
    - "npm"
  packages:
    - "@builder.io/qwik"
    - "@qwik.dev/core"
  cwes:
    - "CWE-248"
---

# GHSA-x586-xvc8-g7q6: Qwik: Crashing any Qwik Server via Resource thenable

| Field | Value |
| --- | --- |
| Advisory | GHSA-x586-xvc8-g7q6 |
| Aliases | CVE-2026-84994 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-248](https://cwe.mitre.org/data/definitions/248.html) |
| Published | 2026-10-15T20:22:00Z |
| Modified | 2026-10-15T20:22:00Z |
| Reviewed by GitHub | 2026-10-15T20:22:00Z |
| Published by NVD | 2026-10-13T19:20:52Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @builder.io/qwik | introduced 0, fixed 1.20.0 |  |
| npm | @qwik.dev/core | introduced 0, fixed 2.0.0-beta37 |  |

## Details

##### Summary

A Qwik server in the default configuration can be crashed with one unauthenticated HTTP request. During qwik-json body parsing, `ResourceSerializer.$fill$` does `Promise.resolve(resource._resolved)`. If `_resolved` is a plain object whose `.then` is a QRL for an unregistered symbol, the async QRL rejects, the rejection is orphaned, and Node terminates the process via its default unhandled-rejection policy.

##### Impact

One unauthenticated request crashes the server. Looping keeps every replica dead as long as the attacker sends requests.

## References

- WEB: <https://github.com/QwikDev/qwik/security/advisories/GHSA-x586-xvc8-g7q6>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-84994>
- WEB: <https://github.com/QwikDev/qwik/pull/8655>
- WEB: <https://github.com/QwikDev/qwik/commit/c1e7444402f9592b5cf9096e10bf303ab4640511>
- PACKAGE: <https://github.com/QwikDev/qwik>
- WEB: <https://github.com/QwikDev/qwik/releases/tag/@builder.io/qwik@1.20.0>
