---
id: "ghsa-cjq9-62q9-8jv4"
title: "GHSA-cjq9-62q9-8jv4: Next.js has Server-Side Request Forgery in Image Optimization"
aliases:
  - "GHSA-cjq9-62q9-8jv4"
  - "CVE-2026-94483"
order: 79738992
ghsa:
  id: "GHSA-cjq9-62q9-8jv4"
  severity: "HIGH"
  published: "2026-10-07T20:30:55Z"
  modified: "2026-10-07T20:30:55Z"
  ecosystems:
    - "npm"
  packages:
    - "next"
  cwes:
    - "CWE-918"
---

# GHSA-cjq9-62q9-8jv4: Next.js has Server-Side Request Forgery in Image Optimization

| Field | Value |
| --- | --- |
| Advisory | GHSA-cjq9-62q9-8jv4 |
| Aliases | CVE-2026-94483 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:L/A:N` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:H/AT:P/PR:N/UI:N/VC:H/VI:L/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-918](https://cwe.mitre.org/data/definitions/918.html) |
| Published | 2026-10-07T20:30:55Z |
| Modified | 2026-10-07T20:30:55Z |
| Reviewed by GitHub | 2026-10-07T20:30:55Z |
| Published by NVD | 2026-10-02T16:16:51Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | next | introduced 16.0.0, fixed 16.3.8 |  |

## Details

#### Impact

An attacker-controlled, allow-listed remote URL can lead to server-side request forgery (e.g. to private IPs) during Image Optimization. 

#### Workaround

Audit allow-listed remote URLs in `images.remotePatterns` (see https://nextjs.org/docs/app/getting-started/images#remote-images) for hosts that may not be trusted with their DNS entries. If no `images.remotePatterns` are configured, your app is not affected.

## References

- WEB: <https://github.com/vercel/next.js/security/advisories/GHSA-cjq9-62q9-8jv4>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-94483>
- WEB: <https://github.com/vercel/next.js/commit/e002ad68bd676bb0ed0c87bb22e3590304763e0b>
- PACKAGE: <https://github.com/vercel/next.js>
- WEB: <https://github.com/vercel/next.js/releases/tag/v16.3.8>
