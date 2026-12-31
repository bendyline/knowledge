---
id: "ghsa-package-hex-cowlib"
title: "cowlib"
aliases:
  - "Hex/cowlib"
  - "cowlib (Hex)"
  - "pkg:hex/cowlib"
ghsaPackage:
  ecosystem: "Hex"
  name: "cowlib"
  advisories: 5
  high: 3
  low: 1
  moderate: 1
  latest: "2026-07-28"
---

# cowlib

Security advisories reviewed by GitHub for the Hex package cowlib: 5 advisories (3 high, 1 moderate, 1 low), most recently published 2026-07-28. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Hex&q=cowlib>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-f37p-pc7r-rghm](https://github.com/advisories/GHSA-f37p-pc7r-rghm) (CVE-2026-59248) | HIGH | ninenines cowlib allows unauthenticated remote HTTP/2 or HTTP/3 peer to exhaust memory on vulnerable server (or client), cause a denial of service | introduced 2.0.0, fixed 2.19.0 | 2.19.0 | 2026-07-28 |
| [GHSA-84f2-rp86-235p](https://github.com/advisories/GHSA-84f2-rp86-235p) (CVE-2026-43970) | HIGH | cowlib: Decompression Bomb in cow_spdy\:inflate/2 Allows Memory Exhaustion via Crafted SPDY Frame | introduced 0.1.0, fixed 2.16.1 | 2.16.1 | 2026-05-13 |
| [GHSA-32p9-57cr-4x65](https://github.com/advisories/GHSA-32p9-57cr-4x65) (CVE-2026-7790) | HIGH | cowlib cow_http_te module: Uncontrolled Resource Consumption vulnerability allows Excessive Allocation | introduced 0.6.0, fixed 2.16.1 | 2.16.1 | 2026-05-11 |
| [GHSA-g2wm-735q-3f56](https://github.com/advisories/GHSA-g2wm-735q-3f56) (CVE-2026-43969) | LOW | cowlib: Cookie Request Header Injection via Unvalidated Encoder in cow_cookie\:cookie/1 | introduced 2.9.0, last_affected 2.16.1 |  | 2026-05-11 |
| [GHSA-hv23-4qp7-8c8r](https://github.com/advisories/GHSA-hv23-4qp7-8c8r) (CVE-2026-43968) | MODERATE | ninenines cowlib: Improper Neutralization of CRLF Sequences ('CRLF Injection') vulnerability allows SSE event splitting and injection via unvalidated field values | introduced 2.6.0, fixed 2.16.1 | 2.16.1 | 2026-05-11 |
