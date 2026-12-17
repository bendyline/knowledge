---
id: "ghsa-q8r2-h7c5-29vp"
title: "GHSA-q8r2-h7c5-29vp: Go Event Log: Denial of service through unknown event types"
aliases:
  - "GHSA-q8r2-h7c5-29vp"
order: 79738798
ghsa:
  id: "GHSA-q8r2-h7c5-29vp"
  severity: "HIGH"
  published: "2026-12-01T01:24:13Z"
  modified: "2026-12-01T01:24:13Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/google/go-eventlog"
  cwes:
    - "CWE-248"
---

# GHSA-q8r2-h7c5-29vp: Go Event Log: Denial of service through unknown event types

| Field | Value |
| --- | --- |
| Advisory | GHSA-q8r2-h7c5-29vp |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-248](https://cwe.mitre.org/data/definitions/248.html) |
| Published | 2026-12-01T01:24:13Z |
| Modified | 2026-12-01T01:24:13Z |
| Reviewed by GitHub | 2026-12-01T01:24:13Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/google/go-eventlog | introduced 0, fixed 0.0.3-0.20261001001437-1991f15bc4b0 |  |

## Details

In github.com/google/go-eventlog/tcg, Event exposes UntrustedType, which returns the raw event type header from the TCG event log without verifying that the event data matches its digest. Callers that dispatch on Event.UntrustedType after ParseAndReplay can be tricked by a modified event type field for events whose digests are not verified against EventData.

-Note: The listed fix addresses an attacker-controlled unknown event type causing recursion or panic and denial of service.

## References

- WEB: <https://github.com/golang/vulndb/issues/6893>
- WEB: <https://github.com/google/go-eventlog/pull/31>
- WEB: <https://github.com/google/go-eventlog/pull/39>
- WEB: <https://github.com/google/go-eventlog/commit/1991f15bc4b01cffc4e329e9e532c1ae930ae5aa>
- WEB: <https://github.com/google/go-eventlog/commit/b0628052fd1b55164cbaec071b0fb83d379a40f2>
- WEB: <https://bschaatsbergen.com/posts/attacking-rats-verifiers-through-the-tcg-event-log>
- PACKAGE: <https://github.com/google/go-eventlog>
- WEB: <https://github.com/google/go-eventlog/releases/tag/v0.0.3>

## Additional data

- **aliases**: (none)
