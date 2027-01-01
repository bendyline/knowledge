---
id: "ghsa-ppj6-m59w-vr92"
title: "GHSA-ppj6-m59w-vr92: Apache Kafka generated protocol readers allow excessive array preallocation"
aliases:
  - "GHSA-ppj6-m59w-vr92"
  - "CVE-2026-111108"
order: 79738971
ghsa:
  id: "GHSA-ppj6-m59w-vr92"
  severity: "CRITICAL"
  published: "2026-10-28T18:32:03Z"
  modified: "2026-12-23T21:57:08Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.apache.kafka:kafka-clients"
    - "org.apache.kafka:kafka_2.13"
    - "org.apache.kafka:kafka_2.12"
  cwes:
    - "CWE-400"
---

# GHSA-ppj6-m59w-vr92: Apache Kafka generated protocol readers allow excessive array preallocation

| Field | Value |
| --- | --- |
| Advisory | GHSA-ppj6-m59w-vr92 |
| Aliases | CVE-2026-111108 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:H` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html) |
| Published | 2026-10-28T18:32:03Z |
| Modified | 2026-12-23T21:57:08Z |
| Reviewed by GitHub | 2026-12-23T21:57:07Z |
| Published by NVD | 2026-10-28T17:17:38Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.apache.kafka:kafka-clients` | introduced 3.3.0, fixed 4.2.2 |  |
| Maven | `org.apache.kafka:kafka-clients` | introduced 4.3.0, fixed 4.3.2 |  |
| Maven | `org.apache.kafka:kafka_2.13` | introduced 3.3.0, fixed 4.2.2 |  |
| Maven | `org.apache.kafka:kafka_2.13` | introduced 4.3.0, fixed 4.3.2 |  |
| Maven | `org.apache.kafka:kafka_2.12` | introduced 3.3.0, last_affected 3.9.2 |  |

## Details

Apache Kafka's code-generated protocol readers pre-size an array's collection from the element count declared by the sender. That count is checked only against the bytes remaining in the request buffer, which assumes about one byte per element; because most elements need several bytes, a request can declare far more elements than the buffer holds and still pass. For a keyed array the reader then allocates an ImplicitLinkedHashCollection of capacity (2 * count +1), so a request of a few tens of megabytes can force a heap allocation several times larger before any element is read. The pattern is emitted into every generated reader, so it affects all Kafka API types with an array field. 


Impact:

Request parsing happens before any authorization check. On a listener that does not require authentication (for example PLAINTEXT), an unauthenticated attacker can send a few concurrent requests that each declare a very large=

array length and allocate many times their wire size in broker heap, crashing the broker with an OutOfMemoryError. The reporter demonstrated three concurrent ~90 MB ProduceRequest (v3) connections exhausting a 1 GB heap (~8x amplification). On listeners that require authentication, the attacker needs valid credentials but no specific ACL, since parsing precedes authorization..


Mitigation:

Upgrade to Apache Kafka 4.2.2, 4.3.2, or 4.4.0. Until then, lowering socket.request.max.bytes and restricting network access to broker listeners reduces, but does not remove, exposure.


Resolution:

From Apache Kafka 4.2.2, 4.3.2, and 4.4.0: generated readers cap the initial array pre-allocation at MessageUtil.MAX_PREALLOCATED_ARRAY_CAPACITY (1000) and grow it on demand, and reject a declared array length above MessageUtil.MAX_ARRAY_LENGTH (1,000,000).

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-111108>
- WEB: <https://github.com/apache/kafka/commit/40077b6cccf6e01f8f3dcede2918deffa1040388>
- WEB: <https://github.com/apache/kafka/commit/94c2976c9f6b2397afa636d869882fb042d53f4c>
- WEB: <https://github.com/apache/kafka/commit/ea1f10a71306653fc9418a9bc1a835f8bdc32b8e>
- PACKAGE: <https://github.com/apache/kafka>
- WEB: <https://github.com/apache/kafka/releases/tag/4.2.2>
- WEB: <https://github.com/apache/kafka/releases/tag/4.3.2>
- WEB: <https://kafka.apache.org/cve-list>
- WEB: <http://www.openwall.com/lists/oss-security/2026/10/28/10>
