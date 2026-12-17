---
id: "ghsa-package-go-github.com-cloudreve-cloudreve-v3"
title: "github.com/cloudreve/Cloudreve/v3"
aliases:
  - "Go/github.com/cloudreve/Cloudreve/v3"
  - "github.com/cloudreve/Cloudreve/v3 (Go)"
  - "pkg:golang/github.com/cloudreve/Cloudreve/v3"
  - "Cloudreve"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/cloudreve/Cloudreve/v3"
  advisories: 10
  high: 2
  moderate: 8
  latest: "2026-08-26"
---

# github.com/cloudreve/Cloudreve/v3

Security advisories reviewed by GitHub for the Go package github.com/cloudreve/Cloudreve/v3: 10 advisories (2 high, 8 moderate), most recently published 2026-08-26. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fcloudreve%2FCloudreve%2Fv3>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-w5fv-7x5q-g8qp](https://github.com/advisories/GHSA-w5fv-7x5q-g8qp) (CVE-2026-54563) | HIGH | Cloudreve WebDAV (\`/dav\`) has Path Traversal / Broken Access Control — scoped DAV credential escapes its configured account root | introduced 0, last_affected 3.0.0-20250225100611-da4e44b77af4 |  | 2026-08-26 |
| [GHSA-v6w6-358x-2433](https://github.com/advisories/GHSA-v6w6-358x-2433) | MODERATE | Cloudreve Admin.Read OAuth tokens can trigger server-side node test requests | introduced 0, last_affected 3.0.0-20250225100611-da4e44b77af4 |  | 2026-07-24 |
| [GHSA-c3jm-gv5r-9wcp](https://github.com/advisories/GHSA-c3jm-gv5r-9wcp) (CVE-2026-62323) | MODERATE | Cloudreve WOPI view sessions can write files and WOPI access token secret is ignored | introduced 0, last_affected 3.0.0-20250225100611-da4e44b77af4 |  | 2026-07-24 |
| [GHSA-hq88-5x99-x3gf](https://github.com/advisories/GHSA-hq88-5x99-x3gf) (CVE-2026-55502) | HIGH | Cloudreve OAuth Admin.Read scope can update OneDrive storage policy credentials | introduced 0, last_affected 3.0.0-20250225100611-da4e44b77af4 |  | 2026-07-24 |
| [GHSA-w8x7-h2px-xmq8](https://github.com/advisories/GHSA-w8x7-h2px-xmq8) (CVE-2026-55499) | MODERATE | Cloudreve: Broken Access Control in file event stream: a single-file share recipient is subscribed to the owner's parent folder and receives activity events for unshared siblings | introduced 0, last_affected 3.0.0-20250225100611-da4e44b77af4 |  | 2026-07-24 |
| [GHSA-g9j2-8w95-3vwv](https://github.com/advisories/GHSA-g9j2-8w95-3vwv) (CVE-2026-55497) | MODERATE | Cloudreve: Denial of Service - Image decompression / pixel bomb in thumbnail & avatar decoding crashes the server | introduced 0, last_affected 3.0.0-20250225100611-da4e44b77af4 |  | 2026-07-24 |
| [GHSA-8r7f-r8hj-r3rv](https://github.com/advisories/GHSA-8r7f-r8hj-r3rv) (CVE-2026-55496) | MODERATE | Cloudreve: Information Exposure in \`GET /api/v4/user/search\`: \`SearchActive\` omits the active-status predicate, leaking inactive/banned account emails | introduced 0, last_affected 3.0.0-20250225100611-da4e44b77af4 |  | 2026-07-24 |
| [GHSA-49h3-cwhj-4737](https://github.com/advisories/GHSA-49h3-cwhj-4737) (CVE-2026-55495) | MODERATE | Cloudreve: Path Traversal in WOPI PUT_RELATIVE Allows Arbitrary File Creation in Owner Account | introduced 0, last_affected 3.0.0-20250225100611-da4e44b77af4 |  | 2026-07-24 |
| [GHSA-x756-g4x3-c64m](https://github.com/advisories/GHSA-x756-g4x3-c64m) (CVE-2026-54562) | MODERATE | Cloudreve: Non-admin remote download users can SSRF loopback/internal services and read imported responses | introduced 0, last_affected 3.0.0-20250225100611-da4e44b77af4 |  | 2026-07-20 |
| [GHSA-fg25-gq9g-32mx](https://github.com/advisories/GHSA-fg25-gq9g-32mx) (CVE-2022-32167) | MODERATE | Cross site scripting in Cloudreve | introduced 3.0.0, fixed 3.6.0-beta1 | 3.6.0-beta1 | 2022-09-21 |
