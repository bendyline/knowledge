---
id: "ghsa-45c3-73f7-pv4m"
title: "GHSA-45c3-73f7-pv4m: dnspython dns.name.from_wire_parser() excessive CPU use"
aliases:
  - "GHSA-45c3-73f7-pv4m"
  - "CVE-2026-114605"
order: 79738972
ghsa:
  id: "GHSA-45c3-73f7-pv4m"
  severity: "HIGH"
  published: "2026-10-27T15:37:37Z"
  modified: "2026-11-12T06:30:19Z"
  ecosystems:
    - "PyPI"
  packages:
    - "dnspython"
  cwes:
    - "CWE-674"
---

# GHSA-45c3-73f7-pv4m: dnspython dns.name.from_wire_parser() excessive CPU use

| Field | Value |
| --- | --- |
| Advisory | GHSA-45c3-73f7-pv4m |
| Aliases | CVE-2026-114605 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-674](https://cwe.mitre.org/data/definitions/674.html) |
| Published | 2026-10-27T15:37:37Z |
| Modified | 2026-11-12T06:30:19Z |
| Reviewed by GitHub | 2026-10-27T15:37:37Z |
| Published by NVD | 2026-10-22T17:16:58Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | dnspython | introduced 0, fixed 2.9.0 |  |

## Details

##### Impact
A maliciously crafted DNS message may cause dns.name.from_wire_parser() to use excessive CPU for DNS name decompression.  Applications that process untrusted DNS wire form messages with dnspython may be degraded or DoS'd by the extra CPU use required.

##### Patches
This problem is fixed in dnspython 2.9.0.

##### Workarounds
There are no known workarounds.

##### Credit
Evgenios Gkritsis, Department of Informatics, University of Piraeus & Athena Research Center, Greece
Constantinos Patsakis, Department of Informatics, University of Piraeus & Athena Research Center, Greece
George Stergiopoulos, Department of Informatics, Athens University of Economics and Business, Greece

## References

- WEB: <https://github.com/rthalley/dnspython/security/advisories/GHSA-45c3-73f7-pv4m>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-114605>
- WEB: <https://github.com/rthalley/dnspython/commit/b485e460c266540a1a09ca6d8d1d7b685b1d3023>
- PACKAGE: <https://github.com/rthalley/dnspython>
- WEB: <https://github.com/rthalley/dnspython/releases/tag/v2.9.0>
- WEB: <https://lists.debian.org/debian-lts-announce/2026/11/msg00017.html>
