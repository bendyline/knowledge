---
id: "ghsa-p32v-8v8j-j534"
title: "GHSA-p32v-8v8j-j534: Refitter allows arbitrary code execution through unescaped OpenAPI content-type values"
aliases:
  - "GHSA-p32v-8v8j-j534"
  - "CVE-2026-63344"
order: 79738879
ghsa:
  id: "GHSA-p32v-8v8j-j534"
  severity: "CRITICAL"
  published: "2026-11-20T00:06:52Z"
  modified: "2026-11-20T00:06:52Z"
  ecosystems:
    - "NuGet"
  packages:
    - "Refitter"
  cwes:
    - "CWE-116"
    - "CWE-94"
---

# GHSA-p32v-8v8j-j534: Refitter allows arbitrary code execution through unescaped OpenAPI content-type values

| Field | Value |
| --- | --- |
| Advisory | GHSA-p32v-8v8j-j534 |
| Aliases | CVE-2026-63344 |
| GitHub severity | CRITICAL |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-116](https://cwe.mitre.org/data/definitions/116.html), [CWE-94](https://cwe.mitre.org/data/definitions/94.html) |
| Published | 2026-11-20T00:06:52Z |
| Modified | 2026-11-20T00:06:52Z |
| Reviewed by GitHub | 2026-11-20T00:06:52Z |
| Published by NVD | 2026-10-30T23:17:13Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | Refitter | introduced 0, fixed 2.1.2 |  |

## Details

##### Summary

Refitter emits the spec's content-type key (content map key in requestBody/responses) verbatim into a Refit `[Headers("Accept: <ct>", "Content-Type: <ct>")]` attribute string without escaping
`"`. A crafted value survives Refitter's default OpenAPI validation, breaks out of the attribute and
the enclosing interface + namespace, injects a top-level `file class` with a `[ModuleInitializer]`
method, and reopens so the file stays valid. .NET runs `[ModuleInitializer]` methods at assembly
load, so the attacker's code executes at application startup. Verified on Refitter 2.0.0 / .NET 8.

The malicious input is a content-type KEY such as: content: { 'application/<breakout>': {schema} }.
No `--skip-validation` is required.

##### PoC

`reproduce.sh` (+ `make_spec.py`) attached: generates with default validation, compiles into a
console app, runs it (Main does not touch the client), and shows a marker written at assembly load.

##### Impact

Code execution at assembly load (process startup) in any application that compiles a Refitter client
generated from an attacker-controlled or attacker-influenced OpenAPI description. Estimated Critical, e.g.
`CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` (the CNA sets the final score).

##### Suggested fix

Escape every spec-derived string before emitting it into a Refit attribute (escape `"`, `\`,
reject newlines) and validate characters. We recommend auditing all attribute emissions that embed
spec-derived values, using one shared encoder.
[reproduce.sh](https://github.com/user-attachments/files/29394848/reproduce.sh)
[maintainer-report.txt](https://github.com/user-attachments/files/29394851/maintainer-report.txt)
[make_spec.py](https://github.com/user-attachments/files/29394853/make_spec.py)

## References

- WEB: <https://github.com/christianhelle/refitter/security/advisories/GHSA-p32v-8v8j-j534>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-63344>
- WEB: <https://github.com/christianhelle/refitter/pull/1178>
- WEB: <https://github.com/christianhelle/refitter/commit/ab4d8e439d6f0ee82ad49ee15323978d70fe5a67>
- PACKAGE: <https://github.com/christianhelle/refitter>
- WEB: <https://github.com/christianhelle/refitter/releases/tag/2.1.2>
- WEB: <https://github.com/user-attachments/files/29394848/reproduce.sh>
- WEB: <https://github.com/user-attachments/files/29394851/maintainer-report.txt>
- WEB: <https://github.com/user-attachments/files/29394853/make_spec.py>
