---
id: "ghsa-637h-v79h-mvqf"
title: "GHSA-637h-v79h-mvqf: OpenFGA: Request timeouts can cause OpenFGA to grant unauthorized access"
aliases:
  - "GHSA-637h-v79h-mvqf"
  - "CVE-2026-137181"
order: 79738798
ghsa:
  id: "GHSA-637h-v79h-mvqf"
  severity: "HIGH"
  published: "2026-12-01T02:54:09Z"
  modified: "2026-12-01T02:54:09Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/openfga/openfga"
  cwes:
    - "CWE-863"
---

# GHSA-637h-v79h-mvqf: OpenFGA: Request timeouts can cause OpenFGA to grant unauthorized access

| Field | Value |
| --- | --- |
| Advisory | GHSA-637h-v79h-mvqf |
| Aliases | CVE-2026-137181 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:L/UI:N/VC:N/VI:H/VA:N/SC:H/SI:H/SA:N` |
| Weaknesses | [CWE-863](https://cwe.mitre.org/data/definitions/863.html) |
| Published | 2026-12-01T02:54:09Z |
| Modified | 2026-12-01T02:54:09Z |
| Reviewed by GitHub | 2026-12-01T02:54:09Z |
| Published by NVD | 2026-11-30T18:18:37Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/openfga/openfga | introduced 1.10.3, fixed 1.23.0 |  |

## Details

In OpenFGA, the Check or BatchCheck APIs, as well as ListObjects or StreamedListObjects with `--listObjects-pipeline-enabled=false`, could return incorrect results.

##### Preconditions

This applies if all of the following are true:

1. An application uses Check, BatchCheck, or ListObjects/StreamedListObjects with `--listObjects-pipeline-enabled=false` to enforce access, and
2. The authorization model contains a relation that (directly or through other relations) uses `and`, `or` or `but not`, and
3. One of the following occurs:
    - A request reaches its server-side deadline (`--request-timeout`, or `--listObjects-deadline` for ListObjects) before evaluation finishes. That request could return an incorrect result.
    - Check query caching is enabled (`--check-query-cache-enabled`) and a Check is cancelled before it finishes due to a client cancellation, a deadline, or OpenFGA cancelling a branch once another branch has settled the result. The check could cache an incorrect result that later requests reuse.

##### Fix

Upgrade to OpenFGA v1.23.0 or greater.

##### Acknowledgements

OpenFGA would like to thank @andrewloux for the discovery, responsible disclosure, and remediation.

## References

- WEB: <https://github.com/openfga/openfga/security/advisories/GHSA-637h-v79h-mvqf>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-137181>
- WEB: <https://github.com/openfga/openfga/commit/9b420733fc2ef7607e3287405ebaad144c90775e>
- PACKAGE: <https://github.com/openfga/openfga>
- WEB: <https://github.com/openfga/openfga/releases/tag/v1.23.0>
