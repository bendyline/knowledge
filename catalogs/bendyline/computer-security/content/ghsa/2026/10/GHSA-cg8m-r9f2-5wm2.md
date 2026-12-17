---
id: "ghsa-cg8m-r9f2-5wm2"
title: "GHSA-cg8m-r9f2-5wm2: Black: GitHub Action installs unvalidated required-version from pyproject.toml"
aliases:
  - "GHSA-cg8m-r9f2-5wm2"
  - "CVE-2026-114134"
order: 79738977
ghsa:
  id: "GHSA-cg8m-r9f2-5wm2"
  severity: "HIGH"
  published: "2026-10-22T16:18:57Z"
  modified: "2026-10-22T16:18:57Z"
  ecosystems:
    - "PyPI"
  packages:
    - "black"
  cwes:
    - "CWE-829"
---

# GHSA-cg8m-r9f2-5wm2: Black: GitHub Action installs unvalidated required-version from pyproject.toml

| Field | Value |
| --- | --- |
| Advisory | GHSA-cg8m-r9f2-5wm2 |
| Aliases | CVE-2026-114134 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-829](https://cwe.mitre.org/data/definitions/829.html) |
| Published | 2026-10-22T16:18:57Z |
| Modified | 2026-10-22T16:18:57Z |
| Reviewed by GitHub | 2026-10-22T16:18:57Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | black | introduced 0, fixed 26.10.1 |  |

## Details

##### Summary

The GitHub Action bundled with Black can read the version from `tool.black.required-version` if `use_pyproject` is set to True. This version is not validated and therefore can be used to execute untrusted code in the context of a victim's repository.

##### Details

This is similar to the previous CVE-2026-31900. The value in `tool.black.required-version` is accepted as the version to be installed by the action without validation.

##### Proof of concept

Reproduction requires a victim to use Black's GitHub Action with `use_pyproject: true`. The attacker would then issue a PR to the victim's repository with `pyproject.toml` edited so that Black points to a malicious repository.

##### Impact

This is a remote code execution vulnerability impacting users using the GitHub Action bundled with psf/black and using the `use_pyproject: true` setting.

## References

- WEB: <https://github.com/psf/black/security/advisories/GHSA-cg8m-r9f2-5wm2>
- WEB: <https://github.com/psf/black/pull/5510>
- WEB: <https://github.com/psf/black/commit/ac1f71563aeccf73cf13ece00f231d9d6c66a514>
- PACKAGE: <https://github.com/psf/black>
- WEB: <https://github.com/psf/black/releases/tag/26.10.1>
