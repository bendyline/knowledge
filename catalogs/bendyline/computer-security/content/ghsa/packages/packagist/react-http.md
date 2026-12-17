---
id: "ghsa-package-packagist-react-http"
title: "react/http"
aliases:
  - "Packagist/react/http"
  - "react/http (Packagist)"
  - "pkg:composer/react/http"
  - "http"
ghsaPackage:
  ecosystem: "Packagist"
  name: "react/http"
  advisories: 4
  high: 2
  moderate: 2
  latest: "2026-10-15"
---

# react/http

Security advisories reviewed by GitHub for the Packagist package react/http: 4 advisories (2 high, 2 moderate), most recently published 2026-10-15. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Packagist&q=react%2Fhttp>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-g4f2-2pf3-2pwj](../../2026/10/GHSA-g4f2-2pf3-2pwj.md) (CVE-2026-104827) | HIGH | react/http: Unbounded HTTP Client Response Header Buffering Leads to Memory Exhaustion DoS | introduced 1.0.0, fixed 1.11.1 | 1.11.1 | 2026-10-15 |
| [GHSA-x424-64qh-5j54](https://github.com/advisories/GHSA-x424-64qh-5j54) (CVE-2026-84997) | HIGH | react/http: A malformed HTTP chunked body can lead to a denial-of-service and peg the CPU | introduced 0.6.0, fixed 1.11.1 | 1.11.1 | 2026-09-17 |
| [GHSA-95x4-j7vc-h8mf](https://github.com/advisories/GHSA-95x4-j7vc-h8mf) (CVE-2023-26044) | MODERATE | ReactPHP's HTTP server continues parsing unused multipart parts after reaching input field and file upload limits | introduced 0.8.0, fixed 1.9.0 | 1.9.0 | 2023-05-17 |
| [GHSA-w3w9-vrf5-8mx8](https://github.com/advisories/GHSA-w3w9-vrf5-8mx8) (CVE-2022-36032) | MODERATE | ReactPHP's HTTP server parses encoded cookie names so malicious \`\_\_Host-\` and \`\_\_Secure-\` cookies can be sent | introduced 0.7.0, fixed 1.7.0 | 1.7.0 | 2022-09-16 |
