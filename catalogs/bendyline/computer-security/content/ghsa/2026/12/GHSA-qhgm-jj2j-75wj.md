---
id: "ghsa-qhgm-jj2j-75wj"
title: "GHSA-qhgm-jj2j-75wj: React Router: Prototype Pollution via Vendored turbo-stream Deserializer"
aliases:
  - "GHSA-qhgm-jj2j-75wj"
  - "CVE-2026-139996"
order: 79738798
ghsa:
  id: "GHSA-qhgm-jj2j-75wj"
  severity: "HIGH"
  published: "2026-12-01T02:36:18Z"
  modified: "2026-12-01T02:36:19Z"
  ecosystems:
    - "npm"
  packages:
    - "react-router"
  cwes:
    - "CWE-1321"
---

# GHSA-qhgm-jj2j-75wj: React Router: Prototype Pollution via Vendored turbo-stream Deserializer

| Field | Value |
| --- | --- |
| Advisory | GHSA-qhgm-jj2j-75wj |
| Aliases | CVE-2026-139996 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-1321](https://cwe.mitre.org/data/definitions/1321.html) |
| Published | 2026-12-01T02:36:18Z |
| Modified | 2026-12-01T02:36:19Z |
| Reviewed by GitHub | 2026-12-01T02:36:18Z |
| Published by NVD | 2026-11-30T21:17:31Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | react-router | introduced 7.0.0, fixed 7.18.5 |  |
| npm | react-router | introduced 8.0.0, fixed 8.5.1 |  |

## Details

A prototype pollution vulnerability in React Router’s data deserialization may allow attacker-controlled serialized data to interfere with application behavior, potentially compromising application integrity or availability.

**Affected Modes:** Framework.

Exploitation requires attacker influence over serialized data processed by the affected decoder.

## References

- WEB: <https://github.com/remix-run/react-router/security/advisories/GHSA-qhgm-jj2j-75wj>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-139996>
- WEB: <https://github.com/remix-run/react-router/commit/18e1fbd1f5323ec39f18a6de74ba15465d46f164>
- WEB: <https://github.com/remix-run/react-router/commit/d7223c082799207b07d0f4ac5c4b1cb2eb763fb4>
- PACKAGE: <https://github.com/remix-run/react-router>
- WEB: <https://github.com/remix-run/react-router/blob/main/CHANGELOG.md#v851>
- WEB: <https://github.com/remix-run/react-router/blob/v7/CHANGELOG.md#v7185>
- WEB: <https://github.com/remix-run/react-router/releases/tag/react-router@7.18.5>
- WEB: <https://github.com/remix-run/react-router/releases/tag/react-router@8.5.1>
