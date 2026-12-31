---
id: "ghsa-package-npm-hono"
title: "hono"
aliases:
  - "npm/hono"
  - "hono (npm)"
  - "pkg:npm/hono"
ghsaPackage:
  ecosystem: "npm"
  name: "hono"
  advisories: 63
  low: 7
  moderate: 49
  high: 7
  latest: "2026-12-22"
---

# hono

Security advisories reviewed by GitHub for the npm package hono: 63 advisories (7 high, 49 moderate, 7 low), most recently published 2026-12-22. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=hono>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-fchq-xxfc-3c5m](https://github.com/advisories/GHSA-fchq-xxfc-3c5m) (CVE-2026-154431) | LOW | Hono: AWS Lambda adapters put the \`Host\` header into the request URL without a check, leading to path confusion behind an Application Load Balancer | introduced 0, fixed 4.13.26 | 4.13.26 | 2026-12-22 |
| [GHSA-wh4w-qw73-cw25](https://github.com/advisories/GHSA-wh4w-qw73-cw25) (withdrawn) | MODERATE | Duplicate Advisory: AWS Lambda adapters put the \`Host\` header into the request URL without a check, leading to path confusion behind an Application Load Balancer | introduced 0 |  | 2026-12-17 |
| [GHSA-46wx-v44x-9hh2](https://github.com/advisories/GHSA-46wx-v44x-9hh2) (CVE-2026-126355) | MODERATE | Hono: \`csrf()\` does not check requests sent by hyperlink auditing (\`text/ping\`) | introduced 0, fixed 4.13.16 | 4.13.16 | 2026-11-12 |
| [GHSA-4h7h-rv7c-7m2v](https://github.com/advisories/GHSA-4h7h-rv7c-7m2v) (CVE-2026-126356) | MODERATE | Hono: \`validator('form')\` skips validation for \`multipart/form-data\` requests with extra parameters | introduced 4.5.1, fixed 4.13.16 | 4.13.16 | 2026-11-12 |
| [GHSA-4m76-xfj5-7975](https://github.com/advisories/GHSA-4m76-xfj5-7975) (CVE-2026-126357) | MODERATE | Hono: \`mount()\` and \`app.mount()\` can forward a path that bypasses middleware scoped inside the mount prefix | introduced 0, fixed 4.13.16 | 4.13.16 | 2026-11-12 |
| [GHSA-h7mg-cq63-vhpq](https://github.com/advisories/GHSA-h7mg-cq63-vhpq) (CVE-2026-126358) | MODERATE | Hono: RegExpRouter skips wildcard middleware for some route sets and for paths with an encoded line terminator | introduced 4.1.4, fixed 4.13.16 | 4.13.16 | 2026-11-12 |
| [GHSA-3gg2-335m-rxc6](https://github.com/advisories/GHSA-3gg2-335m-rxc6) (CVE-2026-126359) | LOW | Hono: \`css\` helper does not escape a closing tag split between the template and an interpolated value, allowing HTML injection | introduced 3.12.0, fixed 4.13.16 | 4.13.16 | 2026-11-12 |
| [GHSA-5r4p-p66f-jhc7](https://github.com/advisories/GHSA-5r4p-p66f-jhc7) (CVE-2026-111757) | MODERATE | Hono: \`serveStatic\` decodes the request path a second time, leading to bypass of middleware on static paths | introduced 4.12.4, fixed 4.13.11 | 4.13.11 | 2026-10-20 |
| [GHSA-hxh3-vqpv-xpqv](https://github.com/advisories/GHSA-hxh3-vqpv-xpqv) (CVE-2026-93981) | MODERATE | hono/jsx renders plain strings unescaped in boundary components, leading to XSS | introduced 0, fixed 4.13.7 | 4.13.7 | 2026-09-30 |
| [GHSA-6623-4q32-82v8](https://github.com/advisories/GHSA-6623-4q32-82v8) (withdrawn) | LOW | Duplicate Advisory: hono/jsx renders plain strings unescaped in boundary components, leading to XSS | introduced 0 |  | 2026-09-19 |
| [GHSA-gqvv-2mrq-wpjv](https://github.com/advisories/GHSA-gqvv-2mrq-wpjv) (CVE-2026-84365) | MODERATE | Hono: Incomplete fix for CVE-2026-39408: \`toSSG()\` still writes files outside the output directory | introduced 0, fixed 4.13.5 | 4.13.5 | 2026-09-08 |
| [GHSA-g6gw-c38x-mqfc](https://github.com/advisories/GHSA-g6gw-c38x-mqfc) (CVE-2026-84364) | MODERATE | Hono: Unbounded dot-notation nesting in \`parseBody()\` can cause memory exhaustion | introduced 0, fixed 4.13.5 | 4.13.5 | 2026-09-08 |
| [GHSA-crvj-82cr-hjcx](https://github.com/advisories/GHSA-crvj-82cr-hjcx) (CVE-2026-84363) | MODERATE | Hono: Query parser reads parameters after the URL fragment, causing cache-key and proxy interpretation differentials | introduced 0, fixed 4.13.5 | 4.13.5 | 2026-09-08 |
| [GHSA-f23p-vx2j-j53r](https://github.com/advisories/GHSA-f23p-vx2j-j53r) (CVE-2026-71850) | MODERATE | Hono: \`memo()\` retains SSR output across requests, leading to cross-user data disclosure | introduced 3.8.0, fixed 4.12.34 | 4.12.34 | 2026-08-07 |
| [GHSA-79qm-7rj5-m7r9](https://github.com/advisories/GHSA-79qm-7rj5-m7r9) (CVE-2026-71849) | LOW | Hono: Proxy Helper does not remove response headers listed in the \`Connection\` header | introduced 4.7.0, fixed 4.12.34 | 4.12.34 | 2026-08-07 |
| [GHSA-54fx-42gc-7vw4](https://github.com/advisories/GHSA-54fx-42gc-7vw4) (CVE-2026-71848) | MODERATE | Hono: Algorithmic Complexity DoS in Language Middleware | introduced 4.12.0, fixed 4.12.34 | 4.12.34 | 2026-08-07 |
| [GHSA-8j4g-w8fx-2239](https://github.com/advisories/GHSA-8j4g-w8fx-2239) (CVE-2026-69207) | MODERATE | Hono: ReDoS in CORS middleware via Access-Control-Request-Headers | introduced 0, fixed 4.12.34 | 4.12.34 | 2026-08-03 |
| [GHSA-hvrm-45r6-mjfj](https://github.com/advisories/GHSA-hvrm-45r6-mjfj) (CVE-2026-59896) | MODERATE | hono/jsx does not isolate context per request, leading to cross-request data disclosure | introduced 4.11.8, fixed 4.12.27 | 4.12.27 | 2026-07-21 |
| [GHSA-w62v-xxxg-mg59](https://github.com/advisories/GHSA-w62v-xxxg-mg59) (CVE-2026-59895) | MODERATE | Hono: Server-Side XSS via JSX Escaping Bypass in cx() Utility | introduced 4.0.0, fixed 4.12.27 | 4.12.27 | 2026-07-21 |
| [GHSA-xgm2-5f3f-mvvc](https://github.com/advisories/GHSA-xgm2-5f3f-mvvc) (CVE-2026-59897) | MODERATE | Hono: API Gateway v1 adapter can drop a distinct repeated request header value during de-duplication | introduced 4.3.3, fixed 4.12.27 | 4.12.27 | 2026-07-21 |
| [GHSA-3wcj-gjvf-fvch](https://github.com/advisories/GHSA-3wcj-gjvf-fvch) (withdrawn) | MODERATE | Duplicate Advisory: Hono vulnerable to Prototype Pollution possible through \_\_proto\_\_ key allowed in parseBody(\{ dot: true \}) | introduced 0 |  | 2026-07-11 |
| [GHSA-cw3j-28qq-x3xh](https://github.com/advisories/GHSA-cw3j-28qq-x3xh) (withdrawn) | MODERATE | Duplicate Advisory: Hono vulnerable to Vary Header Injection leading to potential CORS Bypass | introduced 0 |  | 2026-07-01 |
| [GHSA-55cm-p4ww-685g](https://github.com/advisories/GHSA-55cm-p4ww-685g) (withdrawn) | MODERATE | Duplicate Advisory: Hono missing validation of cookie name on write path in setCookie() | introduced 0, fixed 4.12.12 | 4.12.12 | 2026-06-23 |
| [GHSA-rv63-4mwf-qqc2](https://github.com/advisories/GHSA-rv63-4mwf-qqc2) (CVE-2026-54288) | MODERATE | hono: Body Limit Middleware can be bypassed on AWS Lambda by understating \`Content-Length\` | introduced 0, fixed 4.12.25 | 4.12.25 | 2026-06-16 |
| [GHSA-wgpf-jwqj-8h8p](https://github.com/advisories/GHSA-wgpf-jwqj-8h8p) (CVE-2026-54289) | MODERATE | hono: Lambda@Edge adapter keeps only the last value of a repeated request header, dropping the rest | introduced 0, fixed 4.12.25 | 4.12.25 | 2026-06-16 |
| [GHSA-88fw-hqm2-52qc](https://github.com/advisories/GHSA-88fw-hqm2-52qc) (CVE-2026-54290) | HIGH | hono: CORS Middleware reflects any Origin with credentials when \`origin\` defaults to the wildcard | introduced 0, fixed 4.12.25 | 4.12.25 | 2026-06-16 |
| [GHSA-wwfh-h76j-fc44](https://github.com/advisories/GHSA-wwfh-h76j-fc44) (CVE-2026-54286) | MODERATE | hono: Path traversal in \`serve-static\` on Windows via encoded backslash (\`%5C\`) | introduced 0, fixed 4.12.25 | 4.12.25 | 2026-06-16 |
| [GHSA-j6c9-x7qj-28xf](https://github.com/advisories/GHSA-j6c9-x7qj-28xf) (CVE-2026-54287) | MODERATE | hono: AWS Lambda adapter merges multiple \`Set-Cookie\` headers into one value, dropping cookies on ALB single-header and Lattice | introduced 0, fixed 4.12.25 | 4.12.25 | 2026-06-16 |
| [GHSA-2gcr-mfcq-wcc3](https://github.com/advisories/GHSA-2gcr-mfcq-wcc3) (CVE-2026-47676) | MODERATE | Hono: app.mount() strips mount prefix using undecoded path, causing incorrect routing for percent-encoded paths | introduced 0, fixed 4.12.21 | 4.12.21 | 2026-06-04 |
| [GHSA-xrhx-7g5j-rcj5](https://github.com/advisories/GHSA-xrhx-7g5j-rcj5) (CVE-2026-47674) | MODERATE | Hono: IP Restriction bypasses static deny rules for non-canonical IPv6 | introduced 0, fixed 4.12.21 | 4.12.21 | 2026-06-04 |
| [GHSA-3hrh-pfw6-9m5x](https://github.com/advisories/GHSA-3hrh-pfw6-9m5x) (CVE-2026-47675) | MODERATE | Hono: Cookie helper does not sanitize sameSite and priority, allowing Set-Cookie injection | introduced 0, fixed 4.12.21 | 4.12.21 | 2026-06-04 |
| [GHSA-f577-qrjj-4474](https://github.com/advisories/GHSA-f577-qrjj-4474) (CVE-2026-47673) | MODERATE | Hono: JWT middleware accepts any Authorization scheme, not only Bearer | introduced 0, fixed 4.12.21 | 4.12.21 | 2026-06-04 |
| [GHSA-qp7p-654g-cw7p](https://github.com/advisories/GHSA-qp7p-654g-cw7p) (CVE-2026-44458) | MODERATE | Hono has CSS Declaration Injection via Style Object Values in JSX SSR | introduced 0, fixed 4.12.18 | 4.12.18 | 2026-05-09 |
| [GHSA-hm8q-7f3q-5f36](https://github.com/advisories/GHSA-hm8q-7f3q-5f36) (CVE-2026-44459) | LOW | Hono has improper validation of NumericDate claims (exp, nbf, iat) in JWT verify() | introduced 0, fixed 4.12.18 | 4.12.18 | 2026-05-09 |
| [GHSA-p77w-8qqv-26rm](https://github.com/advisories/GHSA-p77w-8qqv-26rm) (CVE-2026-44457) | MODERATE | Hono's Cache Middleware ignores Vary: Authorization / Vary: Cookie leading to cross-user cache leakage | introduced 0, fixed 4.12.18 | 4.12.18 | 2026-05-09 |
| [GHSA-9vqf-7f2p-gf9v](https://github.com/advisories/GHSA-9vqf-7f2p-gf9v) (CVE-2026-44456) | MODERATE | Hono: bodyLimit() can be bypassed for chunked / unknown-length requests | introduced 0, fixed 4.12.16 | 4.12.16 | 2026-05-06 |
| [GHSA-69xw-7hcm-h432](https://github.com/advisories/GHSA-69xw-7hcm-h432) (CVE-2026-44455) | MODERATE | hono/jsx has Unvalidated JSX Tag Names that May Allow HTML Injection | introduced 0, fixed 4.12.16 | 4.12.16 | 2026-05-06 |
| [GHSA-458j-xx4x-4375](https://github.com/advisories/GHSA-458j-xx4x-4375) (CVE-2026-56761) | MODERATE | hono Improperly Handles JSX Attribute Names Allows HTML Injection in hono/jsx SSR | introduced 0, fixed 4.12.14 | 4.12.14 | 2026-04-16 |
| [GHSA-r5rp-j6wh-rvv4](https://github.com/advisories/GHSA-r5rp-j6wh-rvv4) (CVE-2026-39410) | MODERATE | Hono: Non-breaking space prefix bypass in cookie name handling in getCookie() | introduced 0, fixed 4.12.12 | 4.12.12 | 2026-04-08 |
| [GHSA-xpcf-pg52-r92g](https://github.com/advisories/GHSA-xpcf-pg52-r92g) (CVE-2026-39409) | MODERATE | Hono has incorrect IP matching in ipRestriction() for IPv4-mapped IPv6 addresses | introduced 0, fixed 4.12.12 | 4.12.12 | 2026-04-08 |
| [GHSA-26pp-8wgv-hjvm](https://github.com/advisories/GHSA-26pp-8wgv-hjvm) (CVE-2026-56762) | MODERATE | Hono missing validation of cookie name on write path in setCookie() | introduced 0, fixed 4.12.12 | 4.12.12 | 2026-04-08 |
| [GHSA-xf4j-xp2r-rqqx](https://github.com/advisories/GHSA-xf4j-xp2r-rqqx) (CVE-2026-39408) | MODERATE | Hono: Path traversal in toSSG() allows writing files outside the output directory | introduced 4.0.0, fixed 4.12.12 | 4.12.12 | 2026-04-08 |
| [GHSA-wmmm-f939-6g9c](https://github.com/advisories/GHSA-wmmm-f939-6g9c) (CVE-2026-39407) | MODERATE | Hono: Middleware bypass via repeated slashes in serveStatic | introduced 0, fixed 4.12.12 | 4.12.12 | 2026-04-08 |
| [GHSA-v8w9-8mx6-g223](https://github.com/advisories/GHSA-v8w9-8mx6-g223) (CVE-2026-56763) | MODERATE | Hono vulnerable to Prototype Pollution possible through \_\_proto\_\_ key allowed in parseBody(\{ dot: true \}) | introduced 0, fixed 4.12.7 | 4.12.7 | 2026-03-11 |
| [GHSA-5pq2-9x2x-5p6w](https://github.com/advisories/GHSA-5pq2-9x2x-5p6w) (CVE-2026-29086) | MODERATE | Hono Vulnerable to Cookie Attribute Injection via Unsanitized domain and path in setCookie() | introduced 0, fixed 4.12.4 | 4.12.4 | 2026-03-04 |
| [GHSA-p6xx-57qc-3wxr](https://github.com/advisories/GHSA-p6xx-57qc-3wxr) (CVE-2026-29085) | MODERATE | Hono Vulnerable to SSE Control Field Injection via CR/LF in writeSSE() | introduced 0, fixed 4.12.4 | 4.12.4 | 2026-03-04 |
| [GHSA-q5qw-h33p-qvwr](https://github.com/advisories/GHSA-q5qw-h33p-qvwr) (CVE-2026-29045) | HIGH | Hono vulnerable to arbitrary file access via serveStatic vulnerability | introduced 0, fixed 4.12.4 | 4.12.4 | 2026-03-04 |
| [GHSA-xh87-mx6m-69f3](https://github.com/advisories/GHSA-xh87-mx6m-69f3) (CVE-2026-27700) | HIGH | Hono is Vulnerable to Authentication Bypass by IP Spoofing in AWS Lambda ALB conninfo | introduced 4.12.0, fixed 4.12.2 | 4.12.2 | 2026-02-25 |
| [GHSA-gq3j-xvxp-8hrf](https://github.com/advisories/GHSA-gq3j-xvxp-8hrf) | LOW | Hono added timing comparison hardening in basicAuth and bearerAuth | introduced 0, fixed 4.11.10 | 4.11.10 | 2026-02-19 |
| [GHSA-9r54-q6cx-xmh5](https://github.com/advisories/GHSA-9r54-q6cx-xmh5) (CVE-2026-24771) | MODERATE | Hono vulnerable to XSS through ErrorBoundary component | introduced 0, fixed 4.11.7 | 4.11.7 | 2026-01-28 |
| [GHSA-w332-q679-j88p](https://github.com/advisories/GHSA-w332-q679-j88p) (CVE-2026-24473) | MODERATE | Hono has an Arbitrary Key Read in Serve static Middleware (Cloudflare Workers Adapter) | introduced 0, fixed 4.11.7 | 4.11.7 | 2026-01-27 |
| [GHSA-6wqw-2p9w-4vw4](https://github.com/advisories/GHSA-6wqw-2p9w-4vw4) (CVE-2026-24472) | MODERATE | Hono cache middleware ignores "Cache-Control: private" leading to Web Cache Deception | introduced 0, fixed 4.11.7 | 4.11.7 | 2026-01-27 |
| [GHSA-r354-f388-2fhh](https://github.com/advisories/GHSA-r354-f388-2fhh) (CVE-2026-24398) | MODERATE | Hono IPv4 address validation bypass in IP Restriction Middleware allows IP spoofing | introduced 0, fixed 4.11.7 | 4.11.7 | 2026-01-27 |
| [GHSA-3vhc-576x-3qv4](https://github.com/advisories/GHSA-3vhc-576x-3qv4) (CVE-2026-22818) | HIGH | Hono JWK Auth Middleware has JWT algorithm confusion when JWK lacks "alg" (untrusted header.alg fallback) | introduced 0, fixed 4.11.4 | 4.11.4 | 2026-01-13 |
| [GHSA-f67f-6cw9-8mq4](https://github.com/advisories/GHSA-f67f-6cw9-8mq4) (CVE-2026-22817) | HIGH | Hono JWT Middleware's JWT Algorithm Confusion via Unsafe Default (HS256) Allows Token Forgery and Auth Bypass | introduced 0, fixed 4.11.4 | 4.11.4 | 2026-01-13 |
| [GHSA-q7jf-gf43-6x6p](https://github.com/advisories/GHSA-q7jf-gf43-6x6p) (CVE-2025-71381) | MODERATE | Hono vulnerable to Vary Header Injection leading to potential CORS Bypass | introduced 0, fixed 4.10.3 | 4.10.3 | 2025-10-24 |
| [GHSA-m732-5p4w-x69g](https://github.com/advisories/GHSA-m732-5p4w-x69g) (CVE-2025-62610) | HIGH | Hono Improper Authorization vulnerability | introduced 1.1.0, fixed 4.10.2 | 4.10.2 | 2025-10-22 |
| [GHSA-92vj-g62v-jqhh](https://github.com/advisories/GHSA-92vj-g62v-jqhh) (CVE-2025-59139) | MODERATE | Hono has Body Limit Middleware Bypass | introduced 0, fixed 4.9.7 | 4.9.7 | 2025-09-12 |
| [GHSA-9hp6-4448-45g2](https://github.com/advisories/GHSA-9hp6-4448-45g2) (CVE-2025-58362) | HIGH | Hono's flaw in URL path parsing could cause path confusion | introduced 4.8.0, fixed 4.9.6 | 4.9.6 | 2025-09-03 |
| [GHSA-2234-fmw7-43wr](https://github.com/advisories/GHSA-2234-fmw7-43wr) (CVE-2024-48913) | MODERATE | Hono allows bypass of CSRF Middleware by a request without Content-Type header. | introduced 0, fixed 4.6.5 | 4.6.5 | 2024-10-15 |
| [GHSA-rpfr-3m35-5vx5](https://github.com/advisories/GHSA-rpfr-3m35-5vx5) (CVE-2024-43787) | LOW | Hono CSRF middleware can be bypassed using crafted Content-Type header | introduced 0, fixed 4.5.8 | 4.5.8 | 2024-08-22 |
| [GHSA-3mpf-rcc7-5347](https://github.com/advisories/GHSA-3mpf-rcc7-5347) (CVE-2024-32869) | MODERATE | Hono vulnerable to Restricted Directory Traversal in serveStatic with deno | introduced 0, fixed 4.2.7 | 4.2.7 | 2024-04-23 |
| [GHSA-f6gv-hh8j-q8vq](https://github.com/advisories/GHSA-f6gv-hh8j-q8vq) (CVE-2023-50710) | MODERATE | Named path parameters can be overridden in TrieRouter | introduced 0, fixed 3.11.7 | 3.11.7 | 2023-12-15 |
