---
id: "ghsa-5x5g-h9x8-2fh9"
title: "GHSA-5x5g-h9x8-2fh9: msgpack5: Many buffered values can exhaust the streaming decoder stack"
aliases:
  - "GHSA-5x5g-h9x8-2fh9"
  - "CVE-2026-107300"
order: 79738991
ghsa:
  id: "GHSA-5x5g-h9x8-2fh9"
  severity: "HIGH"
  published: "2026-10-08T17:40:06Z"
  modified: "2026-10-08T17:40:06Z"
  ecosystems:
    - "npm"
  packages:
    - "msgpack5"
  cwes:
    - "CWE-674"
---

# GHSA-5x5g-h9x8-2fh9: msgpack5: Many buffered values can exhaust the streaming decoder stack

| Field | Value |
| --- | --- |
| Advisory | GHSA-5x5g-h9x8-2fh9 |
| Aliases | CVE-2026-107300 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-674](https://cwe.mitre.org/data/definitions/674.html) |
| Published | 2026-10-08T17:40:06Z |
| Modified | 2026-10-08T17:40:06Z |
| Reviewed by GitHub | 2026-10-08T17:40:06Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | msgpack5 | introduced 0, fixed 6.1.0 |  |

## Details

##### Impact

The streaming decoder recursively invokes itself for every complete value remaining in a chunk. A single chunk containing many small valid MessagePack values can exhaust the JavaScript call stack and interrupt the process or stream.

##### Patches

The streaming decoder now drains concatenated values iteratively with constant call-stack depth.

##### Workarounds

Limit the number of MessagePack values accepted in one chunk, or split large batches before passing them to the decoder stream.

## References

- WEB: <https://github.com/mcollina/msgpack5/security/advisories/GHSA-5x5g-h9x8-2fh9>
- WEB: <https://github.com/mcollina/msgpack5/commit/77fbef144d05def5d16fc22c37caa64c0a7efeba>
- PACKAGE: <https://github.com/mcollina/msgpack5>
- WEB: <https://github.com/mcollina/msgpack5/releases/tag/v6.1.0>
