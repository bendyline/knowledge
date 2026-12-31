---
id: "ghsa-package-go-github.com-cloudreve-cloudreve-v4"
title: "github.com/cloudreve/Cloudreve/v4"
aliases:
  - "Go/github.com/cloudreve/Cloudreve/v4"
  - "github.com/cloudreve/Cloudreve/v4 (Go)"
  - "pkg:golang/github.com/cloudreve/Cloudreve/v4"
  - "Cloudreve"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/cloudreve/Cloudreve/v4"
  advisories: 16
  moderate: 10
  low: 1
  high: 5
  latest: "2026-09-22"
---

# github.com/cloudreve/Cloudreve/v4

Security advisories reviewed by GitHub for the Go package github.com/cloudreve/Cloudreve/v4: 16 advisories (5 high, 10 moderate, 1 low), most recently published 2026-09-22. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fcloudreve%2FCloudreve%2Fv4>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-jvh5-97xg-v99f](https://github.com/advisories/GHSA-jvh5-97xg-v99f) (CVE-2026-79913) | MODERATE | Cloudreve: SSRF guard bypass: checkIP does not decode IPv6-transition wrappers (NAT64, IPv4-compatible, 6to4) reaching internal and cloud-metadata addresses | introduced 0, fixed 4.0.0-20260715072853-1c5cad6dec7e | 4.0.0-20260715072853-1c5cad6dec7e | 2026-09-22 |
| [GHSA-w89x-c962-c44g](https://github.com/advisories/GHSA-w89x-c962-c44g) (CVE-2026-77637) | LOW | Cloudreve: Privilege Scope Bypass: State-Mutating Admin Operations Accessible via Read-Only OAuth Scope | introduced 0, fixed 4.0.0-20260715070110-bce08f88e9d8 | 4.0.0-20260715070110-bce08f88e9d8 | 2026-09-22 |
| [GHSA-xj3h-wwxq-gfcj](https://github.com/advisories/GHSA-xj3h-wwxq-gfcj) (CVE-2026-77633) | HIGH | Cloudreve: Storage-quota TOCTOU race allows quota bypass and storage-based denial of service | introduced 0, fixed 4.0.0-20260715025621-7329602751c0 | 4.0.0-20260715025621-7329602751c0 | 2026-09-22 |
| [GHSA-w5fv-7x5q-g8qp](https://github.com/advisories/GHSA-w5fv-7x5q-g8qp) (CVE-2026-54563) | HIGH | Cloudreve WebDAV (\`/dav\`) has Path Traversal / Broken Access Control — scoped DAV credential escapes its configured account root | introduced 0, fixed 4.0.0-20260606032813-26b6b1044b02 | 4.0.0-20260606032813-26b6b1044b02 | 2026-08-26 |
| [GHSA-w8j7-39hp-8x59](https://github.com/advisories/GHSA-w8j7-39hp-8x59) | MODERATE | Cloudreve's remote download file paths can escape the selected destination directory | introduced 0, last_affected 4.0.0-20260606032813-26b6b1044b02 |  | 2026-08-24 |
| [GHSA-vx2m-jpxr-xv7w](https://github.com/advisories/GHSA-vx2m-jpxr-xv7w) | MODERATE | Cloudreve has Broken Access Control - Revoked Share Access Still Allows Signed File URL Generation via Cached context_hint | introduced 0, last_affected 4.0.0-20260606032813-26b6b1044b02 |  | 2026-08-24 |
| [GHSA-v6w6-358x-2433](https://github.com/advisories/GHSA-v6w6-358x-2433) | MODERATE | Cloudreve Admin.Read OAuth tokens can trigger server-side node test requests | introduced 0, fixed 4.0.0-20260626022735-332a9d800205 | 4.0.0-20260626022735-332a9d800205 | 2026-07-24 |
| [GHSA-c3jm-gv5r-9wcp](https://github.com/advisories/GHSA-c3jm-gv5r-9wcp) (CVE-2026-62323) | MODERATE | Cloudreve WOPI view sessions can write files and WOPI access token secret is ignored | introduced 0, fixed 4.0.0-20260626022433-f3347130ac48 | 4.0.0-20260626022433-f3347130ac48 | 2026-07-24 |
| [GHSA-hq88-5x99-x3gf](https://github.com/advisories/GHSA-hq88-5x99-x3gf) (CVE-2026-55502) | HIGH | Cloudreve OAuth Admin.Read scope can update OneDrive storage policy credentials | introduced 0, fixed 4.17.0 | 4.17.0 | 2026-07-24 |
| [GHSA-w8x7-h2px-xmq8](https://github.com/advisories/GHSA-w8x7-h2px-xmq8) (CVE-2026-55499) | MODERATE | Cloudreve: Broken Access Control in file event stream: a single-file share recipient is subscribed to the owner's parent folder and receives activity events for unshared siblings | introduced 0, fixed 4.0.0-20260613030215-0b00dd308f13 | 4.0.0-20260613030215-0b00dd308f13 | 2026-07-24 |
| [GHSA-g9j2-8w95-3vwv](https://github.com/advisories/GHSA-g9j2-8w95-3vwv) (CVE-2026-55497) | MODERATE | Cloudreve: Denial of Service - Image decompression / pixel bomb in thumbnail & avatar decoding crashes the server | introduced 0, fixed 4.0.0-20260613024411-3607f79bb44c | 4.0.0-20260613024411-3607f79bb44c | 2026-07-24 |
| [GHSA-8r7f-r8hj-r3rv](https://github.com/advisories/GHSA-8r7f-r8hj-r3rv) (CVE-2026-55496) | MODERATE | Cloudreve: Information Exposure in \`GET /api/v4/user/search\`: \`SearchActive\` omits the active-status predicate, leaking inactive/banned account emails | introduced 0, fixed 4.0.0-20260613023921-7e1289d55279 | 4.0.0-20260613023921-7e1289d55279 | 2026-07-24 |
| [GHSA-49h3-cwhj-4737](https://github.com/advisories/GHSA-49h3-cwhj-4737) (CVE-2026-55495) | MODERATE | Cloudreve: Path Traversal in WOPI PUT_RELATIVE Allows Arbitrary File Creation in Owner Account | introduced 0, fixed 4.0.0-20260613023150-7968e50429ef | 4.0.0-20260613023150-7968e50429ef | 2026-07-24 |
| [GHSA-x756-g4x3-c64m](https://github.com/advisories/GHSA-x756-g4x3-c64m) (CVE-2026-54562) | MODERATE | Cloudreve: Non-admin remote download users can SSRF loopback/internal services and read imported responses | introduced 0, fixed 4.0.0-20260606025411-aaebf317a78f | 4.0.0-20260606025411-aaebf317a78f | 2026-07-20 |
| [GHSA-vgj4-345g-jcf8](https://github.com/advisories/GHSA-vgj4-345g-jcf8) (CVE-2026-54560) | HIGH | Cloudreve: OAuth access tokens bypass scope enforcement due to missing client_id claim | introduced 4.0.0-20260114075425-bc6845bd742c, fixed 4.0.0-20260606015557-ed20843dc3df | 4.0.0-20260606015557-ed20843dc3df | 2026-07-20 |
| [GHSA-f8xp-wvcx-p6f4](https://github.com/advisories/GHSA-f8xp-wvcx-p6f4) (CVE-2026-25726) | HIGH | Cloudreve is vulnerable to Account Takeover via Weak Cryptographic Token Generation (Insecure PRNG Seeding) | introduced 0, fixed 4.0.0-20260205113604-ec9fdd33bc54 | 4.0.0-20260205113604-ec9fdd33bc54 | 2026-03-31 |
