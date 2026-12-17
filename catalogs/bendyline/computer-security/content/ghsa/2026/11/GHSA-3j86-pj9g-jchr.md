---
id: "ghsa-3j86-pj9g-jchr"
title: "GHSA-3j86-pj9g-jchr: http4s WebSocket decoder accepts negative length, causing infinite decode loop"
aliases:
  - "GHSA-3j86-pj9g-jchr"
  - "CVE-2026-69210"
order: 79738869
ghsa:
  id: "GHSA-3j86-pj9g-jchr"
  severity: "HIGH"
  published: "2026-11-30T18:08:11Z"
  modified: "2026-11-30T18:08:11Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.http4s:http4s-core_2.12"
    - "org.http4s:http4s-core_2.13"
    - "org.http4s:http4s-core_3"
  cwes:
    - "CWE-1284"
    - "CWE-835"
---

# GHSA-3j86-pj9g-jchr: http4s WebSocket decoder accepts negative length, causing infinite decode loop

| Field | Value |
| --- | --- |
| Advisory | GHSA-3j86-pj9g-jchr |
| Aliases | CVE-2026-69210 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-1284](https://cwe.mitre.org/data/definitions/1284.html), [CWE-835](https://cwe.mitre.org/data/definitions/835.html) |
| Published | 2026-11-30T18:08:11Z |
| Modified | 2026-11-30T18:08:11Z |
| Reviewed by GitHub | 2026-11-30T18:08:11Z |
| Published by NVD | 2026-09-15T20:17:40Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.http4s:http4s-core_2.12` | introduced 0, fixed 0.23.35 |  |
| Maven | `org.http4s:http4s-core_2.13` | introduced 0, fixed 0.23.35 |  |
| Maven | `org.http4s:http4s-core_3` | introduced 0, fixed 0.23.35 |  |
| Maven | `org.http4s:http4s-core_2.13` | introduced 1.0.0-M2, fixed 1.0.0-M47 |  |
| Maven | `org.http4s:http4s-core_3` | introduced 1.0.0-M2, fixed 1.0.0-M47 |  |

## Details

WebSocket's `FrameTranscoder.bodyLength` reads a 64-bit extended payload length and rejects only values greater than `Integer.MAX_VALUE`. A negative length passes validation. This makes the decoder return an empty frame without advancing the buffer, and drives the decode loop into an uninterruptible infinite loop.  This pins a CPU and grows an `ArrayBuffer` unbounded.

The defective transcoder is in `http4s-core`, but the denial of service manifests with `http4s-ember-server`.

#### Impact

A single frame can pin one worker at 100% CPU in an uninterruptible loop and grows memory unboundedly, resulting in a denial of service.

#### Preconditions

- Server exposes a WebSocket endpoint via an Ember server.
- Attacker completes the WebSocket handshake.

#### Workarounds

None

#### Resources

- [RFC 6455 §5.2](https://www.rfc-editor.org/info/rfc6455/#section-5.2): Base Framing Protocol

## References

- WEB: <https://github.com/http4s/http4s/security/advisories/GHSA-3j86-pj9g-jchr>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-69210>
- WEB: <https://github.com/http4s/http4s/commit/c7d3ef90dc2ed1cd464968ab1b34f2f1762ddae2>
- PACKAGE: <https://github.com/http4s/http4s>
- WEB: <https://github.com/http4s/http4s/releases/tag/v0.23.35>
- WEB: <https://github.com/http4s/http4s/releases/tag/v1.0.0-M47>
