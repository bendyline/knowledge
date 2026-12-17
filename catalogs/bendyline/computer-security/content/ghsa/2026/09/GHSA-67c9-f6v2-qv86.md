---
id: "ghsa-67c9-f6v2-qv86"
title: "GHSA-67c9-f6v2-qv86: Steeltoe.Discovery.Consul: malformed 'secure' metadata aborts service instance lookup (DoS)"
aliases:
  - "GHSA-67c9-f6v2-qv86"
  - "CVE-2026-81516"
order: 79739082
ghsa:
  id: "GHSA-67c9-f6v2-qv86"
  severity: "HIGH"
  published: "2026-09-17T20:30:54Z"
  modified: "2026-09-17T20:30:54Z"
  ecosystems:
    - "NuGet"
  packages:
    - "Steeltoe.Discovery.Consul"
  cwes:
    - "CWE-755"
---

# GHSA-67c9-f6v2-qv86: Steeltoe.Discovery.Consul: malformed 'secure' metadata aborts service instance lookup (DoS)

| Field | Value |
| --- | --- |
| Advisory | GHSA-67c9-f6v2-qv86 |
| Aliases | CVE-2026-81516 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-755](https://cwe.mitre.org/data/definitions/755.html) |
| Published | 2026-09-17T20:30:54Z |
| Modified | 2026-09-17T20:30:54Z |
| Reviewed by GitHub | 2026-09-17T20:30:54Z |
| Published by NVD | 2026-09-17T16:17:46Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | Steeltoe.Discovery.Consul | introduced 4.0.0, fixed 4.3.0 | \<= 4.2.0 |

## Details

#### Summary

Steeltoe's Consul discovery client parses the `secure` metadata field on each registered service instance using `bool.Parse`, which throws on any value other than `true` or `false`. A single service instance registered with a malformed `secure` value (for example `yes` or `1`) aborts construction of the entire instance list for that service, making the service undiscoverable. When `GetAllInstancesAsync` is used, one malformed instance in any service can abort enumeration across all services.
This is the same "one malformed field aborts the whole batch" availability class as [CVE-2026-50196](https://github.com/advisories/GHSA-j8ph-6fxj-g533), but affecting the Consul discovery client.

#### Impact

Any principal that can register a service in the Consul catalog can trigger a service-discovery outage for all Steeltoe applications resolving that service. The outage affects all instances of the targeted service — not just the malformed one — and persists until the offending registration is removed.

#### Affected configuration

- Application uses `ConsulDiscoveryClient` (any deployment).
- The Consul catalog contains at least one service instance with a `secure` metadata value that is not `true` or `false`.
- Mixed-platform environments where non-.NET clients register services with non-standard metadata values are more likely to encounter this condition.

#### Mitigations

If an immediate upgrade is not possible:

- Audit the Consul catalog for service registrations with non-standard `secure` metadata values.
- Restrict write access to the Consul service registration API to trusted services.

## References

- WEB: <https://github.com/SteeltoeOSS/security-advisories/security/advisories/GHSA-67c9-f6v2-qv86>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-81516>
- WEB: <https://github.com/SteeltoeOSS/Steeltoe/commit/028569c4f4f0e9e393e3c22a4fa5d07987dd8673>
- WEB: <https://github.com/SteeltoeOSS/Steeltoe/releases/tag/4.3.0>
- PACKAGE: <https://github.com/SteeltoeOSS/security-advisories>
