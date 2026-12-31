---
id: "ghsa-fvj4-9rvp-wvfc"
title: "GHSA-fvj4-9rvp-wvfc: Duplicate Advisory: svglib allows unbounded recursive fragment expansion through internal <image> references"
aliases:
  - "GHSA-fvj4-9rvp-wvfc"
order: 79738872
ghsa:
  id: "GHSA-fvj4-9rvp-wvfc"
  severity: "HIGH"
  published: "2026-11-27T18:30:31Z"
  modified: "2026-12-22T18:37:30Z"
  withdrawn: "2026-12-22T18:37:30Z"
  ecosystems:
    - "PyPI"
  packages:
    - "svglib"
  cwes:
    - "CWE-674"
---

# GHSA-fvj4-9rvp-wvfc: Duplicate Advisory: svglib allows unbounded recursive fragment expansion through internal \<image\> references

> This advisory was withdrawn on 2026-12-22T18:37:30Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-fvj4-9rvp-wvfc |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-674](https://cwe.mitre.org/data/definitions/674.html) |
| Published | 2026-11-27T18:30:31Z |
| Modified | 2026-12-22T18:37:30Z |
| Withdrawn | 2026-12-22T18:37:30Z |
| Reviewed by GitHub | 2026-12-22T18:37:30Z |
| Published by NVD | 2026-11-27T16:18:07Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | svglib | introduced 0 | \< 2.5.0 |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-cmj4-5g24-pp37. This link is maintained to preserve external references.

#### Original Description
svglib before 2.5.0 contains a denial of service vulnerability in SvgRenderer.renderNode() that recursively renders internal  href fragment references without expansion limits or cycle detection. Attackers can supply crafted SVGs to svg2rlg() with nested groups referencing each other twice or self-referencing images to cause exponential resource consumption or RecursionError crashes.

## References

- WEB: <https://github.com/deeplook/svglib/security/advisories/GHSA-cmj4-5g24-pp37>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-137952>
- WEB: <https://github.com/deeplook/svglib/commit/be3c218c35845acb5ad88cca6352a85b0eaad00e>
- WEB: <https://github.com/deeplook/svglib/blob/f99f799e6ed5841e3a405d0536a0a79ed991331c/src/svglib/svglib.py#L1427-L1440>
- WEB: <https://github.com/deeplook/svglib/releases/tag/v2.5.0>
- WEB: <https://www.vulncheck.com/advisories/svglib-before-2.5.0-denial-of-service-via-recursive-image-fragment-references>

## Additional data

- **aliases**: (none)
