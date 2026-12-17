---
id: "ghsa-xjh9-v7x6-24jw"
title: "GHSA-xjh9-v7x6-24jw: @fastify/busboy vulnerable to Denial of Service via oversized multipart boundary"
aliases:
  - "GHSA-xjh9-v7x6-24jw"
  - "CVE-2026-19484"
order: 79738997
ghsa:
  id: "GHSA-xjh9-v7x6-24jw"
  severity: "HIGH"
  published: "2026-10-02T23:16:17Z"
  modified: "2026-10-02T23:16:17Z"
  ecosystems:
    - "npm"
  packages:
    - "@fastify/busboy"
  cwes:
    - "CWE-1322"
    - "CWE-835"
---

# GHSA-xjh9-v7x6-24jw: @fastify/busboy vulnerable to Denial of Service via oversized multipart boundary

| Field | Value |
| --- | --- |
| Advisory | GHSA-xjh9-v7x6-24jw |
| Aliases | CVE-2026-19484 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-1322](https://cwe.mitre.org/data/definitions/1322.html), [CWE-835](https://cwe.mitre.org/data/definitions/835.html) |
| Published | 2026-10-02T23:16:17Z |
| Modified | 2026-10-02T23:16:17Z |
| Reviewed by GitHub | 2026-10-02T23:16:17Z |
| Published by NVD | 2026-08-13T10:17:11Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @fastify/busboy | introduced 3.1.0, fixed 3.2.1 |  |

## Details

##### Impact

Versions of `@fastify/busboy` from 3.1.0 and prior to 3.2.1 are vulnerable to a Denial of Service. The vendored streaming multipart search stores its default skip distance in a `Uint8Array(256)`. A multipart boundary of exactly 252 bytes makes the search needle 256 bytes, and the table entry wraps to zero, so a crafted request keeps the search in a CPU-bound loop and stalls the Node.js event loop. An unauthenticated client can trigger this with a single small request. Applications that use `@fastify/busboy` to parse multipart/form-data, directly or through `@fastify/multipart`, are affected.

##### Patches

Fixed in version 3.2.1.

##### Workarounds

Validate the multipart boundary before parsing and reject any boundary longer than the RFC 2046 limit of 70 characters (for example at a reverse proxy or in an onRequest hook). Upgrading to 3.2.1 removes the issue.

## References

- WEB: <https://github.com/fastify/busboy/security/advisories/GHSA-xjh9-v7x6-24jw>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-19484>
- WEB: <https://github.com/fastify/busboy/commit/632a237e7fb6b3b7a30e0de8fab2ee72ca5bf722>
- WEB: <https://cna.openjsf.org/security-advisories.html>
- PACKAGE: <https://github.com/fastify/busboy>
- WEB: <https://github.com/fastify/busboy/releases/tag/v3.2.1>
