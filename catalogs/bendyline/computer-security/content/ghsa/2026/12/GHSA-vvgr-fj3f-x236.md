---
id: "ghsa-vvgr-fj3f-x236"
title: "GHSA-vvgr-fj3f-x236: Duplicate Advisory:  Polynomial-time ReDoS when matching untrusted paths against patterns with several `**` (`GLOBSTAR`)"
aliases:
  - "GHSA-vvgr-fj3f-x236"
order: 79738797
ghsa:
  id: "GHSA-vvgr-fj3f-x236"
  severity: "HIGH"
  published: "2026-12-02T03:31:30Z"
  modified: "2026-12-22T18:42:03Z"
  withdrawn: "2026-12-22T18:42:03Z"
  ecosystems:
    - "PyPI"
  packages:
    - "wcmatch"
  cwes:
    - "CWE-1333"
---

# GHSA-vvgr-fj3f-x236: Duplicate Advisory:  Polynomial-time ReDoS when matching untrusted paths against patterns with several \`\*\*\` (\`GLOBSTAR\`)

> This advisory was withdrawn on 2026-12-22T18:42:03Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-vvgr-fj3f-x236 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:H/AT:P/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-1333](https://cwe.mitre.org/data/definitions/1333.html) |
| Published | 2026-12-02T03:31:30Z |
| Modified | 2026-12-22T18:42:03Z |
| Withdrawn | 2026-12-22T18:42:03Z |
| Reviewed by GitHub | 2026-12-22T18:42:03Z |
| Published by NVD | 2026-12-02T02:17:43Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | wcmatch | introduced 0 | \< 13.0 |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-5fhc-4v76-7q52. This link is maintained to preserve external references.

#### Original Description
wcmatch before 13.0 contains a regular expression denial of service vulnerability that allows attackers to exhaust CPU by matching paths against patterns with three or more globstar segments. Attackers can supply a few KB of non-matching path to glob.globmatch, glob.globfilter, glob.compile matchers or pathlib.PurePath.globmatch, triggering roughly O(n^k) backtracking that consumes a CPU core for minutes.

## References

- WEB: <https://github.com/facelessuser/wcmatch/security/advisories/GHSA-5fhc-4v76-7q52>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-141598>
- WEB: <https://github.com/facelessuser/wcmatch/commit/fffd25336b52b19fa75dcea21f4b8c179c735e0e>
- WEB: <https://github.com/facelessuser/wcmatch/blob/12.0.4/wcmatch/_wcparse.py#L245-L247>
- WEB: <https://github.com/facelessuser/wcmatch/releases/tag/13.0>
- WEB: <https://www.vulncheck.com/advisories/wcmatch-before-13.0-redos-via-multiple-globstar-segments-in-handle-star>

## Additional data

- **aliases**: (none)
