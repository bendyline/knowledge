---
id: "ghsa-5vvx-3h34-f3gj"
title: "GHSA-5vvx-3h34-f3gj: MPXJ: XXE Vulnerability in MerlinReader"
aliases:
  - "GHSA-5vvx-3h34-f3gj"
  - "CVE-2026-61570"
order: 79739077
ghsa:
  id: "GHSA-5vvx-3h34-f3gj"
  severity: "HIGH"
  published: "2026-09-22T20:34:25Z"
  modified: "2026-09-22T20:34:25Z"
  ecosystems:
    - "Maven"
    - "RubyGems"
    - "NuGet"
    - "PyPI"
  packages:
    - "net.sf.mpxj:mpxj"
    - "mpxj"
    - "MPXJ.Net"
    - "net.sf.mpxj"
    - "net.sf.mpxj-for-csharp"
    - "net.sf.mpxj-for-vb"
  cwes:
    - "CWE-611"
---

# GHSA-5vvx-3h34-f3gj: MPXJ: XXE Vulnerability in MerlinReader

| Field | Value |
| --- | --- |
| Advisory | GHSA-5vvx-3h34-f3gj |
| Aliases | CVE-2026-61570 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N` |
| Weaknesses | [CWE-611](https://cwe.mitre.org/data/definitions/611.html) |
| Published | 2026-09-22T20:34:25Z |
| Modified | 2026-09-22T20:34:25Z |
| Reviewed by GitHub | 2026-09-22T20:34:25Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `net.sf.mpxj:mpxj` | introduced 5.5.5, fixed 16.4.1 |  |
| RubyGems | mpxj | introduced 5.5.5, fixed 16.4.1 |  |
| NuGet | MPXJ.Net | introduced 5.5.5, fixed 16.4.1 |  |
| NuGet | net.sf.mpxj | introduced 5.5.5, fixed 16.4.1 |  |
| NuGet | net.sf.mpxj-for-csharp | introduced 5.5.5, fixed 16.4.1 |  |
| NuGet | net.sf.mpxj-for-vb | introduced 5.5.5, fixed 16.4.1 |  |
| PyPI | mpxj | introduced 5.5.5, fixed 16.4.1 |  |

## Details

##### Impact
MPXJ used the default configuration when creating a DocumentBuilder instance, which leaves doctype declarations enabled, when parsing the XML content of the ZTIMEINTERVALS column from a Merlin project SQLite file. This would allow a carefully crafted XML payload to read an arbitrary file. However, although an arbitrary file can be read, the way the resulting parsed XML is processed by MPXJ means that the data it contains is unlikely to be available for exfiltration.

##### Patches
The patch is included in MPXJ 16.4.1

##### Workarounds
Potential workarounds include:
* Avoid reading Merlin project files with MPXJ
* Only accept Merlin project files from trusted sources
* Preprocess Merlin SQLite databases to strip doctype declarations from the ZTIMEINTERVALS column

## References

- WEB: <https://github.com/joniles/mpxj/security/advisories/GHSA-5vvx-3h34-f3gj>
- WEB: <https://github.com/joniles/mpxj/commit/6e8288bc4d1cd62842af298004dc74fe66fb0805>
- PACKAGE: <https://github.com/joniles/mpxj>
- WEB: <https://github.com/joniles/mpxj/releases/tag/v16.4.1>
