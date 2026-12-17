---
id: "ghsa-68fv-2mgg-jv7q"
title: "GHSA-68fv-2mgg-jv7q: source-map-js allows event-loop denial of service through indexed source-map section offsets"
aliases:
  - "GHSA-68fv-2mgg-jv7q"
  - "CVE-2026-93749"
order: 79739081
ghsa:
  id: "GHSA-68fv-2mgg-jv7q"
  severity: "HIGH"
  published: "2026-09-18T18:31:44Z"
  modified: "2026-10-05T23:31:22Z"
  ecosystems:
    - "npm"
  packages:
    - "source-map-js"
  cwes:
    - "CWE-1284"
---

# GHSA-68fv-2mgg-jv7q: source-map-js allows event-loop denial of service through indexed source-map section offsets

| Field | Value |
| --- | --- |
| Advisory | GHSA-68fv-2mgg-jv7q |
| Aliases | CVE-2026-93749 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-1284](https://cwe.mitre.org/data/definitions/1284.html) |
| Published | 2026-09-18T18:31:44Z |
| Modified | 2026-10-05T23:31:22Z |
| Reviewed by GitHub | 2026-10-05T23:31:22Z |
| Published by NVD | 2026-09-18T18:18:33Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | source-map-js | introduced 1.0.0, fixed 1.2.2 |  |

## Details

source-map-js through 1.2.1 fails to validate the per-section offset line value in indexed source maps, allowing attackers to specify arbitrary numeric values. Attackers can supply extremely large offset line values that cause synchronous event loop blocking for extended periods, preventing the service from handling other requests.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-93749>
- WEB: <https://github.com/7rulnik/source-map-js/issues/76>
- WEB: <https://github.com/7rulnik/source-map-js/pull/79>
- WEB: <https://github.com/7rulnik/source-map-js/commit/cf7658058ceeaa8619d5ae0ec90be6905209d016>
- PACKAGE: <https://github.com/7rulnik/source-map-js>
- WEB: <https://github.com/7rulnik/source-map-js/blob/c1cd8904bb7bd0c7fb5879fcda48134d82a27934/lib/source-node.js#L115-L118>
- WEB: <https://github.com/7rulnik/source-map-js/releases/tag/v1.2.2>
- WEB: <https://www.vulncheck.com/advisories/source-map-js-through-1.2.1-event-loop-denial-of-service>
