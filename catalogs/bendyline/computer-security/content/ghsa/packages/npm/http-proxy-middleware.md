---
id: "ghsa-package-npm-http-proxy-middleware"
title: "http-proxy-middleware"
aliases:
  - "npm/http-proxy-middleware"
  - "http-proxy-middleware (npm)"
  - "pkg:npm/http-proxy-middleware"
ghsaPackage:
  ecosystem: "npm"
  name: "http-proxy-middleware"
  advisories: 17
  high: 7
  moderate: 10
  latest: "2026-12-01"
---

# http-proxy-middleware

Security advisories reviewed by GitHub for the npm package http-proxy-middleware: 17 advisories (7 high, 10 moderate), most recently published 2026-12-01. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=http-proxy-middleware>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-hvp5-3mrg-q5hg](../../2026/12/GHSA-hvp5-3mrg-q5hg.md) (CVE-2026-140102) | HIGH | http-proxy-middleware: Unauthenticated remote gateway crash via an \`Upgrade\` request to a path outside \`pathFilter\` followed by a TCP RST (ws: true) | introduced 0.8.0, fixed 2.0.12 | 2.0.12 | 2026-12-01 |
| [GHSA-hvp5-3mrg-q5hg](../../2026/12/GHSA-hvp5-3mrg-q5hg.md) (CVE-2026-140102) | HIGH | http-proxy-middleware: Unauthenticated remote gateway crash via an \`Upgrade\` request to a path outside \`pathFilter\` followed by a TCP RST (ws: true) | introduced 3.0.0-beta.0, fixed 3.0.11 | 3.0.11 | 2026-12-01 |
| [GHSA-hvp5-3mrg-q5hg](../../2026/12/GHSA-hvp5-3mrg-q5hg.md) (CVE-2026-140102) | HIGH | http-proxy-middleware: Unauthenticated remote gateway crash via an \`Upgrade\` request to a path outside \`pathFilter\` followed by a TCP RST (ws: true) | introduced 4.0.0-beta.0, fixed 4.2.2 | 4.2.2 | 2026-12-01 |
| [GHSA-vp89-2qrg-8fwc](https://github.com/advisories/GHSA-vp89-2qrg-8fwc) (CVE-2026-140103) | MODERATE | http-proxy-middleware smuggles a second request when fixRequestBody runs before body arrival | introduced 4.0.0-beta.0, fixed 4.2.1 | 4.2.1 | 2026-12-01 |
| [GHSA-vp89-2qrg-8fwc](https://github.com/advisories/GHSA-vp89-2qrg-8fwc) (CVE-2026-140103) | MODERATE | http-proxy-middleware smuggles a second request when fixRequestBody runs before body arrival | introduced 3.0.5, fixed 3.0.10 | 3.0.10 | 2026-12-01 |
| [GHSA-vp89-2qrg-8fwc](https://github.com/advisories/GHSA-vp89-2qrg-8fwc) (CVE-2026-140103) | MODERATE | http-proxy-middleware smuggles a second request when fixRequestBody runs before body arrival | introduced 2.0.9, fixed 2.0.11 | 2.0.11 | 2026-12-01 |
| [GHSA-gcq2-9pq2-cxqm](https://github.com/advisories/GHSA-gcq2-9pq2-cxqm) (CVE-2026-55603) | HIGH | http-proxy-middleware: multipart/form-data field injection via unescaped CRLF in \`fixRequestBody\` | introduced 3.0.4, fixed 3.0.7 | 3.0.7 | 2026-06-18 |
| [GHSA-gcq2-9pq2-cxqm](https://github.com/advisories/GHSA-gcq2-9pq2-cxqm) (CVE-2026-55603) | HIGH | http-proxy-middleware: multipart/form-data field injection via unescaped CRLF in \`fixRequestBody\` | introduced 4.0.0, fixed 4.1.1 | 4.1.1 | 2026-06-18 |
| [GHSA-64mm-vxmg-q3vj](https://github.com/advisories/GHSA-64mm-vxmg-q3vj) (CVE-2026-55602) | MODERATE | http-proxy-middleware \`router\` host+path substring matching allows Host-header-driven backend routing bypass | introduced 3.0.0, fixed 3.0.6 | 3.0.6 | 2026-06-18 |
| [GHSA-64mm-vxmg-q3vj](https://github.com/advisories/GHSA-64mm-vxmg-q3vj) (CVE-2026-55602) | MODERATE | http-proxy-middleware \`router\` host+path substring matching allows Host-header-driven backend routing bypass | introduced 4.0.0, fixed 4.1.0 | 4.1.0 | 2026-06-18 |
| [GHSA-64mm-vxmg-q3vj](https://github.com/advisories/GHSA-64mm-vxmg-q3vj) (CVE-2026-55602) | MODERATE | http-proxy-middleware \`router\` host+path substring matching allows Host-header-driven backend routing bypass | introduced 0.16.0, fixed 2.0.10 | 2.0.10 | 2026-06-18 |
| [GHSA-4www-5p9h-95mh](https://github.com/advisories/GHSA-4www-5p9h-95mh) (CVE-2025-32996) | MODERATE | http-proxy-middleware can call writeBody twice because "else if" is not used | introduced 1.3.0, fixed 2.0.8 | 2.0.8 | 2025-04-15 |
| [GHSA-4www-5p9h-95mh](https://github.com/advisories/GHSA-4www-5p9h-95mh) (CVE-2025-32996) | MODERATE | http-proxy-middleware can call writeBody twice because "else if" is not used | introduced 3.0.0, fixed 3.0.4 | 3.0.4 | 2025-04-15 |
| [GHSA-9gqv-wp59-fq42](https://github.com/advisories/GHSA-9gqv-wp59-fq42) (CVE-2025-32997) | MODERATE | http-proxy-middleware allows fixRequestBody to proceed even if bodyParser has failed | introduced 1.3.0, fixed 2.0.9 | 2.0.9 | 2025-04-15 |
| [GHSA-9gqv-wp59-fq42](https://github.com/advisories/GHSA-9gqv-wp59-fq42) (CVE-2025-32997) | MODERATE | http-proxy-middleware allows fixRequestBody to proceed even if bodyParser has failed | introduced 3.0.0, fixed 3.0.5 | 3.0.5 | 2025-04-15 |
| [GHSA-c7qv-q95q-8v27](https://github.com/advisories/GHSA-c7qv-q95q-8v27) (CVE-2024-21536) | HIGH | Denial of service in http-proxy-middleware | introduced 0, fixed 2.0.7 | 2.0.7 | 2024-10-19 |
| [GHSA-c7qv-q95q-8v27](https://github.com/advisories/GHSA-c7qv-q95q-8v27) (CVE-2024-21536) | HIGH | Denial of service in http-proxy-middleware | introduced 3.0.0, fixed 3.0.3 | 3.0.3 | 2024-10-19 |
