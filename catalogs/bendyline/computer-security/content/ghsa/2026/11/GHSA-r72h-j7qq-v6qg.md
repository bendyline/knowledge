---
id: "ghsa-r72h-j7qq-v6qg"
title: "GHSA-r72h-j7qq-v6qg: NATS Server allows unauthenticated memory exhaustion through incomplete MQTT CONNECT packets"
aliases:
  - "GHSA-r72h-j7qq-v6qg"
  - "CVE-2026-58210"
order: 79738879
ghsa:
  id: "GHSA-r72h-j7qq-v6qg"
  severity: "HIGH"
  published: "2026-11-20T00:04:46Z"
  modified: "2026-11-20T00:04:46Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/nats-io/nats-server/v2"
  cwes:
    - "CWE-400"
---

# GHSA-r72h-j7qq-v6qg: NATS Server allows unauthenticated memory exhaustion through incomplete MQTT CONNECT packets

| Field | Value |
| --- | --- |
| Advisory | GHSA-r72h-j7qq-v6qg |
| Aliases | CVE-2026-58210 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html) |
| Published | 2026-11-20T00:04:46Z |
| Modified | 2026-11-20T00:04:46Z |
| Reviewed by GitHub | 2026-11-20T00:04:46Z |
| Published by NVD | 2026-07-08T20:16:53Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/nats-io/nats-server/v2 | introduced 0, fixed 2.12.12 |  |
| Go | github.com/nats-io/nats-server/v2 | introduced 2.14.0-RC.1, fixed 2.14.3 |  |

## Details

##### Background

NATS.io is a high performance open source pub-sub distributed communication technology, built for the cloud, on-premise, IoT and edge computing.

The NATS Server supports MQTT clients, including authentication and parsing of MQTT `CONNECT` packets.

##### Problem Description

An unauthenticated MQTT client could cause the server to retain large incomplete MQTT `CONNECT` packets before authentication completed.

The parser retained partial pre-authentication packet data while waiting for the advertised MQTT packet length to be completed. An attacker could therefore consume server memory until authentication timeouts closed the connections.

##### Affected Versions

Versions v2.14.2, v2.12.11 and below are vulnerable. The issue is fixed in v2.14.3 and v2.12.12.

##### Workarounds

Deployments not using MQTT are not affected. Deployments that need MQTT should upgrade to a fixed release.

##### References

 * GHSA advisory: <https://github.com/nats-io/nats-server/security/advisories/GHSA-r72h-j7qq-v6qg>
 * Credit: Asritha Bodepudi, Trail of Bits

## References

- WEB: <https://github.com/nats-io/nats-server/security/advisories/GHSA-r72h-j7qq-v6qg>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-58210>
- WEB: <https://github.com/nats-io/nats-server/commit/bce9ef39469e610aeddb819194ceb7f7edfc0861>
- WEB: <https://github.com/nats-io/nats-server/commit/e016e47bbf70304945f2ae9dc397e4862adefaf5>
- PACKAGE: <https://github.com/nats-io/nats-server>
- WEB: <https://github.com/nats-io/nats-server/releases/tag/v2.12.12>
- WEB: <https://github.com/nats-io/nats-server/releases/tag/v2.14.3>
