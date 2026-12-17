---
id: "ghsa-q4wx-wj4j-4657"
title: "GHSA-q4wx-wj4j-4657: OpenDJ Unbounded VLV offset array allocation → memory-exhaustion DoS"
aliases:
  - "GHSA-q4wx-wj4j-4657"
  - "CVE-2026-62375"
order: 79738792
ghsa:
  id: "GHSA-q4wx-wj4j-4657"
  severity: "HIGH"
  published: "2026-12-07T22:41:50Z"
  modified: "2026-12-07T22:41:51Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.openidentityplatform.opendj:opendj-server-legacy"
  cwes:
    - "CWE-190"
    - "CWE-770"
    - "CWE-789"
---

# GHSA-q4wx-wj4j-4657: OpenDJ Unbounded VLV offset array allocation → memory-exhaustion DoS

| Field | Value |
| --- | --- |
| Advisory | GHSA-q4wx-wj4j-4657 |
| Aliases | CVE-2026-62375 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-190](https://cwe.mitre.org/data/definitions/190.html), [CWE-770](https://cwe.mitre.org/data/definitions/770.html), [CWE-789](https://cwe.mitre.org/data/definitions/789.html) |
| Published | 2026-12-07T22:41:50Z |
| Modified | 2026-12-07T22:41:51Z |
| Reviewed by GitHub | 2026-12-07T22:41:50Z |
| Published by NVD | 2026-12-07T21:17:51Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.openidentityplatform.opendj:opendj-server-legacy` | introduced 0, fixed 5.1.2 | \<= 5.1.1 |

## Details

#### Summary

A VLV by-offset request carries attacker-controlled `beforeCount`, `afterCount` and `offset` integers. `VLVRequestControl.decode` reads them with no range validation, and the by-offset evaluation computes `count = 1 + beforeCount + afterCount` and allocates `new long[count]` without clamping it to the actual list size. A single crafted search request drives either a multi-gigabyte allocation (`OutOfMemoryError`) or, by overflowing the `int` sum to a negative value, a `NegativeArraySizeException` — faulting the backend search handler.

#### Impact

A single VLV search request causes server-side memory exhaustion / request-handler disruption — a denial of service of the directory server. No confidentiality or integrity impact.

#### Reachability

The unclamped allocation exists in both the VLV-index path (`VLVIndex.readRange`) and the **default in-memory sort path** (`EntryContainer.sortByOffset`), the latter used when **no VLV index is configured**. The DoS is therefore reachable in a **default configuration** by any client permitted to run a sorted VLV search (commonly low-privilege or anonymous) — no admin-configured VLV index required.

## References

- WEB: <https://github.com/OpenIdentityPlatform/OpenDJ/security/advisories/GHSA-q4wx-wj4j-4657>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-62375>
- WEB: <https://github.com/OpenIdentityPlatform/OpenDJ/commit/5fa8ed760437453c7694ce9e8bd76d21e2f5d683>
- PACKAGE: <https://github.com/OpenIdentityPlatform/OpenDJ>
- WEB: <https://github.com/OpenIdentityPlatform/OpenDJ/releases/tag/5.1.2>
