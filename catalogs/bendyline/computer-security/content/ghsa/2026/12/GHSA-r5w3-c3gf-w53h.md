---
id: "ghsa-r5w3-c3gf-w53h"
title: "GHSA-r5w3-c3gf-w53h: YamlDotNet: recursive node hashing can cause stack exhaustion"
aliases:
  - "GHSA-r5w3-c3gf-w53h"
  - "CVE-2026-142212"
order: 79738797
ghsa:
  id: "GHSA-r5w3-c3gf-w53h"
  severity: "HIGH"
  published: "2026-12-02T18:31:45Z"
  modified: "2026-12-21T23:22:12Z"
  ecosystems:
    - "NuGet"
  packages:
    - "YamlDotNet"
  cwes:
    - "CWE-674"
---

# GHSA-r5w3-c3gf-w53h: YamlDotNet: recursive node hashing can cause stack exhaustion

| Field | Value |
| --- | --- |
| Advisory | GHSA-r5w3-c3gf-w53h |
| Aliases | CVE-2026-142212 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-674](https://cwe.mitre.org/data/definitions/674.html) |
| Published | 2026-12-02T18:31:45Z |
| Modified | 2026-12-21T23:22:12Z |
| Reviewed by GitHub | 2026-12-21T23:22:11Z |
| Published by NVD | 2026-12-02T17:17:43Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | YamlDotNet | introduced 0, fixed 18.1.2 |  |

## Details

YamlDotNet before 18.1.2 contains an uncontrolled recursion vulnerability in YamlSequenceNode and YamlMappingNode GetHashCode that allows unauthenticated remote attackers to crash applications using YamlStream.Load. Attackers can supply a tiny YAML document with a self-aliasing anchored sequence used as a mapping key, triggering an uncatchable StackOverflowException that terminates the hosting process.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-142212>
- WEB: <https://github.com/YamlDotNet/YamlDotNet/issues/1170>
- WEB: <https://github.com/YamlDotNet/YamlDotNet/pull/1182>
- WEB: <https://github.com/YamlDotNet/YamlDotNet/commit/58538f2f142f92921f7c4844b7a9bf9d82527d3b>
- PACKAGE: <https://github.com/YamlDotNet/YamlDotNet>
- WEB: <https://github.com/YamlDotNet/YamlDotNet/blob/v18.1.0/YamlDotNet/RepresentationModel/YamlMappingNode.cs#L76-L82>
- WEB: <https://github.com/YamlDotNet/YamlDotNet/blob/v18.1.0/YamlDotNet/RepresentationModel/YamlNode.cs#L65-L101>
- WEB: <https://github.com/YamlDotNet/YamlDotNet/blob/v18.1.0/YamlDotNet/RepresentationModel/YamlSequenceNode.cs#L203-L212>
- WEB: <https://github.com/YamlDotNet/YamlDotNet/releases/tag/v18.1.2>
- WEB: <https://www.vulncheck.com/advisories/yamldotnet-through-18.1.0-uncontrolled-recursion-via-self-aliasing-mapping-key>
