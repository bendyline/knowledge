---
id: "ghsa-c3cf-rq9c-2hg9"
title: "GHSA-c3cf-rq9c-2hg9: Docutils has TeX injection in the LaTeX writer through image URIs"
aliases:
  - "GHSA-c3cf-rq9c-2hg9"
  - "CVE-2026-144963"
order: 79738795
ghsa:
  id: "GHSA-c3cf-rq9c-2hg9"
  severity: "HIGH"
  published: "2026-12-04T15:31:44Z"
  modified: "2026-12-22T00:19:51Z"
  ecosystems:
    - "PyPI"
  packages:
    - "docutils"
  cwes:
    - "CWE-74"
---

# GHSA-c3cf-rq9c-2hg9: Docutils has TeX injection in the LaTeX writer through image URIs

| Field | Value |
| --- | --- |
| Advisory | GHSA-c3cf-rq9c-2hg9 |
| Aliases | CVE-2026-144963 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:N/A:N` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:H/AT:P/PR:N/UI:N/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-74](https://cwe.mitre.org/data/definitions/74.html) |
| Published | 2026-12-04T15:31:44Z |
| Modified | 2026-12-22T00:19:51Z |
| Reviewed by GitHub | 2026-12-22T00:19:50Z |
| Published by NVD | 2026-12-04T15:17:35Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | docutils | introduced 0, fixed 0.23.1 |  |

## Details

Docutils before 0.23.1 contains a TeX injection vulnerability in the LaTeX writer that allows attackers supplying reStructuredText to inject TeX macros via percent-encoded image URIs. Attackers can close the includegraphics argument and inject an input macro, embedding local files into compiled output even with raw_enabled and file_insertion_enabled disabled.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-144963>
- WEB: <https://github.com/docutils/docutils/commit/d5a9b02bc34e5137fcb333dc1e26835f14c02587>
- PACKAGE: <https://github.com/docutils/docutils>
- WEB: <https://github.com/docutils/docutils/blob/7736f5a7cdf287b85204d5ffe50b141e97bf7448/docutils/docutils/writers/__init__.py#L185-L191>
- WEB: <https://github.com/docutils/docutils/blob/7736f5a7cdf287b85204d5ffe50b141e97bf7448/docutils/docutils/writers/latex2e/__init__.py#L2471-L2535>
- WEB: <https://pypi.org/project/docutils/0.23.1>
- WEB: <https://www.vulncheck.com/advisories/docutils-before-0.23.1-tex-injection-via-latex-writer-image-uris>
