---
id: "ghsa-rm89-rhwj-9j92"
title: "GHSA-rm89-rhwj-9j92: Kiota: Code injection through doc-comment delimiter reformation in Kiota Java and PHP generators"
aliases:
  - "GHSA-rm89-rhwj-9j92"
  - "CVE-2026-105796"
order: 79738993
ghsa:
  id: "GHSA-rm89-rhwj-9j92"
  severity: "HIGH"
  published: "2026-10-06T15:36:00Z"
  modified: "2026-10-06T15:36:00Z"
  ecosystems:
    - "NuGet"
  packages:
    - "Microsoft.OpenApi.Kiota"
    - "Microsoft.OpenApi.Kiota.Builder"
  cwes:
    - "CWE-94"
---

# GHSA-rm89-rhwj-9j92: Kiota: Code injection through doc-comment delimiter reformation in Kiota Java and PHP generators

| Field | Value |
| --- | --- |
| Advisory | GHSA-rm89-rhwj-9j92 |
| Aliases | CVE-2026-105796 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-94](https://cwe.mitre.org/data/definitions/94.html) |
| Published | 2026-10-06T15:36:00Z |
| Modified | 2026-10-06T15:36:00Z |
| Reviewed by GitHub | 2026-10-06T15:36:00Z |
| Published by NVD | 2026-10-06T15:17:16Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | Microsoft.OpenApi.Kiota | introduced 0.5.0, fixed 1.35.0 |  |
| NuGet | Microsoft.OpenApi.Kiota.Builder | introduced 0.5.0, fixed 1.35.0 |  |

## Details

##### Impact

An attacker who controls or tampers with an OpenAPI description can cause Kiota to emit attacker-controlled Java or PHP source outside a generated documentation comment. The affected sanitizers remove comment terminators rather than neutralizing them, allowing a terminator to reform from overlapping characters or from subsequent normalization. The Java sanitizer also removes non-ASCII characters after removing terminators, which can create a new terminator.

Exploitation requires a developer or build pipeline to generate a client from the malicious description and subsequently compile and load the Java output, or load the PHP output. Code executes in the consuming application's or build environment's security context, not merely because Kiota reads the description.

##### Affected versions

The affected NuGet packages are `Microsoft.OpenApi.Kiota` and `Microsoft.OpenApi.Kiota.Builder`. The Java normalization-order defect was introduced in version 0.5.0 and remains present through version 1.34.1, including the separate 1.29.1 security-backport release. The PHP delimiter-reformation variant is also present in version 1.34.1 and 1.29.1. Version 1.35.0 fixes both variants.

The package version range below reflects the Java defect; it does not assert that PHP generation existed in every version in that range.

##### Patches

Upgrade to Kiota 1.35.0 or later and regenerate affected clients. The fix neutralizes block-comment delimiters instead of deleting them, and performs Java delimiter neutralization after non-ASCII normalization.

- Fix: https://github.com/microsoft/kiota/pull/8017
- Fixed release: https://github.com/microsoft/kiota/releases/tag/v1.35.0

##### Workarounds

Until upgrading, generate clients only from trusted, integrity-protected OpenAPI descriptions. Review generated Java and PHP source before compiling, loading, or deploying it. Restrict the privileges and secrets available to generation and build environments.

##### Related advisories

This is distinct from PHP double-quoted string interpolation (GHSA-jqwh-526h-c92j) and C# XML documentation newline breakout (GHSA-3hrf-2gc2-mx32). Those fixes do not address Java/PHP block-comment delimiter reformation.

## References

- WEB: <https://github.com/microsoft/kiota/security/advisories/GHSA-rm89-rhwj-9j92>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-105796>
- WEB: <https://github.com/microsoft/kiota/pull/8017>
- WEB: <https://github.com/microsoft/kiota/commit/68f33b865be9273464a6efbbe17379760e51f1a4>
- PACKAGE: <https://github.com/microsoft/kiota>
- WEB: <https://github.com/microsoft/kiota/releases/tag/v1.35.0>
