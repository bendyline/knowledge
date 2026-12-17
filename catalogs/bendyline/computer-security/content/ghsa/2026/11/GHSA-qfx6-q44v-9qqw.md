---
id: "ghsa-qfx6-q44v-9qqw"
title: "GHSA-qfx6-q44v-9qqw: ag-psd can exhaust memory when parsing crafted PSD dimensions"
aliases:
  - "GHSA-qfx6-q44v-9qqw"
  - "CVE-2026-62297"
order: 79738886
ghsa:
  id: "GHSA-qfx6-q44v-9qqw"
  severity: "HIGH"
  published: "2026-11-13T23:19:38Z"
  modified: "2026-11-13T23:19:38Z"
  ecosystems:
    - "npm"
  packages:
    - "ag-psd"
  cwes:
    - "CWE-789"
---

# GHSA-qfx6-q44v-9qqw: ag-psd can exhaust memory when parsing crafted PSD dimensions

| Field | Value |
| --- | --- |
| Advisory | GHSA-qfx6-q44v-9qqw |
| Aliases | CVE-2026-62297 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-789](https://cwe.mitre.org/data/definitions/789.html) |
| Published | 2026-11-13T23:19:38Z |
| Modified | 2026-11-13T23:19:38Z |
| Reviewed by GitHub | 2026-11-13T23:19:38Z |
| Published by NVD | 2026-10-30T21:17:13Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | ag-psd | introduced 0, fixed 31.0.0 |  |

## Details

##### Summary
readPsd() commits the image/layer buffers from the declared header geometry (width x height x channels x depth, and per-layer rectangles) before validating those values against the actual data. A tiny crafted PSD declaring huge geometry forces a multi-gigabyte allocation.

##### Impact
On ag-psd 30.2.0, Node 24, a 52-byte PSD makes readPsd(buf) commit ~3.17 GB (measured peak RSS) in ~0.45 s before throwing a catchable RangeError ("Offset is outside the bounds of the DataView") — about 61,000,000x amplification. Because the buffer is committed before validation, the allocation OOM-kills the process before the error on essentially any host (uncatchable), and concurrent requests exhaust memory. Any service reading untrusted PSDs with ag-psd is exposed to a remote DoS.

This is distinct from #39 and #206, which involve genuinely large PSDs (memory proportional to real data). Here the input is 52 bytes: the file declares enormous geometry that is never present, so the allocation is driven by an unvalidated header field, not by actual content, an uncontrolled-allocation denial-of-service vulnerability, not proportional memory use.

##### Steps to reproduce
The PoC is a 52-byte PSD (sha256 a1146a6fabdfef289472f99a56851249e7a46e8d19d4d8bf85fe833e2f0158b6). Reconstruct with:

    base64 -d > poc.psd <<'EOF'
    OEJQUwABAAAAAAAAAA0AADcuAAA58wAgAAMAAAAAAAAAAAAAAAAAAdEgNZv+i9bc9ygd2A==
    EOF

Then (commits ~3.17 GB before throwing a catchable RangeError):

    const { readPsd } = require('ag-psd');
    const buf = require('fs').readFileSync('poc.psd');
    readPsd(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));

##### Root cause
psdReader.js sizes the off-heap typed-array buffers from the declared header dimensions (and per-layer rectangles, a second independent lever) before validating against the available bytes.

##### Suggested fix
Validate the declared dimensions, channel count, depth, and per-layer rectangles against the actual input length (and a sane maximum) before allocating.

## References

- WEB: <https://github.com/Agamnentzar/ag-psd/security/advisories/GHSA-qfx6-q44v-9qqw>
- WEB: <https://github.com/Agamnentzar/ag-psd/commit/2d7da68400990bae8ba248a065eb45021fa8000a>
- PACKAGE: <https://github.com/Agamnentzar/ag-psd>
- WEB: <https://github.com/Agamnentzar/ag-psd/blob/2d7da68400990bae8ba248a065eb45021fa8000a/CHANGELOG.md>
- WEB: <https://github.com/Agamnentzar/ag-psd/tree/31.0.0>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/cve-2026-62297>
