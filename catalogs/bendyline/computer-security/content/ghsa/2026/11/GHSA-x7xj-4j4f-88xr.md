---
id: "ghsa-x7xj-4j4f-88xr"
title: "GHSA-x7xj-4j4f-88xr: Git LFS may leak HTTP headers after redirections"
aliases:
  - "GHSA-x7xj-4j4f-88xr"
  - "CVE-2026-69261"
order: 79738879
ghsa:
  id: "GHSA-x7xj-4j4f-88xr"
  severity: "HIGH"
  published: "2026-11-20T14:49:47Z"
  modified: "2026-11-20T14:49:47Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/git-lfs/git-lfs"
    - "github.com/git-lfs/git-lfs/v3"
  cwes:
    - "CWE-522"
---

# GHSA-x7xj-4j4f-88xr: Git LFS may leak HTTP headers after redirections

| Field | Value |
| --- | --- |
| Advisory | GHSA-x7xj-4j4f-88xr |
| Aliases | CVE-2026-69261 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:H/AT:P/PR:N/UI:P/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-522](https://cwe.mitre.org/data/definitions/522.html) |
| Published | 2026-11-20T14:49:47Z |
| Modified | 2026-11-20T14:49:47Z |
| Reviewed by GitHub | 2026-11-20T14:49:47Z |
| Published by NVD | 2026-11-19T17:18:58Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/git-lfs/git-lfs | introduced 0.5.0, last_affected 2.13.3 |  |
| Go | github.com/git-lfs/git-lfs/v3 | introduced 3.0.0, fixed 3.8.1 |  |

## Details

##### Impact

After receiving an HTTP redirection, Git LFS may forward certain HTTP headers to a host other than the one for which they were intended.  While `Authorization` headers are never forwarded to inappropriate hosts, `Cookie` headers may be forwarded incorrectly.

Git LFS has resolved this issue by never forwarding `Cookie` headers to hosts other than the ones for which they were intended.  In particular, after an HTTP redirection is received to a URL with a different scheme, host, or port than found in the URL of the current request, any `Authorization` and `Cookie` headers from the current request will not be sent in the redirected request.

##### Patches

This problem exists in all versions since 0.5.0 and is patched in v3.8.1. All users should upgrade to v3.8.1.

##### Workarounds

No single workaround exists.  As far as possible, users and administrators should review their systems to confirm no unnecessary HTTP redirections are performed, and that HTTP headers other than `Authorization` do not contain privileged or confidential information.

##### For more information

If you have any questions or comments about this advisory:
* For general questions, start a discussion in the Git LFS [discussion forum](https://github.com/git-lfs/git-lfs/discussions).
* For reports of additional vulnerabilities, please follow the Git LFS [security reporting policy](https://github.com/git-lfs/git-lfs/blob/main/SECURITY.md).

## References

- WEB: <https://github.com/git-lfs/git-lfs/security/advisories/GHSA-x7xj-4j4f-88xr>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-69261>
- WEB: <https://github.com/git-lfs/git-lfs/commit/12c92e05b3433494d4b8695943e7e230744d77d9>
- WEB: <https://github.com/git-lfs/git-lfs/commit/256d371024e6d2cf19efe675d8b9ad089785d0a1>
- WEB: <https://github.com/git-lfs/git-lfs/commit/537203a1fa08fdde4c16288fb039174ff0e692bb>
- WEB: <https://github.com/git-lfs/git-lfs/commit/d65324a7d5104c7a5dcb8c4959933695c8bc10fa>
- PACKAGE: <https://github.com/git-lfs/git-lfs>
- WEB: <https://github.com/git-lfs/git-lfs/releases/tag/v3.8.1>
