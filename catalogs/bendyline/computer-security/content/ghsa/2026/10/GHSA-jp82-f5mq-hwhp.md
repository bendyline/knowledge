---
id: "ghsa-jp82-f5mq-hwhp"
title: "GHSA-jp82-f5mq-hwhp: Seroval: Memory exhaustion via unchecked TypedArray length in JSON deserialization"
aliases:
  - "GHSA-jp82-f5mq-hwhp"
  - "CVE-2026-104845"
order: 79738994
ghsa:
  id: "GHSA-jp82-f5mq-hwhp"
  severity: "HIGH"
  published: "2026-10-05T23:40:40Z"
  modified: "2026-10-05T23:40:41Z"
  ecosystems:
    - "npm"
  packages:
    - "seroval"
  cwes:
    - "CWE-770"
---

# GHSA-jp82-f5mq-hwhp: Seroval: Memory exhaustion via unchecked TypedArray length in JSON deserialization

| Field | Value |
| --- | --- |
| Advisory | GHSA-jp82-f5mq-hwhp |
| Aliases | CVE-2026-104845 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-10-05T23:40:40Z |
| Modified | 2026-10-05T23:40:41Z |
| Reviewed by GitHub | 2026-10-05T23:40:40Z |
| Published by NVD | 2026-10-02T16:16:47Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | seroval | introduced 0, fixed 1.6.3 | \<= 1.6.2 |

## Details

### Summary

deserializeTypedArray casts the source node to ArrayBuffer without checking it and never bounds the element count. Pass a plain object with a length property and it hits the array-like TypedArray constructor, allocating that many elements. The offset guard above it can't stop this: source.byteLength is undefined, so the comparison is always false.

The length is one integer in the JSON, so a tiny payload can name any allocation size, and it runs synchronously inside fromJSON, starving the event loop instead of just slowing one request. fromCrossJSON is the same.

Impact is unauthenticated CPU/memory exhaustion for any service deserializing untrusted Seroval JSON: same profile as the array-length and nested-depth DoS issues already fixed here. No confidentiality or integrity impact. DataView has the same unchecked cast but throws instead of allocating. A runtime instanceof ArrayBuffer check plus a size cap should fix it.

## References

- WEB: <https://github.com/lxsmnsyc/seroval/security/advisories/GHSA-jp82-f5mq-hwhp>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-104845>
- WEB: <https://github.com/lxsmnsyc/seroval/commit/ac0163e420ac7dcbbefac4d069bcefad300a4851>
- WEB: <https://github.com/lxsmnsyc/seroval/commit/e54a6f62784b9e48e3a5fa2ab4089ca69fb8996e>
- PACKAGE: <https://github.com/lxsmnsyc/seroval>
