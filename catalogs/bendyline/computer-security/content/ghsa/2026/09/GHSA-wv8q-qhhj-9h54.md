---
id: "ghsa-wv8q-qhhj-9h54"
title: "GHSA-wv8q-qhhj-9h54: jackson-databind retains every unknown raw type ID"
aliases:
  - "GHSA-wv8q-qhhj-9h54"
  - "CVE-2026-91776"
order: 79739069
ghsa:
  id: "GHSA-wv8q-qhhj-9h54"
  severity: "HIGH"
  published: "2026-09-30T15:36:55Z"
  modified: "2026-09-30T15:36:55Z"
  ecosystems:
    - "Maven"
  packages:
    - "com.fasterxml.jackson.core:jackson-databind"
    - "tools.jackson.core:jackson-databind"
  cwes:
    - "CWE-400"
---

# GHSA-wv8q-qhhj-9h54: jackson-databind retains every unknown raw type ID

| Field | Value |
| --- | --- |
| Advisory | GHSA-wv8q-qhhj-9h54 |
| Aliases | CVE-2026-91776 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html) |
| Published | 2026-09-30T15:36:55Z |
| Modified | 2026-09-30T15:36:55Z |
| Reviewed by GitHub | 2026-09-30T15:36:55Z |
| Published by NVD | 2026-09-23T03:17:04Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `com.fasterxml.jackson.core:jackson-databind` | introduced 2.0.0, fixed 2.18.11 | \<= 2.18.10 |
| Maven | `com.fasterxml.jackson.core:jackson-databind` | introduced 2.19.0, fixed 2.21.7 | \<= 2.21.6 |
| Maven | `com.fasterxml.jackson.core:jackson-databind` | introduced 2.22.0, fixed 2.22.3 | \<= 2.22.2 |
| Maven | `tools.jackson.core:jackson-databind` | introduced 3.0.0, fixed 3.1.7 | \<= 3.1.6 |
| Maven | `tools.jackson.core:jackson-databind` | introduced 3.2.0, fixed 3.2.3 | \<= 3.2.2 |

## Details

##### Summary

With `@JsonTypeInfo(use = Id.NAME, defaultImpl = ...)`, every distinct unknown
raw type ID selects the same fallback deserializer but is retained as a
separate key in `TypeDeserializerBase._deserializers`. An attacker who can
repeatedly supply new unknown type IDs can grow this process-lifetime cache
without a configured bound.

##### Details

The affected path is `TypeDeserializerBase._findDeserializer()`. After an
unknown name-based type ID resolves to the configured fallback/default
implementation, jackson-databind caches the result under the attacker-provided
raw `typeId`. Although all such IDs select the same fallback deserializer, each
new string remains a distinct cache key.

The behavior is runtime-confirmed in jackson-databind 2.22.1 and 3.2.1.
Current 2.22 and 3.2 source branches retained the unbounded `_deserializers`
map and per-raw-ID cache write when rechecked. The earlier affected floor has
not been established, patched versions are: 2.18.11, 2.21.7, 2.22.3, 3.1.7 and 3.2.3.

The vulnerable application must enable name-based polymorphism with a
`defaultImpl` or equivalent fallback, accept attacker-influenced type IDs, and
reuse a long-lived mapper/type deserializer across requests.

Suggested correction: avoid caching each unknown raw ID when every such ID
resolves to the same fallback, use a fallback sentinel, or use an explicitly
bounded concurrency-safe cache. A regression should contrast many distinct
unknown IDs with repetitions of one unknown ID across requests.

##### PoC

Configure a polymorphic base type with
`@JsonTypeInfo(use = JsonTypeInfo.Id.NAME, defaultImpl = Fallback.class)` and
deserialize inputs containing unknown type names through the same mapper.
Inspect `TypeDeserializerBase._deserializers` after the run.

On affected 2.x and 3.x versions, 10,000 distinct unknown raw type IDs produce
10,000 retained cache entries even though every input selects the same
fallback deserializer. A matched control that repeats one unknown ID 10,000
times produces one retained entry. This isolates attacker-controlled key
cardinality from ordinary request count.

##### Impact

Where the stated polymorphic fallback configuration is exposed to
attacker-influenced type IDs, distinct inputs cause incremental
process-lifetime memory retention and eventual availability pressure or
denial of service. This is not claimed as a single-request allocation spike,
and no fixed bytes-per-ID or time-to-out-of-memory value is asserted. No
confidentiality, integrity, or code-execution impact is claimed.

Requested credit: Daniel Birtwhistle

## References

- WEB: <https://github.com/FasterXML/jackson-databind/security/advisories/GHSA-wv8q-qhhj-9h54>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-91776>
- WEB: <https://github.com/FasterXML/jackson-databind/issues/6203>
- WEB: <https://github.com/FasterXML/jackson-databind/commit/2870d1d6dc1b7e1c07ee11dd5b04ab71cddbb577>
- PACKAGE: <https://github.com/FasterXML/jackson-databind>
- WEB: <https://github.com/FasterXML/jackson-databind/releases/tag/jackson-databind-2.18.11>
- WEB: <https://github.com/FasterXML/jackson-databind/releases/tag/jackson-databind-2.21.7>
- WEB: <https://github.com/FasterXML/jackson-databind/releases/tag/jackson-databind-2.22.3>
- WEB: <https://github.com/FasterXML/jackson-databind/releases/tag/jackson-databind-3.1.7>
- WEB: <https://github.com/FasterXML/jackson-databind/releases/tag/jackson-databind-3.2.3>
