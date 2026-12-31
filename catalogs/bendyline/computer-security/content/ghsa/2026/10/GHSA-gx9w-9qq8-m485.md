---
id: "ghsa-gx9w-9qq8-m485"
title: "GHSA-gx9w-9qq8-m485: golang.org/x/text/secure/precis panics on short destination buffers"
aliases:
  - "GHSA-gx9w-9qq8-m485"
  - "CVE-2026-56851"
order: 79738992
ghsa:
  id: "GHSA-gx9w-9qq8-m485"
  severity: "HIGH"
  published: "2026-10-07T18:32:13Z"
  modified: "2026-12-21T18:27:30Z"
  ecosystems:
    - "Go"
  packages:
    - "golang.org/x/text/secure/precis"
  cwes:
    - "CWE-787"
---

# GHSA-gx9w-9qq8-m485: golang.org/x/text/secure/precis panics on short destination buffers

| Field | Value |
| --- | --- |
| Advisory | GHSA-gx9w-9qq8-m485 |
| Aliases | CVE-2026-56851 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-787](https://cwe.mitre.org/data/definitions/787.html) |
| Published | 2026-10-07T18:32:13Z |
| Modified | 2026-12-21T18:27:30Z |
| Reviewed by GitHub | 2026-12-21T18:27:30Z |
| Published by NVD | 2026-10-07T18:17:20Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | golang.org/x/text/secure/precis | introduced 0, fixed 0.41.0 |  |

## Details

The Nickname profile can panic with an out-of-bounds slice error when transforming crafted input into a short destination buffer.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-56851>
- WEB: <https://github.com/golang/text/commit/02aa981a75cb366b39e71729b935c15a7b4e146a>
- PACKAGE: <https://cs.opensource.google/go/x/text>
- WEB: <https://github.com/golang/text/releases/tag/v0.41.0>
- WEB: <https://go.dev/cl/793360>
- WEB: <https://go.dev/issue/80112>
- WEB: <https://pkg.go.dev/vuln/GO-2026-6629>
