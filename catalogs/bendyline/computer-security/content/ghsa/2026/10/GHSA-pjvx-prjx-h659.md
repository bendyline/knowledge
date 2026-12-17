---
id: "ghsa-pjvx-prjx-h659"
title: "GHSA-pjvx-prjx-h659: nbconvert: Arbitrary file write through path traversal in cell output filenames when exporting to md, latex, rst and asciidoc"
aliases:
  - "GHSA-pjvx-prjx-h659"
  - "CVE-2026-114140"
order: 79738977
ghsa:
  id: "GHSA-pjvx-prjx-h659"
  severity: "HIGH"
  published: "2026-10-22T16:23:28Z"
  modified: "2026-10-22T16:23:28Z"
  ecosystems:
    - "PyPI"
  packages:
    - "nbconvert"
  cwes:
    - "CWE-22"
---

# GHSA-pjvx-prjx-h659: nbconvert: Arbitrary file write through path traversal in cell output filenames when exporting to md, latex, rst and asciidoc

| Field | Value |
| --- | --- |
| Advisory | GHSA-pjvx-prjx-h659 |
| Aliases | CVE-2026-114140 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:L/UI:A/VC:H/VI:H/VA:H/SC:H/SI:H/SA:H` |
| Weaknesses | [CWE-22](https://cwe.mitre.org/data/definitions/22.html) |
| Published | 2026-10-22T16:23:28Z |
| Modified | 2026-10-22T16:23:28Z |
| Reviewed by GitHub | 2026-10-22T16:23:28Z |
| Published by NVD | 2026-10-21T21:17:56Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | nbconvert | introduced 5.4.0, fixed 7.17.2 | \<= 7.17.1 |

## Details

##### Summary

nbconvert <= v7.17.1 has an arbitrary file write vulnerability due to a path traversal in ipynb cell output metadata, more specifically on the filename attribute.

Vulnerable converters : `--to markdown`, `--to latex`, `--to rst`, `--to asciidoc`.

In `ExtractOutputPreprocessor`, `extractoutput.py:116-119` joins attacker-controlled  `path` to `output_files_dir` with no canonicalization check, enabling arbitrary file write.

This is a sibling vulnerability of https://github.com/advisories/GHSA-4c99-qj7h-p3vg.

##### Impact

If a victim runs nbconvert on a malicious ipynb file, it can create some files with arbitrary data in arbitrary locations, i.e. override authorized_keys.

Note that running the cell with jupyter overrides the output, so it would "clean up" malicious cells.

##### PoC

In a ipynb file:

```json

"cells": [{
        "cell_type": "code", "id": "abc123", "execution_count": 1,
        "metadata": {}, "source": "# PoC",
        "outputs": [{
            "output_type": "display_data",
            "metadata": {
                "filename": "../../../tmp/PWNED.png"  # ← traverses outside output_dir
            },
            "data": {
                # minimal valid PNG (1×1 pixel)
                "image/png": "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
            }
        }]
    }]

```


##### Patches

Fixed in 
- https://github.com/jupyter/nbconvert/commit/ce4bd99aec31d81d759fa8eeb8643179392ec66f
- [7.17.2](https://github.com/jupyter/nbconvert/releases/tag/v7.17.2)

## References

- WEB: <https://github.com/jupyter/nbconvert/security/advisories/GHSA-pjvx-prjx-h659>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-114140>
- WEB: <https://github.com/jupyter/nbconvert/commit/ce4bd99aec31d81d759fa8eeb8643179392ec66f>
- PACKAGE: <https://github.com/jupyter/nbconvert>
- WEB: <https://github.com/jupyter/nbconvert/releases/tag/v7.17.2>
