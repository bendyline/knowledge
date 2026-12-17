---
id: "ghsa-cpvr-w4j5-2mpg"
title: "GHSA-cpvr-w4j5-2mpg: Librsvg: Use-after-free when XML includes have duplicated entities"
aliases:
  - "GHSA-cpvr-w4j5-2mpg"
  - "CVE-2026-96889"
order: 79738977
ghsa:
  id: "GHSA-cpvr-w4j5-2mpg"
  severity: "HIGH"
  published: "2026-10-22T15:52:48Z"
  modified: "2026-10-22T15:52:48Z"
  ecosystems:
    - "crates.io"
  packages:
    - "librsvg"
  cwes:
    - "CWE-416"
---

# GHSA-cpvr-w4j5-2mpg: Librsvg: Use-after-free when XML includes have duplicated entities

| Field | Value |
| --- | --- |
| Advisory | GHSA-cpvr-w4j5-2mpg |
| Aliases | CVE-2026-96889 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:L/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-416](https://cwe.mitre.org/data/definitions/416.html) |
| Published | 2026-10-22T15:52:48Z |
| Modified | 2026-10-22T15:52:48Z |
| Reviewed by GitHub | 2026-10-22T15:52:48Z |
| Published by NVD | 2026-09-23T20:17:27Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| crates.io | librsvg | introduced 0, fixed 2.57.5 |  |
| crates.io | librsvg | introduced 2.60.0-beta.0, fixed 2.60.3 |  |
| crates.io | librsvg | introduced 2.61.0, fixed 2.61.5 |  |
| crates.io | librsvg | introduced 2.62.0-beta.0, fixed 2.62.4 |  |
| crates.io | librsvg | introduced 2.63.0-beta.0, fixed 2.63.2 |  |

## Details

Librsvg uses libxml2, a C library, to parse XML.  When librsvg parses
an SVG document which has a nested Xinclude, an XML entity declaration
with a duplicate name as an existing one can cause a use-after-free error.

While libxml2 is expanding an internal entity, a recursive XInclude
can parse another document that declares an entity with the same
name. Both parses use the same `XmlState` entity
map on the librsvg side. `entity_insert()` replaces the first entry, whose `Drop`
implementation calls `xmlFreeNode()`. The outer `xmlCtxtParseEntity()`
then keeps using the freed 144-byte `xmlEntity`.

The included parse should not free an entity that the outer parser is still using.

The fix is in commit 8a1b0cd319e9af2d1e9cf878081dd77f227a0504, where
librsvg will no longer free xmlEntity pointers that libxml2 is still
using.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-96889>
- WEB: <https://github.com/GNOME/librsvg/commit/0bc935e675947e185d42005d3ad93d7cf61bcea9>
- WEB: <https://github.com/GNOME/librsvg/commit/1606574427408baca8203ef723281509a229f9e2>
- WEB: <https://github.com/GNOME/librsvg/commit/4d0051a9dbd038a5fe8461b61486677d88f8736d>
- WEB: <https://github.com/GNOME/librsvg/commit/e56cc8a33a7184eef6e8a720414aee6205a400ad>
- WEB: <https://rustsec.org/advisories/RUSTSEC-2026-0305.html>
- WEB: <https://gitlab.gnome.org/GNOME/librsvg/-/work_items/1241>
- WEB: <https://gitlab.gnome.org/GNOME/librsvg/-/merge_requests/1211>
- WEB: <https://gitlab.gnome.org/GNOME/librsvg/-/commit/8a1b0cd319e9af2d1e9cf878081dd77f227a0504>
- PACKAGE: <https://gitlab.gnome.org/GNOME/librsvg>
- WEB: <https://github.com/GNOME/librsvg/releases/tag/2.63.2>
- WEB: <https://github.com/GNOME/librsvg/releases/tag/2.62.4>
- WEB: <https://github.com/GNOME/librsvg/releases/tag/2.61.5>
- WEB: <https://github.com/GNOME/librsvg/releases/tag/2.60.3>
- WEB: <https://github.com/GNOME/librsvg/releases/tag/2.57.5>
- WEB: <https://github.com/GNOME/librsvg/blob/2.63.2/NEWS>
- WEB: <https://bugzilla.redhat.com/show_bug.cgi?id=2539279>
- WEB: <https://access.redhat.com/security/cve/CVE-2026-96889>
- WEB: <https://access.redhat.com/errata/RHSA-2026:86921>
- WEB: <https://access.redhat.com/errata/RHSA-2026:86842>
- WEB: <https://access.redhat.com/errata/RHSA-2026:86841>
- WEB: <https://access.redhat.com/errata/RHSA-2026:86331>
