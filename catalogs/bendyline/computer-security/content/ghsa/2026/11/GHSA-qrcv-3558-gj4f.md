---
id: "ghsa-qrcv-3558-gj4f"
title: "GHSA-qrcv-3558-gj4f: NATS Server: MQTT SUBSCRIBE Protocol Injection via Leaf Node/Route Forwarding allows arbitrary NATS command injection"
aliases:
  - "GHSA-qrcv-3558-gj4f"
  - "CVE-2026-58213"
order: 79738880
ghsa:
  id: "GHSA-qrcv-3558-gj4f"
  severity: "HIGH"
  published: "2026-11-19T15:56:55Z"
  modified: "2026-11-19T15:56:55Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/nats-io/nats-server/v2"
  cwes:
    - "CWE-74"
---

# GHSA-qrcv-3558-gj4f: NATS Server: MQTT SUBSCRIBE Protocol Injection via Leaf Node/Route Forwarding allows arbitrary NATS command injection

| Field | Value |
| --- | --- |
| Advisory | GHSA-qrcv-3558-gj4f |
| Aliases | CVE-2026-58213 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:L/A:N` |
| Weaknesses | [CWE-74](https://cwe.mitre.org/data/definitions/74.html) |
| Published | 2026-11-19T15:56:55Z |
| Modified | 2026-11-19T15:56:55Z |
| Reviewed by GitHub | 2026-11-19T15:56:55Z |
| Published by NVD | 2026-07-08T20:16:54Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/nats-io/nats-server/v2 | introduced 0, fixed 2.12.9 |  |
| Go | github.com/nats-io/nats-server/v2 | introduced 2.14.0-RC.1, fixed 2.14.1 |  |

## Details

##### Background

NATS.io is a high performance open source pub-sub distributed communication technology, built for the cloud, on-premise, IoT and edge computing.

The NATS Server supports MQTT clients and can bridge MQTT activity into NATS subjects across routes and leafnode connections.

##### Problem Description

An MQTT client could include protocol control characters in subscription filters that were later forwarded as NATS protocol data to route or leafnode connections.

This could corrupt the forwarded protocol stream and allow injection of unintended NATS protocol operations, potentially across cluster nodes or accounts where route or gateway connections are present.

Anonymous MQTT deployments are higher risk because no credentials are required to reach the affected parser. Authenticated deployments are still affected for clients allowed to create MQTT subscriptions.

##### Affected Versions

Versions v2.14.0, v2.12.8 and below are vulnerable. The issue is fixed in v2.14.1 and v2.12.9.

##### Workarounds

Disable anonymous MQTT access where it is not required. Deployments that need MQTT have no known complete workaround other than upgrading.

##### References

 * GHSA advisory: <https://github.com/nats-io/nats-server/security/advisories/GHSA-qrcv-3558-gj4f>
 * Credit: @thesecguy45

## References

- WEB: <https://github.com/nats-io/nats-server/security/advisories/GHSA-qrcv-3558-gj4f>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-58213>
- WEB: <https://github.com/nats-io/nats-server/pull/8163>
- WEB: <https://github.com/nats-io/nats-server/pull/8164>
- WEB: <https://github.com/nats-io/nats-server/commit/366837cfc65ab9ccb4f98193c65e8daf238582d8>
- WEB: <https://github.com/nats-io/nats-server/commit/64ebae40051ee497c481e10f316238faf0de1736>
- WEB: <https://github.com/nats-io/nats-server/commit/f14856b9e57a36818f43851cb69b6e33670885c9>
- PACKAGE: <https://github.com/nats-io/nats-server>
- WEB: <https://github.com/nats-io/nats-server/releases/tag/v2.12.9>
- WEB: <https://github.com/nats-io/nats-server/releases/tag/v2.14.1>
