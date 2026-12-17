---
id: "ghsa-2cv2-jjxv-85fg"
title: "GHSA-2cv2-jjxv-85fg: Malicious code in funcdesc (PyPI)"
aliases:
  - "GHSA-2cv2-jjxv-85fg"
order: 79738798
ghsa:
  id: "GHSA-2cv2-jjxv-85fg"
  severity: "HIGH"
  published: "2026-12-01T23:10:06Z"
  modified: "2026-12-01T23:10:06Z"
  ecosystems:
    - "PyPI"
  packages:
    - "funcdesc"
  cwes:
    - "CWE-506"
    - "CWE-509"
---

# GHSA-2cv2-jjxv-85fg: Malicious code in funcdesc (PyPI)

| Field | Value |
| --- | --- |
| Advisory | GHSA-2cv2-jjxv-85fg |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:A/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-506](https://cwe.mitre.org/data/definitions/506.html), [CWE-509](https://cwe.mitre.org/data/definitions/509.html) |
| Published | 2026-12-01T23:10:06Z |
| Modified | 2026-12-01T23:10:06Z |
| Reviewed by GitHub | 2026-12-01T23:10:06Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | funcdesc | versions 0.2.2 |  |
| PyPI | funcdesc | versions 0.2.3 |  |

## Details

Part of the "Hades" wave of the Shai-Hulud supply-chain campaign. On 2026-06-08, malicious phantom releases of funcdesc were published to PyPI using stolen credentials. The package executes a bundled JavaScript payload (via the Bun runtime) on import that harvests and exfiltrates credentials and attempts self-propagation. This entry is a summary; behavior may not be fully characterized here. See the linked references for detailed analysis and indicators of compromise.

## References

- PACKAGE: <https://github.com/Nanguage/funcdesc>
- WEB: <https://github.com/pypa/advisory-database/tree/main/vulns/funcdesc/PYSEC-2026-591.yaml>
- WEB: <https://inspector.pypi.io/project/funcdesc/0.2.3/packages/ee/07/a3a5d522d90245b00ba11d6f40608c46ce63b4dad69e51f1a197323c4053/funcdesc-0.2.3-py3-none-any.whl//funcdesc-setup.pth>
- WEB: <https://www.endorlabs.com/learn/shai-hulud-hades-wave-hits-six-pypi-bioinformatics-packages>
- WEB: <https://www.stepsecurity.io/blog/the-hades-campaign-pypi-packages>

## Additional data

- **aliases**: (none)
