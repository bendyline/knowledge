---
id: "ghsa-cxp5-3px4-pw24"
title: "GHSA-cxp5-3px4-pw24: jackson-databind quadratic forward-reference completion"
aliases:
  - "GHSA-cxp5-3px4-pw24"
  - "CVE-2026-91777"
order: 79739069
ghsa:
  id: "GHSA-cxp5-3px4-pw24"
  severity: "HIGH"
  published: "2026-09-30T15:37:24Z"
  modified: "2026-09-30T15:37:24Z"
  ecosystems:
    - "Maven"
  packages:
    - "com.fasterxml.jackson.core:jackson-databind"
    - "tools.jackson.core:jackson-databind"
  cwes:
    - "CWE-400"
---

# GHSA-cxp5-3px4-pw24: jackson-databind quadratic forward-reference completion

| Field | Value |
| --- | --- |
| Advisory | GHSA-cxp5-3px4-pw24 |
| Aliases | CVE-2026-91777 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html) |
| Published | 2026-09-30T15:37:24Z |
| Modified | 2026-09-30T15:37:24Z |
| Reviewed by GitHub | 2026-09-30T15:37:24Z |
| Published by NVD | 2026-09-23T03:17:04Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `com.fasterxml.jackson.core:jackson-databind` | introduced 2.19.0, fixed 2.21.7 | \<= 2.21.6 |
| Maven | `tools.jackson.core:jackson-databind` | introduced 3.0.0, fixed 3.1.7 | \<= 3.1.6 |
| Maven | `tools.jackson.core:jackson-databind` | introduced 3.2.0, fixed 3.2.3 | \<= 3.2.2 |
| Maven | `com.fasterxml.jackson.core:jackson-databind` | introduced 2.5.0, fixed 2.18.11 | \<= 2.18.10 |
| Maven | `com.fasterxml.jackson.core:jackson-databind` | introduced 2.22.0, fixed 2.22.3 | \<= 2.22.2 |

## Details

##### Summary

When an `@JsonIdentityInfo` collection or map first creates N unresolved
object-ID references and later resolves the same IDs in reverse order,
jackson-databind scans the remaining pending-reference accumulator for each
resolution. A shallow JSON document whose size grows linearly can therefore
cause quadratic CPU work during deserialization.

##### Details

The affected path is forward-reference completion in
`CollectionDeserializer.CollectionReferringAccumulator.resolveForwardReference()`
and the corresponding map implementation. The implementation performs a
linear search of the pending accumulator for every resolved object ID.

The behavior is runtime-confirmed in jackson-databind 2.5.0, 2.22.1, and
3.2.1. Current 2.22 and 3.2 source branches retained the same design when
rechecked. A 2.4.0 control fails closed before successful reverse-order
completion, so 2.5.0 is the conservative runtime-confirmed affected floor.
The patched versions are: 2.18.11, 2.21.7, 2.22.3, 3.1.7 and 3.2.3.

The vulnerable application must deserialize attacker-influenced JSON into an
identity-enabled collection or map. The issue does not require deep nesting or
syntactically unusual JSON.

Suggested correction: replace repeated linear lookup/removal with a keyed
pending-reference structure or another design that provides linear or
amortized-linear completion. A regression should preserve input order,
duplicate-ID behavior, and unresolved-ID errors while bounding reverse-order
resolution work.

##### PoC

The proof constructs a shallow collection containing N unresolved
`@JsonIdentityInfo` references followed by definitions of those same IDs in
reverse order. Its ID class counts `equals()` calls, giving a deterministic
work measure rather than a timing-dependent result.

With N=2,000, affected versions perform exactly 2,003,000 ID comparisons. An
equally sized control in which every reference is already resolved performs
zero comparisons in the pending-reference lookup path. The run is bounded to
a 512 MiB JVM. The result demonstrates quadratic growth: approximately
`N * (N + 1) / 2` comparisons, plus fixed setup comparisons.

##### Impact

An unauthenticated source that can submit JSON to an application using the
affected identity-enabled collection or map shape can consume quadratic CPU
and exhaust a request-time or worker-capacity budget, causing denial of
service. The application model/configuration prerequisite is material. No
confidentiality, integrity, code-execution, or parser-depth impact is claimed.

Requested credit: Daniel Birtwhistle

## References

- WEB: <https://github.com/FasterXML/jackson-databind/security/advisories/GHSA-cxp5-3px4-pw24>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-91777>
- WEB: <https://github.com/FasterXML/jackson-databind/issues/6204>
- WEB: <https://github.com/FasterXML/jackson-databind/pull/6204>
- WEB: <https://github.com/FasterXML/jackson-databind/commit/37ad9b81712cbb9fb62c2d2c1813593252a24b67>
- PACKAGE: <https://github.com/FasterXML/jackson-databind>
- WEB: <https://github.com/FasterXML/jackson-databind/releases/tag/jackson-databind-2.18.11>
- WEB: <https://github.com/FasterXML/jackson-databind/releases/tag/jackson-databind-2.21.7>
- WEB: <https://github.com/FasterXML/jackson-databind/releases/tag/jackson-databind-2.22.3>
- WEB: <https://github.com/FasterXML/jackson-databind/releases/tag/jackson-databind-3.1.7>
- WEB: <https://github.com/FasterXML/jackson-databind/releases/tag/jackson-databind-3.2.3>
