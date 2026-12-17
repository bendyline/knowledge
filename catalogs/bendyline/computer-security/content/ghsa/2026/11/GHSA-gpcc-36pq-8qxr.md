---
id: "ghsa-gpcc-36pq-8qxr"
title: "GHSA-gpcc-36pq-8qxr: Tapir: Construction/decode RCE via property name -> raw case-class field (tapir-openapi-codegen)"
aliases:
  - "GHSA-gpcc-36pq-8qxr"
  - "CVE-2026-76090"
order: 79738880
ghsa:
  id: "GHSA-gpcc-36pq-8qxr"
  severity: "HIGH"
  published: "2026-11-19T20:39:27Z"
  modified: "2026-11-19T20:39:27Z"
  ecosystems:
    - "Maven"
  packages:
    - "com.softwaremill.sttp.tapir:tapir-openapi-codegen-core"
  cwes:
    - "CWE-116"
    - "CWE-94"
    - "CWE-95"
---

# GHSA-gpcc-36pq-8qxr: Tapir: Construction/decode RCE via property name -\> raw case-class field (tapir-openapi-codegen)

| Field | Value |
| --- | --- |
| Advisory | GHSA-gpcc-36pq-8qxr |
| Aliases | CVE-2026-76090 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:L/AC:L/AT:N/PR:N/UI:A/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-116](https://cwe.mitre.org/data/definitions/116.html), [CWE-94](https://cwe.mitre.org/data/definitions/94.html), [CWE-95](https://cwe.mitre.org/data/definitions/95.html) |
| Published | 2026-11-19T20:39:27Z |
| Modified | 2026-11-19T20:39:27Z |
| Reviewed by GitHub | 2026-11-19T20:39:27Z |
| Published by NVD | 2026-11-18T20:19:12Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `com.softwaremill.sttp.tapir:tapir-openapi-codegen-core` | introduced 0, fixed 1.13.27 |  |

## Details

The OpenAPI code generator (tapir-openapi-codegen-core) builds Scala source by string templating and emitted several names/values from the (untrusted) OpenAPI document without escaping or validation, allowing injection of arbitrary Scala that runs at generated-code compile time and/or endpoint-assembly time (build/codegen-time RCE from an attacker-controlled spec).

This advisory covers the full class of sinks, all sharing one root cause and one fix (PR #5395, commit e015939b7): object property names (-> case-class fields), query/header/path parameter names (-> endpoint input DSL), and operation tags (-> .tags(List(...))). The fix routes identifier-position names through validation/quoting and string-literal values through JavaEscape.escapeString.

Consolidates the separately-reported query-param (GHSA-h3vr-jggp-jw5v), header-param (GHSA-3pjr-m3pf-r66v) and tag (GHSA-jc99-w66r-pcx5) sinks, which are the same issue.

## References

- WEB: <https://github.com/softwaremill/tapir/security/advisories/GHSA-gpcc-36pq-8qxr>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-76090>
- WEB: <https://github.com/softwaremill/tapir/pull/5395>
- WEB: <https://github.com/softwaremill/tapir/commit/e015939b78df2de0fa3d3b8ed02961425e02145e>
- PACKAGE: <https://github.com/softwaremill/tapir>
- WEB: <https://github.com/softwaremill/tapir/releases/tag/v1.13.27>
