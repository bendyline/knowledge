---
id: "ghsa-package-pypi-tornado"
title: "tornado"
aliases:
  - "PyPI/tornado"
  - "tornado (PyPI)"
  - "pkg:pypi/tornado"
ghsaPackage:
  ecosystem: "PyPI"
  name: "tornado"
  advisories: 28
  low: 4
  moderate: 11
  high: 13
  latest: "2026-11-13"
---

# tornado

Security advisories reviewed by GitHub for the PyPI package tornado: 28 advisories (13 high, 11 moderate, 4 low), most recently published 2026-11-13. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=tornado>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-5cjw-f85j-cv6r](https://github.com/advisories/GHSA-5cjw-f85j-cv6r) (CVE-2026-126347) | LOW | Tornado: Open redirect via triple-slash redirect paths | introduced 0, fixed 6.6.1 | 6.6.1 | 2026-11-13 |
| [GHSA-r4j5-9xpp-3985](https://github.com/advisories/GHSA-r4j5-9xpp-3985) (CVE-2026-115927) | MODERATE | Tornado: Event loop blocking and excess memory use from chunked bodies with many small chunks | introduced 0, fixed 6.6 | 6.6 | 2026-10-28 |
| [GHSA-pw9p-v7r6-gx4p](https://github.com/advisories/GHSA-pw9p-v7r6-gx4p) (CVE-2026-116578) | LOW | Tornado: Open redirect in RedirectHandler via protocol-relative URLs | introduced 0, fixed 6.6 | 6.6 | 2026-10-28 |
| [GHSA-pcg2-g6cj-q92c](https://github.com/advisories/GHSA-pcg2-g6cj-q92c) (CVE-2026-116577) | MODERATE | Tornado: Quadratic CPU usage when parsing HTTP headers with line folding | introduced 0, fixed 6.6 | 6.6 | 2026-10-28 |
| [GHSA-3hv7-mjh2-fv65](https://github.com/advisories/GHSA-3hv7-mjh2-fv65) | MODERATE | Tornado: Unbounded query-string argument count allows event-loop-stalling DoS | introduced 0, fixed 6.5.9 | 6.5.9 | 2026-09-30 |
| [GHSA-chx6-46f5-w4vp](https://github.com/advisories/GHSA-chx6-46f5-w4vp) | HIGH | tornado: CurlAsyncHTTPClient enforces no response-size limit — decompression bomb drives unbounded memory accumulation to OOM | introduced 0, fixed 6.5.9 | 6.5.9 | 2026-09-30 |
| [GHSA-c2m8-h5v5-343r](https://github.com/advisories/GHSA-c2m8-h5v5-343r) | HIGH | Tornado: StaticFileHandler follows symlinks outside static root (path traversal) | introduced 0, fixed 6.5.9 | 6.5.9 | 2026-09-30 |
| [GHSA-mpf4-983q-p7j4](https://github.com/advisories/GHSA-mpf4-983q-p7j4) (CVE-2026-82397) | HIGH | Tornado: Urlencoded body parsing omits max_num_fields, so one request can stall the event loop | introduced 0, fixed 6.5.8 | 6.5.8 | 2026-09-02 |
| [GHSA-8423-8fgw-73vq](https://github.com/advisories/GHSA-8423-8fgw-73vq) | MODERATE | tornado: multipart split() creates huge temp list before max_parts check -\> memory amplification DoS (httputil.py:34) | introduced 0, fixed 6.5.8 | 6.5.8 | 2026-09-01 |
| [GHSA-wwv5-g3v4-889x](https://github.com/advisories/GHSA-wwv5-g3v4-889x) | LOW | Tornado: Incomplete fix for CVE-2026-35536: cookie attribute injection re-opened via the legacy case-insensitive \`\*\*kwargs\` path in \`set_cookie\` | introduced 6.5.5, fixed 6.5.8 | 6.5.8 | 2026-09-01 |
| [GHSA-jhmp-mqwm-3gq8](https://github.com/advisories/GHSA-jhmp-mqwm-3gq8) (CVE-2025-67726) | HIGH | Tornado: Quadratic DoS via Crafted Multipart Parameters | introduced 0, fixed 6.5.3 | 6.5.3 | 2026-07-20 |
| [GHSA-c98p-7wgm-6p64](https://github.com/advisories/GHSA-c98p-7wgm-6p64) (CVE-2025-67725) | HIGH | Tornado: Quadratic DoS via Repeated Header Coalescing | introduced 0, fixed 6.5.3 | 6.5.3 | 2026-07-20 |
| [GHSA-pr2v-jx2c-wg9f](https://github.com/advisories/GHSA-pr2v-jx2c-wg9f) (CVE-2025-67724) | MODERATE | Tornado vulnerable to Header Injection and XSS via reason argument | introduced 0, fixed 6.5.3 | 6.5.3 | 2026-07-20 |
| [GHSA-pw6j-qg29-8w7f](https://github.com/advisories/GHSA-pw6j-qg29-8w7f) | MODERATE | Tornado: CurlAsyncHTTPClient leaks per-request credentials on handle reuse | introduced 0, fixed 6.5.7 | 6.5.7 | 2026-06-15 |
| [GHSA-3x9g-8vmp-wqvf](https://github.com/advisories/GHSA-3x9g-8vmp-wqvf) (CVE-2026-49853) | HIGH | Tornado: Authorization header forwarded across cross-origin redirects in SimpleAsyncHTTPClient | introduced 0, fixed 6.5.6 | 6.5.6 | 2026-06-15 |
| [GHSA-mgf9-4vpg-hj56](https://github.com/advisories/GHSA-mgf9-4vpg-hj56) (CVE-2026-49855) | HIGH | tornado AsyncHTTPClient accumulates decompressed chunks without size limit (gzip bomb) | introduced 0, fixed 6.5.6 | 6.5.6 | 2026-06-15 |
| [GHSA-cx3h-4qpv-8hc9](https://github.com/advisories/GHSA-cx3h-4qpv-8hc9) (CVE-2026-49854) | LOW | Tornado has out-of-bounds memory access via C extension | introduced 0, fixed 6.5.6 | 6.5.6 | 2026-06-12 |
| [GHSA-fqwm-6jpj-5wxc](https://github.com/advisories/GHSA-fqwm-6jpj-5wxc) (CVE-2026-35536) | HIGH | Tornado has cookie attribute injection via .RequestHandler.set_cookie | introduced 0, fixed 6.5.5 | 6.5.5 | 2026-04-03 |
| [GHSA-qjxf-f2mg-c6mc](https://github.com/advisories/GHSA-qjxf-f2mg-c6mc) (CVE-2026-31958) | HIGH | Tornado is vulnerable to DoS due to too many multipart parts | introduced 0, fixed 6.5.5 | 6.5.5 | 2026-03-12 |
| [GHSA-78cv-mqj4-43f7](https://github.com/advisories/GHSA-78cv-mqj4-43f7) | MODERATE | Tornado has incomplete validation of cookie attributes | introduced 0, fixed 6.5.5 | 6.5.5 | 2026-03-11 |
| [GHSA-7cx3-6m66-7c5m](https://github.com/advisories/GHSA-7cx3-6m66-7c5m) (CVE-2025-47287) | HIGH | Tornado vulnerable to excessive logging caused by malformed multipart form data | introduced 0, fixed 6.5 | 6.5 | 2025-05-16 |
| [GHSA-8w49-h785-mj3c](https://github.com/advisories/GHSA-8w49-h785-mj3c) (CVE-2024-52804) | HIGH | Tornado has an HTTP cookie parsing DoS vulnerability | introduced 0, fixed 6.4.2 | 6.4.2 | 2024-11-22 |
| [GHSA-w235-7p84-xx57](https://github.com/advisories/GHSA-w235-7p84-xx57) | MODERATE | Tornado has a CRLF injection in CurlAsyncHTTPClient headers | introduced 0, fixed 6.4.1 | 6.4.1 | 2024-06-06 |
| [GHSA-753j-mpmx-qq6g](https://github.com/advisories/GHSA-753j-mpmx-qq6g) | MODERATE | Inconsistent Interpretation of HTTP Requests ('HTTP Request/Response Smuggling') in tornado | introduced 0, fixed 6.4.1 | 6.4.1 | 2024-06-06 |
| [GHSA-qppv-j76h-2rpx](https://github.com/advisories/GHSA-qppv-j76h-2rpx) | MODERATE | Tornado vulnerable to HTTP request smuggling via improper parsing of \`Content-Length\` fields and chunk lengths | introduced 0, fixed 6.3.3 | 6.3.3 | 2023-08-14 |
| [GHSA-hj3f-6gcp-jg8j](https://github.com/advisories/GHSA-hj3f-6gcp-jg8j) (CVE-2023-28370) | MODERATE | Open redirect in Tornado | introduced 0, fixed 6.3.2 | 6.3.2 | 2023-05-25 |
| [GHSA-8vpw-mgpf-mpvv](https://github.com/advisories/GHSA-8vpw-mgpf-mpvv) (CVE-2014-9720) | HIGH | Tornado XSRF cookie allows side-channel attack against TLS (BREACH attack) | introduced 0, fixed 3.2.2 | 3.2.2 | 2022-05-17 |
| [GHSA-f7fv-v9rh-prvc](https://github.com/advisories/GHSA-f7fv-v9rh-prvc) (CVE-2012-2374) | HIGH | Tornado CRLF injection vulnerability | introduced 0, fixed 2.2.1 | 2.2.1 | 2022-05-17 |
