---
id: "ghsa-jwjq-c2gw-w78m"
title: "GHSA-jwjq-c2gw-w78m: Malicious code in executor-engine (PyPI)"
aliases:
  - "GHSA-jwjq-c2gw-w78m"
order: 79738798
ghsa:
  id: "GHSA-jwjq-c2gw-w78m"
  severity: "HIGH"
  published: "2026-12-01T23:14:47Z"
  modified: "2026-12-01T23:14:47Z"
  ecosystems:
    - "PyPI"
  packages:
    - "executor-engine"
  cwes:
    - "CWE-506"
    - "CWE-509"
---

# GHSA-jwjq-c2gw-w78m: Malicious code in executor-engine (PyPI)

| Field | Value |
| --- | --- |
| Advisory | GHSA-jwjq-c2gw-w78m |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:A/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-506](https://cwe.mitre.org/data/definitions/506.html), [CWE-509](https://cwe.mitre.org/data/definitions/509.html) |
| Published | 2026-12-01T23:14:47Z |
| Modified | 2026-12-01T23:14:47Z |
| Reviewed by GitHub | 2026-12-01T23:14:47Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | executor-engine | versions 0.3.4 |  |
| PyPI | executor-engine | versions 0.3.5 |  |

## Details

Part of the "Hades" wave of the Shai-Hulud supply-chain campaign. On 2026-06-08, malicious phantom releases of executor-engine were published to PyPI using stolen credentials. The package executes a bundled JavaScript payload (via the Bun runtime) on import that harvests and exfiltrates credentials and attempts self-propagation. This entry is a summary; behavior may not be fully
characterized here. See the linked references for detailed analysis and indicators of compromise.

## References

- PACKAGE: <https://github.com/Nanguage/executor-engine>
- WEB: <https://github.com/pypa/advisory-database/tree/main/vulns/executor-engine/PYSEC-2026-589.yaml>
- WEB: <https://inspector.pypi.io/project/executor-engine/0.3.5/packages/e8/c5/ddb0a3baebdfd3a3a3e3f73dd1f851e94ee263a07720433adc68dc442058/executor_engine-0.3.5-py3-none-any.whl//executor_engine-setup.pth>
- WEB: <https://www.endorlabs.com/learn/shai-hulud-hades-wave-hits-six-pypi-bioinformatics-packages>
- WEB: <https://www.stepsecurity.io/blog/the-hades-campaign-pypi-packages>

## Additional data

- **aliases**: (none)
