---
id: "ghsa-vvf4-9x63-8xvv"
title: "GHSA-vvf4-9x63-8xvv: dnspython has excessive memory and CPU use"
aliases:
  - "GHSA-vvf4-9x63-8xvv"
  - "CVE-2026-128089"
order: 79738886
ghsa:
  id: "GHSA-vvf4-9x63-8xvv"
  severity: "HIGH"
  published: "2026-11-13T20:19:13Z"
  modified: "2026-11-13T20:19:13Z"
  ecosystems:
    - "PyPI"
  packages:
    - "dnspython"
  cwes:
    - "CWE-400"
    - "CWE-770"
---

# GHSA-vvf4-9x63-8xvv: dnspython has excessive memory and CPU use

| Field | Value |
| --- | --- |
| Advisory | GHSA-vvf4-9x63-8xvv |
| Aliases | CVE-2026-128089 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-11-13T20:19:13Z |
| Modified | 2026-11-13T20:19:13Z |
| Reviewed by GitHub | 2026-11-13T20:19:13Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | dnspython | introduced 0, fixed 2.9.2 |  |

## Details

##### Summary

A maliciously crafted zone file could use a WKS record to consume excessive memory and CPU, possibly causing the process to exit due to memory exhaustion.

##### Details

The `from_text()` parser does not check that a WKS record service number is between 0 and 65535 inclusive.  It then uses this number to resize the bitmap to accommodate a bit with that offset.  This can cause extremely large memory allocations, and also extends the array very inefficiently, wasting CPU.

##### Proof of concept

This demonstrates the failure to limit the service number, though with a value that does not cause excessive memory or CPU consumption.

```
rd = dns.rdata.from_text("IN", "WKS", "10.0.0.1 udp 65536")
```

##### Impact

If dnspython is used to read zonefile format where the attacker can control the type and rdata text, the program may consume excessive memory or CPU, denying service.

## References

- WEB: <https://github.com/rthalley/dnspython/security/advisories/GHSA-vvf4-9x63-8xvv>
- WEB: <https://github.com/rthalley/dnspython/commit/388db14ee9923288f6e73f86e482c77706e59d73>
- WEB: <https://github.com/rthalley/dnspython/commit/a62e1be066da0ed71b5b59f37435bb17cfa0070f>
- PACKAGE: <https://github.com/rthalley/dnspython>
- WEB: <https://github.com/rthalley/dnspython/releases/tag/v2.9.2>
