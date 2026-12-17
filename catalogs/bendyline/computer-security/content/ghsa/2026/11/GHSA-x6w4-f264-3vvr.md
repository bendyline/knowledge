---
id: "ghsa-x6w4-f264-3vvr"
title: "GHSA-x6w4-f264-3vvr: Refitter: Unrestricted OpenAPI references permit build-host SSRF and file inclusion"
aliases:
  - "GHSA-x6w4-f264-3vvr"
  - "CVE-2026-63184"
order: 79738879
ghsa:
  id: "GHSA-x6w4-f264-3vvr"
  severity: "HIGH"
  published: "2026-11-20T14:35:29Z"
  modified: "2026-11-20T14:35:29Z"
  ecosystems:
    - "NuGet"
  packages:
    - "Refitter"
  cwes:
    - "CWE-829"
    - "CWE-918"
---

# GHSA-x6w4-f264-3vvr: Refitter: Unrestricted OpenAPI references permit build-host SSRF and file inclusion

| Field | Value |
| --- | --- |
| Advisory | GHSA-x6w4-f264-3vvr |
| Aliases | CVE-2026-63184 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:L/A:N` |
| Weaknesses | [CWE-829](https://cwe.mitre.org/data/definitions/829.html), [CWE-918](https://cwe.mitre.org/data/definitions/918.html) |
| Published | 2026-11-20T14:35:29Z |
| Modified | 2026-11-20T14:35:29Z |
| Reviewed by GitHub | 2026-11-20T14:35:29Z |
| Published by NVD | 2026-10-30T22:16:58Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | Refitter | introduced 0, fixed 2.1.1 |  |

## Details

##### Summary

Refitter (the `refitter` dotnet tool, built on NJsonSchema for `$ref` resolution) fetches remote
`http(s)` URLs and reads local files (including absolute paths and `../` traversal outside the input
directory), inlining the referenced schema into the generated Refit interface/contracts. Running
`refitter <spec> --output Out.cs` on a spec whose `$ref` points at an attacker/internal URL or an
arbitrary local file yields SSRF, remote file inclusion, and local file inclusion. Verified on
Refitter 2.0.0.

##### Details

- `$ref: http://attacker-or-internal/evil.json#/...` -> build host fetches (SSRF) and inlines the
  remote schema (RFI); confirmed property `REMOTE_REFIT_PROP`.
- `$ref: /abs/path.json#/...` or `../../secret.json#/...` -> out-of-tree local file read + inlined
  (LFI); confirmed property `REFIT_LFI_MARKER`. Both absolute and relative traversal work.

No RCE: Refitter emits Refit interfaces with no baseUrl string literal (Refit sets the base address at
runtime), enum values use C# verbatim-string doubling, and string defaults are escaped. The chain
stops at SSRF + RFI + LFI.

The `$ref` resolution is performed by Refitter's NJsonSchema dependency, which Refitter ships and
invokes with these unsafe defaults.

##### PoC

`reproduce.sh` (+ `make_spec.py`, `listener.py`) attached: installs the .NET SDK + Refitter if needed,
confirms LFI (out-of-tree read), SSRF (listener hit during generation), and RFI (remote schema
inlined). Verified on 2.0.0.

##### Impact

Build-time SSRF (CWE-918) from the developer or CI host, disclosure of arbitrary local files
(CWE-22), and inclusion of untrusted remote content (CWE-829), from running Refitter on an
attacker-controlled or attacker-influenced OpenAPI description. No code execution. Estimated
Medium-High, e.g. `[reproduce.sh](https://github.com/user-attachments/files/29395269/reproduce.sh)` (the CNA sets the final score).

##### Suggested fix

Don't resolve remote `$ref`s by default (opt-in + host allowlist); confine local `$ref` resolution to
the input directory tree (reject absolute paths and `../` escapes). Apply at all nesting levels.
Coordinate with NJsonSchema, where the resolver lives.
[maintainer-report.txt](https://github.com/user-attachments/files/29395271/maintainer-report.txt)
[advisory.md](https://github.com/user-attachments/files/29395272/advisory.md)
[reproduce.sh](https://github.com/user-attachments/files/29395283/reproduce.sh)
[maintainer-report.txt](https://github.com/user-attachments/files/29395284/maintainer-report.txt)
[advisory.md](https://github.com/user-attachments/files/29395285/advisory.md)
[listener.py](https://github.com/user-attachments/files/29395286/listener.py)
[make_spec.py](https://github.com/user-attachments/files/29395288/make_spec.py)

## References

- WEB: <https://github.com/christianhelle/refitter/security/advisories/GHSA-x6w4-f264-3vvr>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-63184>
- WEB: <https://github.com/christianhelle/refitter/pull/1173>
- WEB: <https://github.com/christianhelle/refitter/commit/6ad20a3803561225100b0a4bb6b12f947d23db7b>
- PACKAGE: <https://github.com/christianhelle/refitter>
- WEB: <https://github.com/christianhelle/refitter/releases/tag/2.1.1>
- WEB: <https://github.com/user-attachments/files/29395269/reproduce.sh>
- WEB: <https://github.com/user-attachments/files/29395271/maintainer-report.txt>
- WEB: <https://github.com/user-attachments/files/29395272/advisory.md>
- WEB: <https://github.com/user-attachments/files/29395283/reproduce.sh>
- WEB: <https://github.com/user-attachments/files/29395284/maintainer-report.txt>
- WEB: <https://github.com/user-attachments/files/29395285/advisory.md>
- WEB: <https://github.com/user-attachments/files/29395286/listener.py>
- WEB: <https://github.com/user-attachments/files/29395288/make_spec.py>
