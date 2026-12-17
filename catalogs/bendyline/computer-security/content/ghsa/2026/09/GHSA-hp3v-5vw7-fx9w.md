---
id: "ghsa-hp3v-5vw7-fx9w"
title: "GHSA-hp3v-5vw7-fx9w: RestrictedPython vulnerable to sandbox escape via string.Formatter field resolution"
aliases:
  - "GHSA-hp3v-5vw7-fx9w"
  - "CVE-2026-76825"
order: 79739082
ghsa:
  id: "GHSA-hp3v-5vw7-fx9w"
  severity: "HIGH"
  published: "2026-09-17T16:30:22Z"
  modified: "2026-09-17T16:30:22Z"
  ecosystems:
    - "PyPI"
  packages:
    - "RestrictedPython"
  cwes:
    - "CWE-200"
    - "CWE-470"
    - "CWE-680"
    - "CWE-693"
---

# GHSA-hp3v-5vw7-fx9w: RestrictedPython vulnerable to sandbox escape via string.Formatter field resolution

| Field | Value |
| --- | --- |
| Advisory | GHSA-hp3v-5vw7-fx9w |
| Aliases | CVE-2026-76825 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:H/UI:R/S:C/C:H/I:H/A:H` |
| Weaknesses | [CWE-200](https://cwe.mitre.org/data/definitions/200.html), [CWE-470](https://cwe.mitre.org/data/definitions/470.html), [CWE-680](https://cwe.mitre.org/data/definitions/680.html), [CWE-693](https://cwe.mitre.org/data/definitions/693.html) |
| Published | 2026-09-17T16:30:22Z |
| Modified | 2026-09-17T16:30:22Z |
| Reviewed by GitHub | 2026-09-17T16:30:22Z |
| Published by NVD | 2026-09-16T15:17:46Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | RestrictedPython | introduced 0, fixed 8.4 |  |

## Details

##### Impact
RestrictedPython could allow a sandbox escape when a policy exposes the standard library `string` module, or otherwise exposes `string.Formatter`, to restricted code.

`string.Formatter` field resolution methods such as `get_field` can perform attribute and item traversal internally and return live object references. This can bypass RestrictedPython's normal attribute guards and may allow access to sensitive objects such as function globals, builtins, file access, or code execution primitives.

Users are impacted if they run untrusted code with RestrictedPython and expose `string.Formatter`, directly or indirectly, for example through a custom import policy or globals.

##### Patches
The problem has been patched by blocking access to `string.Formatter` and unsafe `string.Formatter` traversal methods in `safer_getattr`.

Users should upgrade to the patched release once available. Affected and patched version numbers should be filled in when the release is published.

##### Workarounds
Do not expose the standard library `string` module or `string.Formatter` to restricted code.

If a custom import hook is used, deny imports of `string` or provide only a restricted wrapper that does not expose `Formatter`. If custom globals are supplied, ensure neither `string.Formatter` nor `Formatter` instances are available to restricted code.

## References

- WEB: <https://github.com/zopefoundation/RestrictedPython/security/advisories/GHSA-hp3v-5vw7-fx9w>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-76825>
- WEB: <https://github.com/zopefoundation/RestrictedPython/commit/3b47440070b91f8807c2b2998aca99e94783639a>
- PACKAGE: <https://github.com/zopefoundation/RestrictedPython>
- WEB: <https://github.com/zopefoundation/RestrictedPython/releases/tag/8.4>
