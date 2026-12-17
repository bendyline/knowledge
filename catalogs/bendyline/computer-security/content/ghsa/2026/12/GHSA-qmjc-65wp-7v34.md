---
id: "ghsa-qmjc-65wp-7v34"
title: "GHSA-qmjc-65wp-7v34: Malicious code in magique (PyPI)"
aliases:
  - "GHSA-qmjc-65wp-7v34"
order: 79738797
ghsa:
  id: "GHSA-qmjc-65wp-7v34"
  severity: "HIGH"
  published: "2026-12-02T20:48:19Z"
  modified: "2026-12-02T20:48:19Z"
  ecosystems:
    - "PyPI"
  packages:
    - "magique"
  cwes:
    - "CWE-506"
---

# GHSA-qmjc-65wp-7v34: Malicious code in magique (PyPI)

| Field | Value |
| --- | --- |
| Advisory | GHSA-qmjc-65wp-7v34 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:A/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-506](https://cwe.mitre.org/data/definitions/506.html) |
| Published | 2026-12-02T20:48:19Z |
| Modified | 2026-12-02T20:48:19Z |
| Reviewed by GitHub | 2026-12-02T20:48:19Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | magique | versions 0.6.8 |  |
| PyPI | magique | versions 0.6.9 |  |

## Details

Part of the "Hades" wave of the Shai-Hulud supply-chain campaign. On 2026-06-08, malicious phantom releases of magique were published to PyPI using stolen credentials. The package executes a bundled JavaScript payload (via the Bun runtime) on import that harvests and exfiltrates credentials and attempts self-propagation. This entry is a summary; behavior may not be fully characterized here. See the linked references for detailed analysis and indicators of compromise.

## References

- PACKAGE: <https://github.com/Schtinguerch/magique>
- WEB: <https://github.com/pypa/advisory-database/tree/main/vulns/magique/PYSEC-2026-592.yaml>
- WEB: <https://inspector.pypi.io/project/magique/0.6.9/packages/fb/cf/376a097f8893ac5c63e3d067b233bf16de9e3c980d8da0ac887a5619b297/magique-0.6.9-py3-none-any.whl//magique-setup.pth>
- WEB: <https://www.endorlabs.com/learn/shai-hulud-hades-wave-hits-six-pypi-bioinformatics-packages>
- WEB: <https://www.stepsecurity.io/blog/the-hades-campaign-pypi-packages>

## Additional data

- **aliases**: (none)
