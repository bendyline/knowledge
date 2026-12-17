---
id: "ghsa-fh3p-824r-m74q"
title: "GHSA-fh3p-824r-m74q: Django GIS RasterField allows arbitrary file creation at attacker-controlled locations"
aliases:
  - "GHSA-fh3p-824r-m74q"
  - "CVE-2026-124827"
order: 79738797
ghsa:
  id: "GHSA-fh3p-824r-m74q"
  severity: "HIGH"
  published: "2026-12-02T15:32:18Z"
  modified: "2026-12-12T00:27:15Z"
  ecosystems:
    - "PyPI"
  packages:
    - "Django"
  cwes:
    - "CWE-73"
---

# GHSA-fh3p-824r-m74q: Django GIS RasterField allows arbitrary file creation at attacker-controlled locations

| Field | Value |
| --- | --- |
| Advisory | GHSA-fh3p-824r-m74q |
| Aliases | CVE-2026-124827 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-73](https://cwe.mitre.org/data/definitions/73.html) |
| Published | 2026-12-02T15:32:18Z |
| Modified | 2026-12-12T00:27:15Z |
| Reviewed by GitHub | 2026-12-12T00:27:14Z |
| Published by NVD | 2026-12-02T14:17:11Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | Django | introduced 5.2, fixed 5.2.20 |  |
| PyPI | Django | introduced 6.0, fixed 6.0.11 |  |
| PyPI | Django | introduced 6.1, fixed 6.1.4 |  |

## Details

An issue was discovered in Django 6.1 before 6.1.4, 6.0 before 6.0.11, and 5.2 before 5.2.20.
`django.contrib.gis.db.models.RasterField` allows the creation of files at attacker-controlled locations via the `name` parameter of a data definition. Depending on the raster driver, this could enable remote code execution.
Earlier, unsupported Django series (such as 5.1.x, 5.0.x, and 4.2.x) were not evaluated and may also be affected.
Django would like to thank Mohammed Fathy for reporting this issue.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-124827>
- WEB: <https://github.com/django/django/commit/02d09443c441ffc8064206dc4a8bdc6496fa49b0>
- WEB: <https://github.com/django/django/commit/6b5d29eae050ac7cf72cc5a407d2094ad8e83789>
- WEB: <https://github.com/django/django/commit/a3934abd4c0d43430efec34d6ae933794df2c2f5>
- WEB: <https://github.com/django/django/commit/b70d098878ae1a65fa2377be776610500ff44336>
- WEB: <https://docs.djangoproject.com/en/dev/releases/security>
- PACKAGE: <https://github.com/django/django>
- WEB: <https://groups.google.com/g/django-announce>
- WEB: <https://pypi.org/project/Django/5.2.20>
- WEB: <https://pypi.org/project/Django/6.0.11>
- WEB: <https://pypi.org/project/Django/6.1.4>
- WEB: <https://www.djangoproject.com/weblog/2026/dec/02/security-releases>
