---
id: "ghsa-3g5q-cfh2-cq67"
title: "GHSA-3g5q-cfh2-cq67: NATS Server: Denial of service via repeated pre-authentication leafnode INFO messages"
aliases:
  - "GHSA-3g5q-cfh2-cq67"
  - "CVE-2026-58250"
order: 79738798
ghsa:
  id: "GHSA-3g5q-cfh2-cq67"
  severity: "HIGH"
  published: "2026-12-01T21:20:07Z"
  modified: "2026-12-01T21:20:07Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/nats-io/nats-server/v2"
  cwes:
    - "CWE-476"
---

# GHSA-3g5q-cfh2-cq67: NATS Server: Denial of service via repeated pre-authentication leafnode INFO messages

| Field | Value |
| --- | --- |
| Advisory | GHSA-3g5q-cfh2-cq67 |
| Aliases | CVE-2026-58250 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:N/I:N/A:H` |
| Weaknesses | [CWE-476](https://cwe.mitre.org/data/definitions/476.html) |
| Published | 2026-12-01T21:20:07Z |
| Modified | 2026-12-01T21:20:07Z |
| Reviewed by GitHub | 2026-12-01T21:20:07Z |
| Published by NVD | 2026-07-08T20:16:54Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/nats-io/nats-server/v2 | introduced 0, fixed 2.11.17 |  |
| Go | github.com/nats-io/nats-server/v2 | introduced 2.12.0-RC.1, fixed 2.12.8 |  |

## Details

##### Background

NATS.io is a high performance open source pub-sub distributed communication technology, built for the cloud, on-premise, IoT and edge computing.

The NATS Server supports leafnode connections between servers.

##### Problem Description

An unauthenticated peer with network access to a leafnode listener with compression enabled could crash the server during the pre-authentication leafnode handshake.

The issue occurs after repeated leafnode `INFO` protocol messages before a leafnode connection had completed authentication and account setup. Certain state expected later in the handshake could be nil and then later dereferenced, causing a process panic.

##### Affected Versions

Versions v2.12.7, v2.11.16 and below are vulnerable. The issue is fixed in v2.12.8 and v2.11.17.

##### Workarounds

Disabling leafnode compression can mitigate the issue until fixed versions are deployed.

##### Resources

 * GHSA advisory: <https://github.com/nats-io/nats-server/security/advisories/GHSA-3g5q-cfh2-cq67>
 * Credit: Koda Reef

## References

- WEB: <https://github.com/nats-io/nats-server/security/advisories/GHSA-3g5q-cfh2-cq67>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-58250>
- WEB: <https://github.com/nats-io/nats-server/commit/8dcb26eaea78fdcbe96dbee5986d6019fd5cb94a>
- WEB: <https://github.com/nats-io/nats-server/commit/fc5fe39177533e9dbdd651d2458285bfae1dde27>
- PACKAGE: <https://github.com/nats-io/nats-server>
- WEB: <https://github.com/nats-io/nats-server/releases/tag/v2.11.17>
- WEB: <https://github.com/nats-io/nats-server/releases/tag/v2.12.8>
