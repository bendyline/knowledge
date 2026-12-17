---
id: "ghsa-6w6g-hm98-mhgm"
title: "GHSA-6w6g-hm98-mhgm: hickory-resolver: Unbounded TC-retry loop in `NameServerPool::try_send` (resource-exhaustion DoS)"
aliases:
  - "GHSA-6w6g-hm98-mhgm"
order: 79738994
ghsa:
  id: "GHSA-6w6g-hm98-mhgm"
  severity: "HIGH"
  published: "2026-10-05T22:55:10Z"
  modified: "2026-10-05T22:55:10Z"
  ecosystems:
    - "crates.io"
  packages:
    - "hickory-resolver"
  cwes:
    - "CWE-400"
    - "CWE-406"
    - "CWE-835"
---

# GHSA-6w6g-hm98-mhgm: hickory-resolver: Unbounded TC-retry loop in \`NameServerPool:\:try_send\` (resource-exhaustion DoS)

| Field | Value |
| --- | --- |
| Advisory | GHSA-6w6g-hm98-mhgm |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-406](https://cwe.mitre.org/data/definitions/406.html), [CWE-835](https://cwe.mitre.org/data/definitions/835.html) |
| Published | 2026-10-05T22:55:10Z |
| Modified | 2026-10-05T22:55:10Z |
| Reviewed by GitHub | 2026-10-05T22:55:10Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| crates.io | hickory-resolver | introduced 0.26.0-beta.1, fixed 0.26.2 |  |

## Details

When the `hickory-resolver` name server pool implementation receives an upstream response with the TC (truncated) header bit set, it re-queues the request to the same nameserver to retry with UDP transport disabled. However, the retry arm never inspects the transport that just answered and carries no iteration counter. An authoritative server that sets `TC=1` on **every** available transport  keeps the resolver spinning on one persistent TCP connection until the 5s per-request wall-clock deadline expires.

##### Reporter

Qifan Zhang, Palo Alto Networks

## References

- WEB: <https://github.com/hickory-dns/hickory-dns/security/advisories/GHSA-6w6g-hm98-mhgm>
- WEB: <https://github.com/hickory-dns/hickory-dns/pull/3871>
- WEB: <https://github.com/hickory-dns/hickory-dns/commit/0848d2e9e4183499343318a690d6dd5e48bc21c1>
- WEB: <https://github.com/hickory-dns/hickory-dns/commit/5d37e2e04a36a87013a213b58b820345ef76a263>
- PACKAGE: <https://github.com/hickory-dns/hickory-dns>
- WEB: <https://github.com/hickory-dns/hickory-dns/releases/tag/v0.26.2>

## Additional data

- **aliases**: (none)
