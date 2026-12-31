---
id: "ghsa-8w9h-qcf8-jg86"
title: "GHSA-8w9h-qcf8-jg86: orjson can reuse the wrong JSON object key after a hash collision"
aliases:
  - "GHSA-8w9h-qcf8-jg86"
  - "CVE-2026-111182"
order: 79738789
ghsa:
  id: "GHSA-8w9h-qcf8-jg86"
  severity: "HIGH"
  published: "2026-12-10T15:32:41Z"
  modified: "2026-12-22T00:23:33Z"
  ecosystems:
    - "PyPI"
  packages:
    - "orjson"
  cwes:
    - "CWE-328"
---

# GHSA-8w9h-qcf8-jg86: orjson can reuse the wrong JSON object key after a hash collision

| Field | Value |
| --- | --- |
| Advisory | GHSA-8w9h-qcf8-jg86 |
| Aliases | CVE-2026-111182 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:H/A:N` |
| Weaknesses | [CWE-328](https://cwe.mitre.org/data/definitions/328.html) |
| Published | 2026-12-10T15:32:41Z |
| Modified | 2026-12-22T00:23:33Z |
| Reviewed by GitHub | 2026-12-22T00:23:32Z |
| Published by NVD | 2026-12-10T13:17:41Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | orjson | introduced 2.0.10, last_affected 3.13.0 |  |

## Details

Affects orjson 2.0.10 through 3.13.0. orjson.loads() caches JSON object keys by their 64-bit hashes. Releases beginning with 3.10.6 use XXH3, while earlier releases use WyHash or AHash; none of these hash functions are cryptographically secure. In all affected versions, the decoder reuses a cached key on a hash match without comparing the key strings. An attacker can supply a colliding key and thus poison the cache, causing the decoder to assign a value to the wrong field within the same document or in a later request handled by the same process. This can overwrite or hide a field used for authorization, potentially bypassing access controls even when the application first verifies a signature over the byte-level contents as in a JWT.

Unfixed in upstream orjson as of 3.13.0. We are not aware of evidence of exploitation in the wild.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-111182>
- WEB: <https://blog.trailofbits.com/2026/12/10/unpatched-critical-vulnerabilities-in-orjson>
- PACKAGE: <https://github.com/ijl/orjson>
- WEB: <https://github.com/ijl/orjson/blob/8cc10c8689e862ad7c17bd22c3879127094c7cdd/src/decode.rs#L195-L216>
- WEB: <https://github.com/ijl/orjson/blob/bd00937c5c46ab20eb5d7fe1cfc034b906c4578f/src/deserialize/pyobject.rs#L6-L36>
- WEB: <https://github.com/pypa/advisory-database/tree/main/vulns/orjson/PYSEC-2026-4403.yaml>
- WEB: <https://osv.dev/vulnerability/CVE-2026-111182>
- WEB: <http://blog.trailofbits.com/2026/12/10/unpatched-critical-vulnerabilities-in-orjson>
