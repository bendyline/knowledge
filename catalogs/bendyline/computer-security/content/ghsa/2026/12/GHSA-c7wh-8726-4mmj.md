---
id: "ghsa-c7wh-8726-4mmj"
title: "GHSA-c7wh-8726-4mmj: Django vulnerable to SQL injection in range and in lookups involving percent signs"
aliases:
  - "GHSA-c7wh-8726-4mmj"
  - "CVE-2026-132092"
order: 79738797
ghsa:
  id: "GHSA-c7wh-8726-4mmj"
  severity: "CRITICAL"
  published: "2026-12-02T15:32:18Z"
  modified: "2026-12-12T00:29:06Z"
  ecosystems:
    - "PyPI"
  packages:
    - "Django"
  cwes:
    - "CWE-89"
---

# GHSA-c7wh-8726-4mmj: Django vulnerable to SQL injection in range and in lookups involving percent signs

| Field | Value |
| --- | --- |
| Advisory | GHSA-c7wh-8726-4mmj |
| Aliases | CVE-2026-132092 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-89](https://cwe.mitre.org/data/definitions/89.html) |
| Published | 2026-12-02T15:32:18Z |
| Modified | 2026-12-12T00:29:06Z |
| Reviewed by GitHub | 2026-12-12T00:29:06Z |
| Published by NVD | 2026-12-02T14:17:12Z |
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
The `range` and `in` lookups are subject to SQL injection in a query involving aliases or key transforms containing percent signs.
Earlier, unsupported Django series (such as 5.1.x, 5.0.x, and 4.2.x) were not evaluated and may also be affected.
Django would like to thank Cristian Panaro for reporting this issue.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-132092>
- WEB: <https://github.com/django/django/commit/1eb6104c5805d55fca4cd6cf9c715521934d45fc>
- WEB: <https://github.com/django/django/commit/5a8963c9fcb45dba9825e19c19c4190ca4772768>
- WEB: <https://github.com/django/django/commit/da230e17c9d77a2801419b911772aefe2cbed4b3>
- WEB: <https://github.com/django/django/commit/e0e7876984f1b0b63700e2743d6f2a3edf01e0c6>
- WEB: <https://docs.djangoproject.com/en/dev/releases/security>
- PACKAGE: <https://github.com/django/django>
- WEB: <https://groups.google.com/g/django-announce>
- WEB: <https://pypi.org/project/Django/5.2.20>
- WEB: <https://pypi.org/project/Django/6.0.11>
- WEB: <https://pypi.org/project/Django/6.1.4>
- WEB: <https://www.djangoproject.com/weblog/2026/dec/02/security-releases>
