---
id: "ghsa-6wmf-3r64-vcwv"
title: "GHSA-6wmf-3r64-vcwv: Crass : Large numeric exponents cause CPU and memory denial of service"
aliases:
  - "GHSA-6wmf-3r64-vcwv"
  - "CVE-2026-61845"
order: 79738979
ghsa:
  id: "GHSA-6wmf-3r64-vcwv"
  severity: "HIGH"
  published: "2026-10-20T14:32:39Z"
  modified: "2026-10-20T14:32:39Z"
  ecosystems:
    - "RubyGems"
  packages:
    - "crass"
  cwes:
    - "CWE-674"
---

# GHSA-6wmf-3r64-vcwv: Crass : Large numeric exponents cause CPU and memory denial of service

| Field | Value |
| --- | --- |
| Advisory | GHSA-6wmf-3r64-vcwv |
| Aliases | CVE-2026-61845 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:H` |
| Weaknesses | [CWE-674](https://cwe.mitre.org/data/definitions/674.html) |
| Published | 2026-10-20T14:32:39Z |
| Modified | 2026-10-20T14:32:39Z |
| Reviewed by GitHub | 2026-10-20T14:32:39Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| RubyGems | crass | introduced 0, fixed 1.0.7 |  |

## Details

##### Impact

Crass converts CSS scientific notation number values with unbounded exponentiation before it clamps the result to `Float::MAX`. Applications that use Crass to parse attacker-controlled CSS strings can be forced to spend disproportionate CPU and memory parsing a tiny input, possibly resulting in a crash.

##### Patches

This is fixed in Crass 1.0.7.

##### Related

- https://github.com/rubysec/ruby-advisory-db/blob/master/gems/crass/GHSA-6wmf-3r64-vcwv.yml

## References

- WEB: <https://github.com/rgrove/crass/security/advisories/GHSA-6wmf-3r64-vcwv>
- PACKAGE: <https://github.com/rgrove/crass>
- WEB: <https://github.com/rgrove/crass/releases/tag/v1.0.7>
- WEB: <https://github.com/rubysec/ruby-advisory-db/blob/master/gems/crass/GHSA-6wmf-3r64-vcwv.yml>
- WEB: <https://rubygems.org/gems/crass/versions/1.0.7>
