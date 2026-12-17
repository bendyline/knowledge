---
id: "ghsa-m4w4-3r8h-jw98"
title: "GHSA-m4w4-3r8h-jw98: Agno: Arbitrary code execution via `eval()` on `field_type` in `FunctionCall`"
aliases:
  - "GHSA-m4w4-3r8h-jw98"
  - "CVE-2026-35002"
order: 79738972
ghsa:
  id: "GHSA-m4w4-3r8h-jw98"
  severity: "CRITICAL"
  published: "2026-10-27T13:30:41Z"
  modified: "2026-10-27T13:30:42Z"
  ecosystems:
    - "PyPI"
  packages:
    - "agno"
  cwes:
    - "CWE-95"
---

# GHSA-m4w4-3r8h-jw98: Agno: Arbitrary code execution via \`eval()\` on \`field_type\` in \`FunctionCall\`

| Field | Value |
| --- | --- |
| Advisory | GHSA-m4w4-3r8h-jw98 |
| Aliases | CVE-2026-35002 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-95](https://cwe.mitre.org/data/definitions/95.html) |
| Published | 2026-10-27T13:30:41Z |
| Modified | 2026-10-27T13:30:42Z |
| Reviewed by GitHub | 2026-10-27T13:30:41Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | agno | introduced 0, fixed 2.3.24 |  |

## Details

##### Impact
Agno versions prior to 2.3.24 contain an arbitrary code execution vulnerability
in the model execution component. The `field_type` parameter on a `FunctionCall`
input field was passed to Python's built-in `eval()`, allowing an attacker who
could influence that value to execute arbitrary Python code in the Agno process.

This is a code injection flaw (CWE-95) with full impact to confidentiality,
integrity, and availability. CVSS 3.1 score: 9.3 (Critical).

Any deployment that exposes Agno to user-influenced FunctionCall inputs
(for example via an API, web UI, or untrusted tool/model output) is affected.

##### Patches
Fixed in **Agno 2.3.24**.

The unsafe `eval()` call was replaced with a fixed `type_mapping` dictionary
lookup, and `field_type` is now validated as either a known string key or an
already-resolved `type` object before use. See commit
[cbf67552](https://github.com/agno-agi/agno/commit/cbf675521d4d2281925a051784a3b94172e56416)
(PR #5912).

All users should upgrade to 2.3.24 or later. The current release line (2.6.x)
includes the fix.

##### Workarounds
There is no safe workaround. Users who cannot upgrade should ensure no
untrusted input can reach the `field_type` parameter of `FunctionCall`
input fields, but upgrading is strongly preferred.

##### References
- Patch commit: https://github.com/agno-agi/agno/commit/cbf675521d4d2281925a051784a3b94172e56416
- Patch PR: https://github.com/agno-agi/agno/pull/5912
- CWE-95: https://cwe.mitre.org/data/definitions/95.html

## References

- WEB: <https://github.com/agno-agi/agno/security/advisories/GHSA-m4w4-3r8h-jw98>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-35002>
- WEB: <https://github.com/agno-agi/agno/commit/cbf675521d4d2281925a051784a3b94172e56416>
- PACKAGE: <https://github.com/agno-agi/agno>
- WEB: <https://github.com/agno-agi/agno/releases/tag/v2.3.24>
- WEB: <https://github.com/pypa/advisory-database/tree/main/vulns/agno/PYSEC-2026-256.yaml>
- WEB: <https://pypi.org/project/agno>
- WEB: <https://www.vulncheck.com/advisories/agno-field-type-eval-injection-arbitrary-code-execution>
