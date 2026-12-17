---
id: "ghsa-gq9p-f254-h286"
title: "GHSA-gq9p-f254-h286: Http4s: Ember HTTP/2 buffers a frame's declared payload before checking SETTINGS_MAX_FRAME_SIZE"
aliases:
  - "GHSA-gq9p-f254-h286"
  - "CVE-2026-88975"
order: 79739084
ghsa:
  id: "GHSA-gq9p-f254-h286"
  severity: "HIGH"
  published: "2026-09-15T20:01:22Z"
  modified: "2026-09-15T20:01:22Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.http4s:http4s-ember-core_2.13"
    - "org.http4s:http4s-ember-core_2.12"
    - "org.http4s:http4s-ember-core_3"
  cwes:
    - "CWE-400"
---

# GHSA-gq9p-f254-h286: Http4s: Ember HTTP/2 buffers a frame's declared payload before checking SETTINGS_MAX_FRAME_SIZE

| Field | Value |
| --- | --- |
| Advisory | GHSA-gq9p-f254-h286 |
| Aliases | CVE-2026-88975 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html) |
| Published | 2026-09-15T20:01:22Z |
| Modified | 2026-09-15T20:01:22Z |
| Reviewed by GitHub | 2026-09-15T20:01:22Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.http4s:http4s-ember-core_2.13` | introduced 0, fixed 0.23.37 | \<= 0.23.36 |
| Maven | `org.http4s:http4s-ember-core_2.12` | introduced 0, fixed 0.23.37 | \<= 0.23.36 |
| Maven | `org.http4s:http4s-ember-core_3` | introduced 0, fixed 0.23.37 | \<= 0.23.36 |
| Maven | `org.http4s:http4s-ember-core_2.13` | introduced 1.0.0-M1, fixed 1.0.0-M48 | \<= 1.0.0-M47 |
| Maven | `org.http4s:http4s-ember-core_3` | introduced 1.0.0-M1, fixed 1.0.0-M48 | \<= 1.0.0-M47 |

## Details

##### Summary
An unauthenticated peer can make Ember's HTTP/2 read loop hold 16 MiB of a single frame in memory on a connection where Ember advertised a 16 KiB limit. The declared length is readable from the frame's first 9 bytes, but it is not compared against SETTINGS_MAX_FRAME_SIZE until the whole payload has been read into a contiguous buffer. That is 1024x amplification per connection, bounded by the protocol's 24-bit length field rather than by any setting, and at the default maxConnections of 1024 it puts about 16 GiB of heap in reach.

##### Details
H2Frame.RawFrame.fromByteVector (ember-core/.../h2/H2Frame.scala:66-69) reads the length, then refuses to produce a frame until 9 + length bytes are present:

```
val length = (bv(2) & 0xff) | ((bv(1) & 0xff) << 8) | ((bv(0) & 0xff) << 16)
if (bv.length >= 9 + length) {
```

readNextFrame in H2Connection.readLoop (H2Connection.scala:246-266) reads that None as "need more" and concatenates further socket reads into one accumulator until it is satisfied.

The only check of an inbound frame against the connection's own SETTINGS_MAX_FRAME_SIZE is in processFrame at H2Connection.scala:534, which cannot run until the frame is assembled. So the value that condemns the frame sits in the accumulator from byte 9 onward and is never consulted. A peer that declares 16777215 and dribbles the payload without finishing gets the same buffering with no reaction at all, since an incomplete frame never reaches processFrame.

RFC 9113 4.2 requires treating an oversized frame as a connection error and explicitly permits responding without reading the rest of the payload.

##### Impact
Uncontrolled resource consumption leading to unauthenticated remote denial of service by memory exhaustion.

- ember-server built .withHttp2: any peer able to open an HTTP/2 connection can trigger it. No authentication and no valid request, since the frame is rejected before it is associated with a stream, and the incomplete variant is never rejected.
- ember-client built .withHttp2 against a hostile origin: readLoop is shared, so the client side is symmetric. Reasoned from the shared code path, not reproduced.
- Not affected: HTTP/2 off, which is the default on both builders.

The overshoot is not configurable. It comes from the protocol's length field, not from Ember's limit, so tuning SETTINGS_MAX_FRAME_SIZE down does not reduce exposure, and withIdleTimeout does not apply because the read loop is making steady progress. Workarounds: leave HTTP/2 off, or terminate it at a proxy that enforces frame size and speak HTTP/1.1 to Ember.

## References

- WEB: <https://github.com/http4s/http4s/security/advisories/GHSA-gq9p-f254-h286>
- WEB: <https://github.com/http4s/http4s/commit/87cf334fa3f608ef7d3eb359e71e037ba3336d29>
- PACKAGE: <https://github.com/http4s/http4s>
- WEB: <https://github.com/http4s/http4s/releases/tag/v0.23.37>
- WEB: <https://github.com/http4s/http4s/releases/tag/v1.0.0-M48>
