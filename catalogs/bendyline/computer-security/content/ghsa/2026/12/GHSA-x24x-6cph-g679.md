---
id: "ghsa-x24x-6cph-g679"
title: "GHSA-x24x-6cph-g679: orjson: compact serializer can write past the output buffer when closing nested arrays"
aliases:
  - "GHSA-x24x-6cph-g679"
  - "CVE-2026-120506"
order: 79738791
ghsa:
  id: "GHSA-x24x-6cph-g679"
  severity: "CRITICAL"
  published: "2026-12-08T18:33:23Z"
  modified: "2026-12-22T00:23:41Z"
  ecosystems:
    - "PyPI"
  packages:
    - "orjson"
  cwes:
    - "CWE-122"
---

# GHSA-x24x-6cph-g679: orjson: compact serializer can write past the output buffer when closing nested arrays

| Field | Value |
| --- | --- |
| Advisory | GHSA-x24x-6cph-g679 |
| Aliases | CVE-2026-120506 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-122](https://cwe.mitre.org/data/definitions/122.html) |
| Published | 2026-12-08T18:33:23Z |
| Modified | 2026-12-22T00:23:41Z |
| Reviewed by GitHub | 2026-12-22T00:23:40Z |
| Published by NVD | 2026-12-08T18:18:51Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | orjson | introduced 3.10.6, last_affected 3.13.0 |  |

## Details

Out-of-bounds write in the compact serializer of orjson. In affected releases through 3.11.9 the flaw is in Formatter::end_array; in versions 3.12.0 and 3.13.0 it is in CompactFormatter::array_close. Affected versions include orjson 3.10.6 through 3.13.0 on all platforms, together with certain 3.8.x wheels published on PyPI: 3.8.4 through 3.8.9 on macOS and glibc-based Linux (manylinux), 3.8.4 through 3.8.6 on musl-based Linux (musllinux), and 3.8.4 and 3.8.6 on Windows. In versions 3.10.6 through 3.13.0 the buffer-capacity checks performed before writing each closing ] are implemented as debug_assert! calls, which are compiled out in release builds and provide no protection; the affected 3.8.x wheels omit the capacity check entirely. When nested JSON arrays are serialized, they can consume the pre-reserved buffer space, causing closing brackets to be written beyond the allocated buffer boundary and producing a heap buffer overflow.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-120506>
- WEB: <https://blog.trailofbits.com/2026/12/10/unpatched-critical-vulnerabilities-in-orjson>
- PACKAGE: <https://github.com/ijl/orjson>
- WEB: <https://github.com/ijl/orjson/blob/bd00937c5c46ab20eb5d7fe1cfc034b906c4578f/src/serialize/writer/byteswriter.rs#L300-L303>
- WEB: <https://github.com/pypa/advisory-database/tree/main/vulns/orjson/PYSEC-2026-4406.yaml>
- WEB: <https://kb.cert.org/vuls/id/691395>
- WEB: <https://osv.dev/vulnerability/CVE-2026-120506>
- WEB: <https://www.cve.org/CVERecord?id=CVE-2026-120506>
