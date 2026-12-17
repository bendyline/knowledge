---
id: "ghsa-h7ww-273w-6cm8"
title: "GHSA-h7ww-273w-6cm8: Mistune: Path Traversal and XSS in Include directive"
aliases:
  - "GHSA-h7ww-273w-6cm8"
  - "CVE-2026-115355"
order: 79738976
ghsa:
  id: "GHSA-h7ww-273w-6cm8"
  severity: "HIGH"
  published: "2026-10-23T20:46:47Z"
  modified: "2026-10-23T20:46:48Z"
  ecosystems:
    - "PyPI"
  packages:
    - "mistune"
  cwes:
    - "CWE-22"
    - "CWE-79"
---

# GHSA-h7ww-273w-6cm8: Mistune: Path Traversal and XSS in Include directive

| Field | Value |
| --- | --- |
| Advisory | GHSA-h7ww-273w-6cm8 |
| Aliases | CVE-2026-115355 |
| GitHub severity | HIGH |
| Weaknesses | [CWE-22](https://cwe.mitre.org/data/definitions/22.html), [CWE-79](https://cwe.mitre.org/data/definitions/79.html) |
| Published | 2026-10-23T20:46:47Z |
| Modified | 2026-10-23T20:46:48Z |
| Reviewed by GitHub | 2026-10-23T20:46:47Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | mistune | introduced 0, fixed 3.3.0 | \<= 3.2.0 |

## Details

The Include directive in `src/mistune/directives/include.py` does not validate that the resolved file path stays within the source directory, allowing path traversal via `../` sequences to read arbitrary files.

Additionally, error messages and included file contents are rendered without HTML escaping, leading to XSS even when `escape=True`.

Affected functions:
- Path resolution (lines 27-31)
- `block_error()` in html.py (line 140)
- `render_html_include()` (line 72)

The Include plugin must be explicitly enabled via the plugins parameter.

## References

- WEB: <https://github.com/lepture/mistune/security/advisories/GHSA-h7ww-273w-6cm8>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-115355>
- WEB: <https://github.com/lepture/mistune/commit/1bef343ade163fc3bb95572b15be720084cdb993>
- PACKAGE: <https://github.com/lepture/mistune>
- WEB: <https://github.com/lepture/mistune/releases/tag/v3.3.0>
- WEB: <https://www.vulncheck.com/advisories/mistune-before-3.3.0-path-traversal-and-xss-via-include-directive>

## Additional data

- **severity**: (none)
