---
id: "ghsa-hr73-3gpv-hh6q"
title: "GHSA-hr73-3gpv-hh6q: Steeltoe.Discovery.Eureka: malformed enum/bool/timestamp field aborts entire registry fetch (DoS)"
aliases:
  - "GHSA-hr73-3gpv-hh6q"
  - "CVE-2026-81515"
order: 79739082
ghsa:
  id: "GHSA-hr73-3gpv-hh6q"
  severity: "HIGH"
  published: "2026-09-17T20:30:45Z"
  modified: "2026-09-17T20:30:46Z"
  ecosystems:
    - "NuGet"
  packages:
    - "Steeltoe.Discovery.Eureka"
  cwes:
    - "CWE-755"
---

# GHSA-hr73-3gpv-hh6q: Steeltoe.Discovery.Eureka: malformed enum/bool/timestamp field aborts entire registry fetch (DoS)

| Field | Value |
| --- | --- |
| Advisory | GHSA-hr73-3gpv-hh6q |
| Aliases | CVE-2026-81515 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-755](https://cwe.mitre.org/data/definitions/755.html) |
| Published | 2026-09-17T20:30:45Z |
| Modified | 2026-09-17T20:30:46Z |
| Reviewed by GitHub | 2026-09-17T20:30:45Z |
| Published by NVD | 2026-09-17T16:17:46Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | Steeltoe.Discovery.Eureka | introduced 4.0.0, fixed 4.3.0 | \<= 4.2.0 |

## Details

#### Summary

Steeltoe's Eureka discovery client deserializes the registry response as a single unit. If any registered instance contains a field value that cannot be parsed (for example, an unrecognized `actionType`, a non-boolean value for `isCoordinatingDiscoveryServer`, or a non-numeric timestamp), deserialization of the entire registry fails. All Steeltoe Eureka clients connected to that registry then receive an empty or stale instance list until the malformed registration is removed.

This is a related but distinct issue from [CVE-2026-50196](https://github.com/advisories/GHSA-j8ph-6fxj-g533), which addressed only the `DataCenterInfo.name` field.

#### Impact

Any principal that can register or update a service instance in the Eureka registry can trigger a service-discovery outage for all Steeltoe applications connected to the same registry. The outage persists until the offending registration is removed.

#### Affected configuration

* Application uses `EurekaDiscoveryClient` (any deployment, including self-hosted Eureka).
* The registry contains at least one service instance with an unrecognized value in a field such as `actionType`, `status`, `isCoordinatingDiscoveryServer`, or timestamp fields.
* Mixed-platform environments — for example, Java or Spring services co-existing in the same Eureka registry — are more likely to encounter this condition.

#### Mitigations

If an immediate upgrade is not possible:

* Audit the Eureka registry for registrations containing non-standard field values, particularly those originating from non-.NET clients.
* Restrict write access to the Eureka registration API to trusted services.

## References

- WEB: <https://github.com/SteeltoeOSS/security-advisories/security/advisories/GHSA-hr73-3gpv-hh6q>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-81515>
- WEB: <https://github.com/SteeltoeOSS/Steeltoe/commit/bc1c3763aacc1fee82ef9932f338ec08dcb00432>
- WEB: <https://github.com/SteeltoeOSS/Steeltoe/releases/tag/4.3.0>
- PACKAGE: <https://github.com/SteeltoeOSS/security-advisories>
- ADVISORY: <https://github.com/advisories/GHSA-j8ph-6fxj-g533>
