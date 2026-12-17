---
id: "ghsa-package-go-github.com-bishopfox-sliver"
title: "github.com/bishopfox/sliver"
aliases:
  - "Go/github.com/bishopfox/sliver"
  - "github.com/bishopfox/sliver (Go)"
  - "pkg:golang/github.com/bishopfox/sliver"
  - "sliver"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/bishopfox/sliver"
  advisories: 12
  moderate: 6
  high: 4
  low: 1
  critical: 1
  latest: "2026-03-31"
---

# github.com/bishopfox/sliver

Security advisories reviewed by GitHub for the Go package github.com/bishopfox/sliver: 12 advisories (1 critical, 4 high, 6 moderate, 1 low), most recently published 2026-03-31. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fbishopfox%2Fsliver>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-6fpf-248c-m7wm](https://github.com/advisories/GHSA-6fpf-248c-m7wm) (CVE-2026-34227) | MODERATE | Sliver One-Click Remote Access: Insecure CORS & Unauthenticated MCP Interface | introduced 0, fixed 1.7.4 | 1.7.4 | 2026-03-31 |
| [GHSA-c279-989m-238f](https://github.com/advisories/GHSA-c279-989m-238f) | HIGH | Sliver: Nil Pointer Dereference in tunnelCloseHandler causes panic when a reverse tunnel (rportfwd) close is attempted | introduced 0, last_affected 1.7.3 |  | 2026-03-29 |
| [GHSA-97vp-pwqj-46qc](https://github.com/advisories/GHSA-97vp-pwqj-46qc) (CVE-2026-32941) | MODERATE | Sliver Vulnerable to Authenticated OOM via Memory Exhaustion in mTLS/WireGuard Transports | introduced 0, last_affected 1.7.3 |  | 2026-03-17 |
| [GHSA-hx52-cv84-jr5v](https://github.com/advisories/GHSA-hx52-cv84-jr5v) (CVE-2026-29781) | LOW | Sliver is Vulnerable to Authenticated Nil-Pointer Dereference through its Handlers | introduced 0, last_affected 1.7.3 |  | 2026-03-05 |
| [GHSA-2phg-qgmm-r638](https://github.com/advisories/GHSA-2phg-qgmm-r638) | HIGH | Sliver has Potential Zip Bomb Denial of Service in GzipEncoder | introduced 0, fixed 1.7.2 | 1.7.2 | 2026-02-25 |
| [GHSA-wxrw-gvg8-fqjp](https://github.com/advisories/GHSA-wxrw-gvg8-fqjp) (CVE-2026-25791) | HIGH | Sliver has DNS C2 OTP Bypass that Allows Unauthenticated Session Flooding and Denial of Service | introduced 0, fixed 1.6.12 | 1.6.12 | 2026-02-06 |
| [GHSA-2286-hxv5-cmp2](https://github.com/advisories/GHSA-2286-hxv5-cmp2) (CVE-2026-25760) | MODERATE | Sliver Vulnerable to Website Path Traversal / Arbitrary File Read (Authenticated) | introduced 0, fixed 1.6.11 | 1.6.11 | 2026-02-05 |
| [GHSA-hjr9-wj7v-7hv8](https://github.com/advisories/GHSA-hjr9-wj7v-7hv8) | MODERATE | Sliver Vulnerable to Pre-Auth Memory Exhaustion via NoEncoder Bypass | introduced 1.5.0, last_affected 1.5.44 |  | 2026-01-05 |
| [GHSA-q8j9-34qf-7vq7](https://github.com/advisories/GHSA-q8j9-34qf-7vq7) (CVE-2025-27093) | MODERATE | Silver has unrestricted traffic between Wireguard clients | introduced 0, fixed 1.5.44 | 1.5.44 | 2025-10-28 |
| [GHSA-fh4v-v779-4g2w](https://github.com/advisories/GHSA-fh4v-v779-4g2w) (CVE-2025-27090) | MODERATE | SSRF in sliver teamserver | introduced 1.5.26, fixed 1.5.43 | 1.5.43 | 2025-02-19 |
| [GHSA-hc5w-gxxr-w8x8](https://github.com/advisories/GHSA-hc5w-gxxr-w8x8) (CVE-2024-41111) | HIGH | Sliver Allows Authenticated Operator-to-Server Remote Code Execution | introduced 1.5.40, fixed 1.6.0 | 1.6.0 | 2024-07-18 |
| [GHSA-8jxm-xp43-qh3q](https://github.com/advisories/GHSA-8jxm-xp43-qh3q) (CVE-2023-34758) | CRITICAL | Silver vulnerable to MitM attack against implants due to a cryptography vulnerability | introduced 1.5.0, fixed 1.5.40 | 1.5.40 | 2023-06-21 |
