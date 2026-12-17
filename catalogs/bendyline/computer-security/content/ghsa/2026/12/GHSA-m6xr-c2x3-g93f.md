---
id: "ghsa-m6xr-c2x3-g93f"
title: "GHSA-m6xr-c2x3-g93f: Malicious code in mrbios (PyPI)"
aliases:
  - "GHSA-m6xr-c2x3-g93f"
order: 79738797
ghsa:
  id: "GHSA-m6xr-c2x3-g93f"
  severity: "HIGH"
  published: "2026-12-02T21:05:44Z"
  modified: "2026-12-02T21:05:44Z"
  ecosystems:
    - "PyPI"
  packages:
    - "mrbios"
  cwes:
    - "CWE-506"
---

# GHSA-m6xr-c2x3-g93f: Malicious code in mrbios (PyPI)

| Field | Value |
| --- | --- |
| Advisory | GHSA-m6xr-c2x3-g93f |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:A/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-506](https://cwe.mitre.org/data/definitions/506.html) |
| Published | 2026-12-02T21:05:44Z |
| Modified | 2026-12-02T21:05:44Z |
| Reviewed by GitHub | 2026-12-02T21:05:44Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | mrbios | versions 0.1.1 |  |
| PyPI | mrbios | versions 0.1.2 |  |

## Details

Part of the "Hades" wave of the Shai-Hulud supply-chain campaign. On 2026-06-08, malicious phantom releases of mrbios were published to PyPI using stolen credentials. The package executes a bundled JavaScript payload (via the Bun runtime) on import that harvests and exfiltrates credentials and attempts self-propagation. This entry is a summary; behavior may not be fully characterized here. See the linked references for detailed analysis and indicators of compromise.

## References

- PACKAGE: <https://github.com/Nanguage/mrbios>
- WEB: <https://github.com/pypa/advisory-database/tree/main/vulns/mrbios/PYSEC-2026-594.yaml>
- WEB: <https://inspector.pypi.io/project/mrbios/0.1.2/packages/57/fb/c33c8829af52faa727d93f68688a53322e10e5f617c6b26f86f9c9ad35b9/mrbios-0.1.2-py3-none-any.whl//mrbios-setup.pth>
- WEB: <https://www.endorlabs.com/learn/shai-hulud-hades-wave-hits-six-pypi-bioinformatics-packages>
- WEB: <https://www.stepsecurity.io/blog/the-hades-campaign-pypi-packages>

## Additional data

- **aliases**: (none)
