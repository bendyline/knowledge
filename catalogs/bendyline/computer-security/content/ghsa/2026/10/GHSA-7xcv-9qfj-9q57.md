---
id: "ghsa-7xcv-9qfj-9q57"
title: "GHSA-7xcv-9qfj-9q57: Apache Kafka: Broker OutOfMemoryError via tagged-field allocation amplification in flexible protocol request parsing"
aliases:
  - "GHSA-7xcv-9qfj-9q57"
  - "CVE-2026-111115"
order: 79738971
ghsa:
  id: "GHSA-7xcv-9qfj-9q57"
  severity: "CRITICAL"
  published: "2026-10-28T18:32:03Z"
  modified: "2026-12-23T21:56:58Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.apache.kafka:kafka-clients"
    - "org.apache.kafka:kafka_2.13"
    - "org.apache.kafka:kafka_2.12"
  cwes:
    - "CWE-770"
---

# GHSA-7xcv-9qfj-9q57: Apache Kafka: Broker OutOfMemoryError via tagged-field allocation amplification in flexible protocol request parsing

| Field | Value |
| --- | --- |
| Advisory | GHSA-7xcv-9qfj-9q57 |
| Aliases | CVE-2026-111115 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:H` |
| Weaknesses | [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-10-28T18:32:03Z |
| Modified | 2026-12-23T21:56:58Z |
| Reviewed by GitHub | 2026-12-23T21:56:57Z |
| Published by NVD | 2026-10-28T17:17:38Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.apache.kafka:kafka-clients` | introduced 2.4.0, fixed 4.2.2 |  |
| Maven | `org.apache.kafka:kafka-clients` | introduced 4.3.0, fixed 4.3.2 |  |
| Maven | `org.apache.kafka:kafka_2.13` | introduced 2.4.0, fixed 4.2.2 |  |
| Maven | `org.apache.kafka:kafka_2.13` | introduced 4.3.0, fixed 4.3.2 |  |
| Maven | `org.apache.kafka:kafka_2.12` | introduced 2.4.0, fixed 4.2.2 | \<= 3.9.2 |

## Details

Apache Kafka's code-generated readers for flexible protocol versions read a tagged-field count declared by the sender and retain a RawTaggedField object for each unknown field. That count was bounded only by the outer request frame size (socket.request.max.bytes); it was not checked against the remaining buffer bytes or capped. Because each entry can be encoded in as little as two bytes (unknown tag 0, size 0), a modest request can declare tens of millions of tagged fields and force one object allocation per declared field. Flexible request headers (header version 2, used by flexible APIs such as ApiVersions v3) are parsed this way, so the amplification applies to the request header itself.

Impact:
The flexible request header is parsed on the network thread before authorization, request dispatch, and request-time quota accounting. A client can send a request of a few tens of megabytes whose header declares about 20 million tagged fields, forcing roughly that many RawTaggedField allocations and exhausting broker heap or inducing process-wide GC stalls, denying broker service. Because the header is parsed for pre-authentication APIs such as ApiVersions (v3), the allocation can occur before authentication; no Kafka resource ACL or quota is required.

Mitigation:
Upgrade to Apache Kafka 4.2.2, 4.3.2, or 4.4.0. Until then, lowering socket.request.max.bytes and restricting network access to broker listeners reduces, but does not remove, exposure.

Resolution:
From Apache Kafka 4.2.2, 4.3.2, and 4.4.0: generated readers bounds-check the tagged-field count for flexible-versioned messages, rejecting a negative count, a count exceeding the remaining buffer bytes, or a count exceeding a fixed maximum (10,000), before any per-field allocation.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-111115>
- WEB: <https://github.com/apache/kafka/commit/40077b6cccf6e01f8f3dcede2918deffa1040388>
- WEB: <https://github.com/apache/kafka/commit/94c2976c9f6b2397afa636d869882fb042d53f4c>
- WEB: <https://github.com/apache/kafka/commit/ea1f10a71306653fc9418a9bc1a835f8bdc32b8e>
- PACKAGE: <https://github.com/apache/kafka>
- WEB: <https://github.com/apache/kafka/releases/tag/4.2.2>
- WEB: <https://github.com/apache/kafka/releases/tag/4.3.2>
- WEB: <https://kafka.apache.org/cve-list>
- WEB: <http://www.openwall.com/lists/oss-security/2026/10/28/12>
