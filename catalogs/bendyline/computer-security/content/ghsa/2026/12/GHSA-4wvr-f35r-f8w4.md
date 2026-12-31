---
id: "ghsa-4wvr-f35r-f8w4"
title: "GHSA-4wvr-f35r-f8w4: OpenClaw : message.action could trust spoofed requester provenance"
aliases:
  - "GHSA-4wvr-f35r-f8w4"
  - "CVE-2026-100579"
order: 79738777
ghsa:
  id: "GHSA-4wvr-f35r-f8w4"
  severity: "HIGH"
  published: "2026-12-22T22:44:44Z"
  modified: "2026-12-22T22:44:45Z"
  ecosystems:
    - "npm"
  packages:
    - "openclaw"
  cwes:
    - "CWE-639"
    - "CWE-863"
---

# GHSA-4wvr-f35r-f8w4: OpenClaw : message.action could trust spoofed requester provenance

| Field | Value |
| --- | --- |
| Advisory | GHSA-4wvr-f35r-f8w4 |
| Aliases | CVE-2026-100579 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:L/I:H/A:L` |
| Weaknesses | [CWE-639](https://cwe.mitre.org/data/definitions/639.html), [CWE-863](https://cwe.mitre.org/data/definitions/863.html) |
| Published | 2026-12-22T22:44:44Z |
| Modified | 2026-12-22T22:44:45Z |
| Reviewed by GitHub | 2026-12-22T22:44:44Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | openclaw | introduced 0, fixed 2026.7.1 |  |

## Details

##### Summary

`message.action` could trust spoofed requester provenance. In affected versions, a write-scoped caller in an identity-bearing Gateway deployment could supply another sender's identifier to channel authorization checks.

This advisory is scoped to Gateway authentication modes that honor caller identity and narrower operator scopes. Shared-secret token and password callers are full trusted operators under OpenClaw's security model.

##### Impact

A write-scoped caller could invoke a channel action under spoofed requester identity and reach operations that the channel adapter would have denied to the real caller. Practical impact depends on the enabled channel, action, and target account permissions.

##### Patched Versions

The first stable patched version is `2026.7.1`.

##### Mitigations

upgrade to `openclaw@2026.7.1` or later. Before upgrading, restrict `message.action` access to administrators in identity-bearing deployments and disable sensitive channel actions that rely on requester identity.

## References

- WEB: <https://github.com/openclaw/openclaw/security/advisories/GHSA-4wvr-f35r-f8w4>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-100579>
- WEB: <https://github.com/openclaw/openclaw/pull/102031>
- WEB: <https://github.com/openclaw/openclaw/commit/e25fa79c5d1975dacb261ae7819e416702fea446>
- PACKAGE: <https://github.com/openclaw/openclaw>
- WEB: <https://github.com/openclaw/openclaw/releases/tag/v2026.7.1>
- WEB: <https://www.vulncheck.com/advisories/openclaw-before-2026.7.1-authentication-bypass-via-spoofed-requester>
