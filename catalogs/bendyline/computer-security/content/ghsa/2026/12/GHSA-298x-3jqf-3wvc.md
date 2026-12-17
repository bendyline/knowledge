---
id: "ghsa-298x-3jqf-3wvc"
title: "GHSA-298x-3jqf-3wvc: Malicious code in magique-ai (PyPI)"
aliases:
  - "GHSA-298x-3jqf-3wvc"
order: 79738797
ghsa:
  id: "GHSA-298x-3jqf-3wvc"
  severity: "HIGH"
  published: "2026-12-02T21:04:40Z"
  modified: "2026-12-02T21:04:40Z"
  ecosystems:
    - "PyPI"
  packages:
    - "magique-ai"
  cwes:
    - "CWE-506"
---

# GHSA-298x-3jqf-3wvc: Malicious code in magique-ai (PyPI)

| Field | Value |
| --- | --- |
| Advisory | GHSA-298x-3jqf-3wvc |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:A/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-506](https://cwe.mitre.org/data/definitions/506.html) |
| Published | 2026-12-02T21:04:40Z |
| Modified | 2026-12-02T21:04:40Z |
| Reviewed by GitHub | 2026-12-02T21:04:40Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | magique-ai | versions 0.4.4 |  |
| PyPI | magique-ai | versions 0.4.5 |  |

## Details

Part of the "Hades" wave of the Shai-Hulud supply-chain campaign. On 2026-06-08, malicious phantom releases of magique-ai were published to PyPI using stolen credentials. The package executes a bundled JavaScript payload (via the Bun runtime) on import that harvests and exfiltrates credentials and attempts self-propagation. This entry is a summary; behavior may not be fully
characterized here. See the linked references for detailed analysis and indicators of compromise.

## References

- WEB: <https://github.com/pypa/advisory-database/tree/main/vulns/magique-ai/PYSEC-2026-593.yaml>
- WEB: <https://inspector.pypi.io/project/magique-ai/0.4.5/packages/33/51/f36b85977bd09b12a88aff94531b608659312497c8856b73353603f11405/magique_ai-0.4.5-py3-none-any.whl//magique_ai-setup.pth>
- WEB: <https://www.endorlabs.com/learn/shai-hulud-hades-wave-hits-six-pypi-bioinformatics-packages>
- WEB: <https://www.stepsecurity.io/blog/the-hades-campaign-pypi-packages>

## Additional data

- **aliases**: (none)
