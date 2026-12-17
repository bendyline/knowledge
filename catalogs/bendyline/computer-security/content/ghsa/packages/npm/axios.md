---
id: "ghsa-package-npm-axios"
title: "axios"
aliases:
  - "npm/axios"
  - "axios (npm)"
  - "pkg:npm/axios"
ghsaPackage:
  ecosystem: "npm"
  name: "axios"
  advisories: 97
  moderate: 54
  high: 40
  low: 3
  latest: "2026-09-30"
---

# axios

Security advisories reviewed by GitHub for the npm package axios: 97 advisories (40 high, 54 moderate, 3 low), most recently published 2026-09-30. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=axios>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-j8rh-479h-cp32](https://github.com/advisories/GHSA-j8rh-479h-cp32) (CVE-2026-101904) | MODERATE | Axios: Header Injection via Inherited headers After Minimal Interceptor | introduced 1.0.0, fixed 1.20.0 | 1.20.0 | 2026-09-30 |
| [GHSA-4hqw-qxg8-jxx2](https://github.com/advisories/GHSA-4hqw-qxg8-jxx2) (CVE-2026-101900) | MODERATE | Axios: Fetch Adapter Header Injection via Inherited FormData getHeaders | introduced 1.12.0, fixed 1.20.0 | 1.20.0 | 2026-09-30 |
| [GHSA-m8m8-qj5v-23w3](../../2026/09/GHSA-m8m8-qj5v-23w3.md) (CVE-2026-101905) | HIGH | Axios: Node HTTP adapter prototype-pollution gadget allows request socket hijack via inherited createConnection | introduced 1.15.2, fixed 1.20.0 | 1.20.0 | 2026-09-30 |
| [GHSA-44g4-m2mj-wpvx](https://github.com/advisories/GHSA-44g4-m2mj-wpvx) (CVE-2026-101899) | MODERATE | Axios: CIDR-form NO_PROXY entries are ignored, causing proxy exclusion bypass for internal IP ranges | introduced 1.15.0, fixed 1.20.0 | 1.20.0 | 2026-09-30 |
| [GHSA-r4gj-5m52-g5wh](../../2026/09/GHSA-r4gj-5m52-g5wh.md) (CVE-2026-101907) | HIGH | Axios: maxRedirects: 0 is not enforced by the fetch adapter, allowing redirect-based SSRF | introduced 1.17.0, fixed 1.20.0 | 1.20.0 | 2026-09-30 |
| [GHSA-vh66-26gq-q6x8](https://github.com/advisories/GHSA-vh66-26gq-q6x8) (CVE-2026-101908) | MODERATE | Axios: Prototype pollution gadget in fetch adapter can alter outbound requests | introduced 1.7.0, fixed 1.20.0 | 1.20.0 | 2026-09-30 |
| [GHSA-9fr6-4gfg-395g](https://github.com/advisories/GHSA-9fr6-4gfg-395g) (CVE-2026-101902) | MODERATE | Axios: Prototype-Pollution Gadget in the Default Instance Allows Inherited Object.prototype.method to Override HTTP Method | introduced 0.27.2, fixed 0.34.0 | 0.34.0 | 2026-09-30 |
| [GHSA-9fr6-4gfg-395g](https://github.com/advisories/GHSA-9fr6-4gfg-395g) (CVE-2026-101902) | MODERATE | Axios: Prototype-Pollution Gadget in the Default Instance Allows Inherited Object.prototype.method to Override HTTP Method | introduced 1.0.0, fixed 1.20.0 | 1.20.0 | 2026-09-30 |
| [GHSA-c29m-xwm3-cm6r](../../2026/09/GHSA-c29m-xwm3-cm6r.md) (CVE-2026-101903) | HIGH | Axios: ReDoS in fromDataURI data: URL parser freezes the Node event loop (DoS) | introduced 1.16.1, fixed 1.20.0 | 1.20.0 | 2026-09-30 |
| [GHSA-mghh-pgcx-3jjj](../../2026/09/GHSA-mghh-pgcx-3jjj.md) (CVE-2026-101906) | HIGH | Axios: ReDoS (O(N²)) in shouldBypassProxy host normalization, reachable via untrusted redirect Location | introduced 1.15.0, fixed 1.20.0 | 1.20.0 | 2026-09-30 |
| [GHSA-x97p-jq2g-jp4f](../../2026/09/GHSA-x97p-jq2g-jp4f.md) (CVE-2026-101909) | HIGH | Axios: Prototype Pollution Gadget in axios toFormData Options | introduced 0.28.0, fixed 0.34.0 | 0.34.0 | 2026-09-30 |
| [GHSA-x97p-jq2g-jp4f](../../2026/09/GHSA-x97p-jq2g-jp4f.md) (CVE-2026-101909) | HIGH | Axios: Prototype Pollution Gadget in axios toFormData Options | introduced 1.15.1, fixed 1.20.0 | 1.20.0 | 2026-09-30 |
| [GHSA-3pq3-5fj3-cg6v](../../2026/09/GHSA-3pq3-5fj3-cg6v.md) (CVE-2026-101898) | HIGH | Axios: HTTP/2 adapter bypasses configured DNS lookup and proxy controls | introduced 1.13.0, fixed 1.20.0 | 1.20.0 | 2026-09-30 |
| [GHSA-542g-h47m-68v8](../../2026/09/GHSA-542g-h47m-68v8.md) (CVE-2026-101901) | HIGH | Axios: Denial of Service via Unhandled 'error' Event in HTTP/2 ClientHttp2Session Initialization | introduced 1.13.0, fixed 1.20.0 | 1.20.0 | 2026-09-30 |
| [GHSA-3mcp-22mf-vrw3](https://github.com/advisories/GHSA-3mcp-22mf-vrw3) (withdrawn) | MODERATE | Duplicate Advisory: Axios form serializer maxDepth bypass via \{\} metatoken | introduced 1.15.1 |  | 2026-08-01 |
| [GHSA-68jp-44vc-2x5h](https://github.com/advisories/GHSA-68jp-44vc-2x5h) (withdrawn) | HIGH | Duplicate Advisory: Axios Node HTTP adapter can use an inherited proxy after interceptor config cloning | introduced 1.15.2 |  | 2026-08-01 |
| [GHSA-9wx3-p993-35vp](https://github.com/advisories/GHSA-9wx3-p993-35vp) (withdrawn) | MODERATE | Duplicate Advisory: Axios: Nested axios option objects can consume polluted prototype values | introduced 1.0.0 |  | 2026-08-01 |
| [GHSA-38gx-cfqf-f652](https://github.com/advisories/GHSA-38gx-cfqf-f652) (withdrawn) | MODERATE | Duplicate Advisory: Axios: Prototype pollution auth subfields can inject Basic auth | introduced 1.15.2 |  | 2026-08-01 |
| [GHSA-39j5-w47m-2gmv](https://github.com/advisories/GHSA-39j5-w47m-2gmv) (withdrawn) | MODERATE | Duplicate Advisory: Axios: Fetch adapter \`ReadableStream\` uploads bypass \`maxBodyLength\` | introduced 1.7.0 |  | 2026-08-01 |
| [GHSA-4ww2-rjh2-xpv9](https://github.com/advisories/GHSA-4ww2-rjh2-xpv9) (withdrawn) | MODERATE | Duplicate Advisory: Axios: Deep formToJSON Key Recursion Can Cause Denial of Service | introduced 1.0.0 |  | 2026-08-01 |
| [GHSA-6hqm-hm2v-3p2p](https://github.com/advisories/GHSA-6hqm-hm2v-3p2p) (withdrawn) | MODERATE | Duplicate Advisory: Axios: NO_PROXY bypass for 0.0.0.0 local addresses in axios | introduced 1.0.0 |  | 2026-08-01 |
| [GHSA-f2r5-pqh9-r8f8](https://github.com/advisories/GHSA-f2r5-pqh9-r8f8) (withdrawn) | MODERATE | Duplicate Advisory: Axios: Prototype pollution gadgets can alter axios request construction | introduced 0 |  | 2026-08-01 |
| [GHSA-fq2j-3j99-rx65](https://github.com/advisories/GHSA-fq2j-3j99-rx65) (withdrawn) | MODERATE | Duplicate Advisory: Axios: Excessive recursion in formDataToJSON can cause denial of service | introduced 1.0.0 |  | 2026-08-01 |
| [GHSA-fqj3-h9pc-443h](https://github.com/advisories/GHSA-fqj3-h9pc-443h) (withdrawn) | MODERATE | Duplicate Advisory: Axios: HTTP/2 streamed uploads bypass \`maxBodyLength\` | introduced 1.13.0 |  | 2026-08-01 |
| [GHSA-gcfj-64vw-6mp9](https://github.com/advisories/GHSA-gcfj-64vw-6mp9) (CVE-2026-67320) | HIGH | Axios Node HTTP adapter can use an inherited proxy after interceptor config cloning | introduced 0.31.1, fixed 0.33.0 | 0.33.0 | 2026-07-20 |
| [GHSA-gcfj-64vw-6mp9](https://github.com/advisories/GHSA-gcfj-64vw-6mp9) (CVE-2026-67320) | HIGH | Axios Node HTTP adapter can use an inherited proxy after interceptor config cloning | introduced 1.15.2, fixed 1.18.0 | 1.18.0 | 2026-07-20 |
| [GHSA-hcpx-6fm6-wx23](https://github.com/advisories/GHSA-hcpx-6fm6-wx23) (CVE-2026-67321) | MODERATE | Axios form serializer maxDepth bypass via \{\} metatoken | introduced 0.31.1, fixed 0.33.0 | 0.33.0 | 2026-07-20 |
| [GHSA-hcpx-6fm6-wx23](https://github.com/advisories/GHSA-hcpx-6fm6-wx23) (CVE-2026-67321) | MODERATE | Axios form serializer maxDepth bypass via \{\} metatoken | introduced 1.15.1, fixed 1.18.0 | 1.18.0 | 2026-07-20 |
| [GHSA-7q8q-rj6j-mhjq](https://github.com/advisories/GHSA-7q8q-rj6j-mhjq) (CVE-2026-67319) | MODERATE | Axios: Nested axios option objects can consume polluted prototype values | introduced 0.8.0, fixed 0.33.0 | 0.33.0 | 2026-07-20 |
| [GHSA-7q8q-rj6j-mhjq](https://github.com/advisories/GHSA-7q8q-rj6j-mhjq) (CVE-2026-67319) | MODERATE | Axios: Nested axios option objects can consume polluted prototype values | introduced 1.0.0, fixed 1.18.0 | 1.18.0 | 2026-07-20 |
| [GHSA-mwf2-3pr3-8698](https://github.com/advisories/GHSA-mwf2-3pr3-8698) (CVE-2026-67318) | MODERATE | Axios: HTTP/2 streamed uploads bypass \`maxBodyLength\` | introduced 1.13.0, fixed 1.18.0 | 1.18.0 | 2026-07-20 |
| [GHSA-jqh4-m9w3-8hp9](https://github.com/advisories/GHSA-jqh4-m9w3-8hp9) (CVE-2026-67317) | MODERATE | Axios: Fetch adapter \`ReadableStream\` uploads bypass \`maxBodyLength\` | introduced 1.7.0, fixed 1.18.0 | 1.18.0 | 2026-07-20 |
| [GHSA-mmx7-hfxf-jppx](https://github.com/advisories/GHSA-mmx7-hfxf-jppx) (CVE-2026-67316) | MODERATE | Axios: Prototype pollution gadgets can alter axios request construction | introduced 1.0.0, fixed 1.18.0 | 1.18.0 | 2026-07-20 |
| [GHSA-mmx7-hfxf-jppx](https://github.com/advisories/GHSA-mmx7-hfxf-jppx) (CVE-2026-67316) | MODERATE | Axios: Prototype pollution gadgets can alter axios request construction | introduced 0, fixed 0.33.0 | 0.33.0 | 2026-07-20 |
| [GHSA-f4gw-2p7v-4548](https://github.com/advisories/GHSA-f4gw-2p7v-4548) (CVE-2026-67315) | MODERATE | Axios: NO_PROXY bypass for 0.0.0.0 local addresses in axios | introduced 1.15.0, fixed 1.18.0 | 1.18.0 | 2026-07-20 |
| [GHSA-f4gw-2p7v-4548](https://github.com/advisories/GHSA-f4gw-2p7v-4548) (CVE-2026-67315) | MODERATE | Axios: NO_PROXY bypass for 0.0.0.0 local addresses in axios | introduced 0.31.0, fixed 0.33.0 | 0.33.0 | 2026-07-20 |
| [GHSA-42h9-826w-cgv3](https://github.com/advisories/GHSA-42h9-826w-cgv3) (CVE-2026-67313) | MODERATE | Axios: Excessive recursion in formDataToJSON can cause denial of service | introduced 0.28.0, fixed 0.33.0 | 0.33.0 | 2026-07-20 |
| [GHSA-42h9-826w-cgv3](https://github.com/advisories/GHSA-42h9-826w-cgv3) (CVE-2026-67313) | MODERATE | Axios: Excessive recursion in formDataToJSON can cause denial of service | introduced 1.0.0, fixed 1.18.0 | 1.18.0 | 2026-07-20 |
| [GHSA-xj6q-8x83-jv6g](https://github.com/advisories/GHSA-xj6q-8x83-jv6g) (CVE-2026-67314) | MODERATE | Axios: Prototype pollution auth subfields can inject Basic auth | introduced 1.15.2, fixed 1.18.0 | 1.18.0 | 2026-07-20 |
| [GHSA-pmv8-rq9r-6j72](https://github.com/advisories/GHSA-pmv8-rq9r-6j72) (CVE-2026-67312) | MODERATE | Axios: Deep formToJSON Key Recursion Can Cause Denial of Service | introduced 0.28.0, fixed 0.33.0 | 0.33.0 | 2026-07-20 |
| [GHSA-pmv8-rq9r-6j72](https://github.com/advisories/GHSA-pmv8-rq9r-6j72) (CVE-2026-67312) | MODERATE | Axios: Deep formToJSON Key Recursion Can Cause Denial of Service | introduced 1.0.0, fixed 1.18.0 | 1.18.0 | 2026-07-20 |
| [GHSA-hfxv-24rg-xrqf](https://github.com/advisories/GHSA-hfxv-24rg-xrqf) (CVE-2026-44496) | HIGH | Axios: Regular Expression Denial of Service (ReDoS) via Cookie Name Injection | introduced 1.0.0, fixed 1.16.0 | 1.16.0 | 2026-06-04 |
| [GHSA-hfxv-24rg-xrqf](https://github.com/advisories/GHSA-hfxv-24rg-xrqf) (CVE-2026-44496) | HIGH | Axios: Regular Expression Denial of Service (ReDoS) via Cookie Name Injection | introduced 0, fixed 0.32.0 | 0.32.0 | 2026-06-04 |
| [GHSA-777c-7fjr-54vf](https://github.com/advisories/GHSA-777c-7fjr-54vf) (CVE-2026-44488) | HIGH | Allocation of Resources Without Limits or Throttling in Axios | introduced 1.7.0, fixed 1.16.0 | 1.16.0 | 2026-06-04 |
| [GHSA-p92q-9vqr-4j8v](https://github.com/advisories/GHSA-p92q-9vqr-4j8v) (CVE-2026-44487) | HIGH | Axios: Proxy-Authorization Credential Leak to Origin Server Across HTTP-to-HTTPS Redirect in Axios Node.js HTTP Adapter | introduced 1.0.0, fixed 1.16.0 | 1.16.0 | 2026-06-04 |
| [GHSA-p92q-9vqr-4j8v](https://github.com/advisories/GHSA-p92q-9vqr-4j8v) (CVE-2026-44487) | HIGH | Axios: Proxy-Authorization Credential Leak to Origin Server Across HTTP-to-HTTPS Redirect in Axios Node.js HTTP Adapter | introduced 0, fixed 0.32.0 | 0.32.0 | 2026-06-04 |
| [GHSA-j5f8-grm9-p9fc](https://github.com/advisories/GHSA-j5f8-grm9-p9fc) (CVE-2026-44486) | HIGH | Axios: Proxy-Authorization header leaks to redirect target when proxy is re-evaluated to direct connection | introduced 1.0.0, fixed 1.16.0 | 1.16.0 | 2026-06-04 |
| [GHSA-j5f8-grm9-p9fc](https://github.com/advisories/GHSA-j5f8-grm9-p9fc) (CVE-2026-44486) | HIGH | Axios: Proxy-Authorization header leaks to redirect target when proxy is re-evaluated to direct connection | introduced 0, fixed 0.32.0 | 0.32.0 | 2026-06-04 |
| [GHSA-3g43-6gmg-66jw](https://github.com/advisories/GHSA-3g43-6gmg-66jw) (CVE-2026-44495) | HIGH | axios Vulnerable to Credential Theft and Response Hijacking via Prototype Pollution Gadget in Config Merge | introduced 1.0.0, fixed 1.15.2 | 1.15.2 | 2026-05-29 |
| [GHSA-3g43-6gmg-66jw](https://github.com/advisories/GHSA-3g43-6gmg-66jw) (CVE-2026-44495) | HIGH | axios Vulnerable to Credential Theft and Response Hijacking via Prototype Pollution Gadget in Config Merge | introduced 0.19.0, fixed 0.31.1 | 0.31.1 | 2026-05-29 |
| [GHSA-35jp-ww65-95wh](https://github.com/advisories/GHSA-35jp-ww65-95wh) (CVE-2026-44494) | HIGH | axios Vulnerable to Full Man-in-the-Middle via Prototype Pollution Gadget in \`config.proxy\` | introduced 1.0.0, fixed 1.16.0 | 1.16.0 | 2026-05-29 |
| [GHSA-pjwm-pj3p-43mv](https://github.com/advisories/GHSA-pjwm-pj3p-43mv) (CVE-2026-44492) | HIGH | axios's shouldBypassProxy does not recognize IPv4-mapped IPv6 addresses, allowing NO_PROXY bypass (incomplete fix for CVE-2025-62718) | introduced 1.15.0, fixed 1.16.0 | 1.16.0 | 2026-05-29 |
| [GHSA-pjwm-pj3p-43mv](https://github.com/advisories/GHSA-pjwm-pj3p-43mv) (CVE-2026-44492) | HIGH | axios's shouldBypassProxy does not recognize IPv4-mapped IPv6 addresses, allowing NO_PROXY bypass (incomplete fix for CVE-2025-62718) | introduced 0, fixed 0.32.0 | 0.32.0 | 2026-05-29 |
| [GHSA-898c-q2cr-xwhg](https://github.com/advisories/GHSA-898c-q2cr-xwhg) (CVE-2026-44490) | MODERATE | axios has DoS & Header Injection via Prototype Pollution Read-Side Gadgets in axios merge functions | introduced 1.0.0, fixed 1.16.0 | 1.16.0 | 2026-05-29 |
| [GHSA-898c-q2cr-xwhg](https://github.com/advisories/GHSA-898c-q2cr-xwhg) (CVE-2026-44490) | MODERATE | axios has DoS & Header Injection via Prototype Pollution Read-Side Gadgets in axios merge functions | introduced 0, fixed 0.32.0 | 0.32.0 | 2026-05-29 |
| [GHSA-654m-c8p4-x5fp](https://github.com/advisories/GHSA-654m-c8p4-x5fp) (CVE-2026-44489) | LOW | Axios has a Patch Bypass: Proxy-Authorization Header Injection via Prototype Pollution — Incomplete Null-Prototype Fix | introduced 1.15.2, fixed 1.16.0; versions 1.15.2 | 1.16.0 | 2026-05-29 |
| [GHSA-445q-vr5w-6q77](https://github.com/advisories/GHSA-445q-vr5w-6q77) (CVE-2026-42037) | MODERATE | Axios: CRLF Injection in multipart/form-data body via unsanitized blob.type in formDataToStream | introduced 1.0.0, fixed 1.15.1 | 1.15.1 | 2026-05-05 |
| [GHSA-m7pr-hjqh-92cm](https://github.com/advisories/GHSA-m7pr-hjqh-92cm) (CVE-2026-42038) | MODERATE | Axios: no_proxy bypass via IP alias allows SSRF | introduced 1.0.0, fixed 1.15.1 | 1.15.1 | 2026-05-05 |
| [GHSA-m7pr-hjqh-92cm](https://github.com/advisories/GHSA-m7pr-hjqh-92cm) (CVE-2026-42038) | MODERATE | Axios: no_proxy bypass via IP alias allows SSRF | introduced 0, fixed 0.31.1 | 0.31.1 | 2026-05-05 |
| [GHSA-62hf-57xw-28j9](https://github.com/advisories/GHSA-62hf-57xw-28j9) (CVE-2026-42039) | MODERATE | Axios: unbounded recursion in toFormData causes DoS via deeply nested request data | introduced 1.0.0, fixed 1.15.1 | 1.15.1 | 2026-05-05 |
| [GHSA-62hf-57xw-28j9](https://github.com/advisories/GHSA-62hf-57xw-28j9) (CVE-2026-42039) | MODERATE | Axios: unbounded recursion in toFormData causes DoS via deeply nested request data | introduced 0, fixed 0.31.1 | 0.31.1 | 2026-05-05 |
| [GHSA-5c9x-8gcm-mpgx](https://github.com/advisories/GHSA-5c9x-8gcm-mpgx) (CVE-2026-42034) | MODERATE | Axios' HTTP adapter-streamed uploads bypass maxBodyLength when maxRedirects: 0 | introduced 1.0.0, fixed 1.15.1 | 1.15.1 | 2026-05-05 |
| [GHSA-5c9x-8gcm-mpgx](https://github.com/advisories/GHSA-5c9x-8gcm-mpgx) (CVE-2026-42034) | MODERATE | Axios' HTTP adapter-streamed uploads bypass maxBodyLength when maxRedirects: 0 | introduced 0, fixed 0.31.1 | 0.31.1 | 2026-05-05 |
| [GHSA-vf2m-468p-8v99](https://github.com/advisories/GHSA-vf2m-468p-8v99) (CVE-2026-42036) | MODERATE | Axios: HTTP adapter streamed responses bypass maxContentLength | introduced 1.0.0, fixed 1.15.1 | 1.15.1 | 2026-05-05 |
| [GHSA-vf2m-468p-8v99](https://github.com/advisories/GHSA-vf2m-468p-8v99) (CVE-2026-42036) | MODERATE | Axios: HTTP adapter streamed responses bypass maxContentLength | introduced 0, fixed 0.31.1 | 0.31.1 | 2026-05-05 |
| [GHSA-pf86-5x62-jrwf](https://github.com/advisories/GHSA-pf86-5x62-jrwf) (CVE-2026-42033) | HIGH | Axios: Prototype Pollution Gadgets - Response Tampering, Data Exfiltration, and Request Hijacking | introduced 1.0.0, fixed 1.15.1 | 1.15.1 | 2026-05-05 |
| [GHSA-pf86-5x62-jrwf](https://github.com/advisories/GHSA-pf86-5x62-jrwf) (CVE-2026-42033) | HIGH | Axios: Prototype Pollution Gadgets - Response Tampering, Data Exfiltration, and Request Hijacking | introduced 0, fixed 0.31.1 | 0.31.1 | 2026-05-05 |
| [GHSA-6chq-wfr3-2hj9](https://github.com/advisories/GHSA-6chq-wfr3-2hj9) (CVE-2026-42035) | HIGH | Axios: Header Injection via Prototype Pollution | introduced 1.0.0, fixed 1.15.1 | 1.15.1 | 2026-05-05 |
| [GHSA-6chq-wfr3-2hj9](https://github.com/advisories/GHSA-6chq-wfr3-2hj9) (CVE-2026-42035) | HIGH | Axios: Header Injection via Prototype Pollution | introduced 0, fixed 0.31.1 | 0.31.1 | 2026-05-05 |
| [GHSA-xx6v-rp6x-q39c](https://github.com/advisories/GHSA-xx6v-rp6x-q39c) (CVE-2026-42042) | MODERATE | Axios: XSRF Token Cross-Origin Leakage via Prototype Pollution Gadget in \`withXSRFToken\` Boolean Coercion | introduced 1.0.0, fixed 1.15.1 | 1.15.1 | 2026-05-05 |
| [GHSA-xx6v-rp6x-q39c](https://github.com/advisories/GHSA-xx6v-rp6x-q39c) (CVE-2026-42042) | MODERATE | Axios: XSRF Token Cross-Origin Leakage via Prototype Pollution Gadget in \`withXSRFToken\` Boolean Coercion | introduced 0, fixed 0.31.1 | 0.31.1 | 2026-05-05 |
| [GHSA-w9j2-pvgh-6h63](https://github.com/advisories/GHSA-w9j2-pvgh-6h63) (CVE-2026-42041) | MODERATE | Axios: Authentication Bypass via Prototype Pollution Gadget in \`validateStatus\` Merge Strategy | introduced 1.0.0, fixed 1.15.1 | 1.15.1 | 2026-05-05 |
| [GHSA-w9j2-pvgh-6h63](https://github.com/advisories/GHSA-w9j2-pvgh-6h63) (CVE-2026-42041) | MODERATE | Axios: Authentication Bypass via Prototype Pollution Gadget in \`validateStatus\` Merge Strategy | introduced 0, fixed 0.31.1 | 0.31.1 | 2026-05-05 |
| [GHSA-pmwg-cvhr-8vh7](https://github.com/advisories/GHSA-pmwg-cvhr-8vh7) (CVE-2026-42043) | HIGH | Axios: Incomplete Fix for CVE-2025-62718 — NO_PROXY Protection Bypassed via RFC 1122 Loopback Subnet (127.0.0.0/8) in Axios 1.15.0 | introduced 1.0.0, fixed 1.15.1 | 1.15.1 | 2026-05-05 |
| [GHSA-pmwg-cvhr-8vh7](https://github.com/advisories/GHSA-pmwg-cvhr-8vh7) (CVE-2026-42043) | HIGH | Axios: Incomplete Fix for CVE-2025-62718 — NO_PROXY Protection Bypassed via RFC 1122 Loopback Subnet (127.0.0.0/8) in Axios 1.15.0 | introduced 0, fixed 0.31.1 | 0.31.1 | 2026-05-05 |
| [GHSA-3w6x-2g7m-8v23](https://github.com/advisories/GHSA-3w6x-2g7m-8v23) (CVE-2026-42044) | MODERATE | Axios: Invisible JSON Response Tampering via Prototype Pollution Gadget in \`parseReviver\` | introduced 1.0.0, fixed 1.15.2 | 1.15.2 | 2026-05-05 |
| [GHSA-q8qp-cvcw-x6jj](https://github.com/advisories/GHSA-q8qp-cvcw-x6jj) (CVE-2026-42264) | HIGH | Axios has prototype pollution read-side gadgets in HTTP adapter that allow credential injection and request hijacking | introduced 1.0.0, fixed 1.15.2 | 1.15.2 | 2026-05-05 |
| [GHSA-xhjh-pmcv-23jw](https://github.com/advisories/GHSA-xhjh-pmcv-23jw) (CVE-2026-42040) | LOW | Axios: Null Byte Injection via Reverse-Encoding in AxiosURLSearchParams | introduced 1.0.0, fixed 1.15.1 | 1.15.1 | 2026-05-05 |
| [GHSA-xhjh-pmcv-23jw](https://github.com/advisories/GHSA-xhjh-pmcv-23jw) (CVE-2026-42040) | LOW | Axios: Null Byte Injection via Reverse-Encoding in AxiosURLSearchParams | introduced 0, fixed 0.31.1 | 0.31.1 | 2026-05-05 |
| [GHSA-fvcv-3m26-pcqx](https://github.com/advisories/GHSA-fvcv-3m26-pcqx) (CVE-2026-40175) | MODERATE | Axios has Unrestricted Cloud Metadata Exfiltration via Header Injection Chain | introduced 1.0.0, fixed 1.15.0 | 1.15.0 | 2026-04-10 |
| [GHSA-fvcv-3m26-pcqx](https://github.com/advisories/GHSA-fvcv-3m26-pcqx) (CVE-2026-40175) | MODERATE | Axios has Unrestricted Cloud Metadata Exfiltration via Header Injection Chain | introduced 0, fixed 0.31.0 | 0.31.0 | 2026-04-10 |
| [GHSA-3p68-rc4w-qgx5](https://github.com/advisories/GHSA-3p68-rc4w-qgx5) (CVE-2025-62718) | MODERATE | Axios has a NO_PROXY Hostname Normalization Bypass that Leads to SSRF | introduced 1.0.0, fixed 1.15.0 | 1.15.0 | 2026-04-09 |
| [GHSA-3p68-rc4w-qgx5](https://github.com/advisories/GHSA-3p68-rc4w-qgx5) (CVE-2025-62718) | MODERATE | Axios has a NO_PROXY Hostname Normalization Bypass that Leads to SSRF | introduced 0, fixed 0.31.0 | 0.31.0 | 2026-04-09 |
| [GHSA-qj83-cq47-w5f8](https://github.com/advisories/GHSA-qj83-cq47-w5f8) (CVE-2026-39865) | MODERATE | Axios HTTP/2 Session Cleanup State Corruption Vulnerability | introduced 1.13.0, fixed 1.13.2 | 1.13.2 | 2026-04-08 |
| [GHSA-43fc-jf86-j433](https://github.com/advisories/GHSA-43fc-jf86-j433) (CVE-2026-25639) | HIGH | Axios is Vulnerable to Denial of Service via \_\_proto\_\_ Key in mergeConfig | introduced 1.0.0, fixed 1.13.5 | 1.13.5 | 2026-02-09 |
| [GHSA-43fc-jf86-j433](https://github.com/advisories/GHSA-43fc-jf86-j433) (CVE-2026-25639) | HIGH | Axios is Vulnerable to Denial of Service via \_\_proto\_\_ Key in mergeConfig | introduced 0, fixed 0.30.3 | 0.30.3 | 2026-02-09 |
| [GHSA-4hjh-wcwx-xvwj](https://github.com/advisories/GHSA-4hjh-wcwx-xvwj) (CVE-2025-58754) | HIGH | Axios is vulnerable to DoS attack through lack of data size check | introduced 1.0.0, fixed 1.12.0 | 1.12.0 | 2025-09-11 |
| [GHSA-4hjh-wcwx-xvwj](https://github.com/advisories/GHSA-4hjh-wcwx-xvwj) (CVE-2025-58754) | HIGH | Axios is vulnerable to DoS attack through lack of data size check | introduced 0.28.0, fixed 0.30.2 | 0.30.2 | 2025-09-11 |
| [GHSA-rm8p-cx58-hcvx](https://github.com/advisories/GHSA-rm8p-cx58-hcvx) (CVE-2025-54371) (withdrawn) | HIGH | Withdrawn Advisory: Axios has Transitive Critical Vulnerability via form-data | introduced 1.10.0, fixed 1.11.0; versions 1.10.0 | 1.11.0 | 2025-07-23 |
| [GHSA-jr5f-v2jv-69x6](https://github.com/advisories/GHSA-jr5f-v2jv-69x6) (CVE-2025-27152) | HIGH | axios Requests Vulnerable To Possible SSRF and Credential Leakage via Absolute URL | introduced 1.0.0, fixed 1.8.2 | 1.8.2 | 2025-03-07 |
| [GHSA-jr5f-v2jv-69x6](https://github.com/advisories/GHSA-jr5f-v2jv-69x6) (CVE-2025-27152) | HIGH | axios Requests Vulnerable To Possible SSRF and Credential Leakage via Absolute URL | introduced 0, fixed 0.30.0 | 0.30.0 | 2025-03-07 |
| [GHSA-8hc4-vh64-cxmj](https://github.com/advisories/GHSA-8hc4-vh64-cxmj) (CVE-2024-39338) | HIGH | Server-Side Request Forgery in axios | introduced 1.3.2, fixed 1.7.4 | 1.7.4 | 2024-08-12 |
| [GHSA-wf5p-g6vw-rhxx](https://github.com/advisories/GHSA-wf5p-g6vw-rhxx) (CVE-2023-45857) | MODERATE | Axios Cross-Site Request Forgery Vulnerability | introduced 1.0.0, fixed 1.6.0 | 1.6.0 | 2023-11-08 |
| [GHSA-wf5p-g6vw-rhxx](https://github.com/advisories/GHSA-wf5p-g6vw-rhxx) (CVE-2023-45857) | MODERATE | Axios Cross-Site Request Forgery Vulnerability | introduced 0.8.1, fixed 0.28.0 | 0.28.0 | 2023-11-08 |
| [GHSA-cph5-m8f7-6c5x](https://github.com/advisories/GHSA-cph5-m8f7-6c5x) (CVE-2021-3749) | HIGH | axios Inefficient Regular Expression Complexity vulnerability | introduced 0, fixed 0.21.2 | 0.21.2 | 2021-09-01 |
| [GHSA-4w2v-q235-vp99](https://github.com/advisories/GHSA-4w2v-q235-vp99) (CVE-2020-28168) | MODERATE | Axios vulnerable to Server-Side Request Forgery | introduced 0, fixed 0.21.1 | 0.21.1 | 2021-01-04 |
| [GHSA-42xw-2xvc-qx8m](https://github.com/advisories/GHSA-42xw-2xvc-qx8m) (CVE-2019-10742) | HIGH | Denial of Service in axios | introduced 0, fixed 0.18.1 | 0.18.1 | 2019-05-29 |
