---
id: "ghsa-package-maven-org.asynchttpclient-async-http-client"
title: "org.asynchttpclient:async-http-client"
aliases:
  - "Maven/org.asynchttpclient:async-http-client"
  - "org.asynchttpclient:async-http-client (Maven)"
  - "pkg:maven/org.asynchttpclient/async-http-client"
  - "async-http-client"
ghsaPackage:
  ecosystem: "Maven"
  name: "org.asynchttpclient:async-http-client"
  advisories: 34
  moderate: 16
  high: 11
  low: 3
  critical: 4
  latest: "2026-10-08"
---

# org.asynchttpclient\:async-http-client

Security advisories reviewed by GitHub for the Maven package org.asynchttpclient\:async-http-client: 34 advisories (4 critical, 11 high, 16 moderate, 3 low), most recently published 2026-10-08. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Maven&q=org.asynchttpclient%3Aasync-http-client>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-2jwh-9rmr-j4xf](https://github.com/advisories/GHSA-2jwh-9rmr-j4xf) (CVE-2026-107228) | MODERATE | AsyncHttpClient CookieStore Silently Overrides Caller's Explicit Cookie Header via setHeader (Bypass of CVE-2024-53990 Fix) | introduced 3.0.0, fixed 3.0.14 | 3.0.14 | 2026-10-08 |
| [GHSA-2jwh-9rmr-j4xf](https://github.com/advisories/GHSA-2jwh-9rmr-j4xf) (CVE-2026-107228) | MODERATE | AsyncHttpClient CookieStore Silently Overrides Caller's Explicit Cookie Header via setHeader (Bypass of CVE-2024-53990 Fix) | introduced 2.1.0, last_affected 2.16.1 |  | 2026-10-08 |
| [GHSA-p2jm-6hj6-9rjg](https://github.com/advisories/GHSA-p2jm-6hj6-9rjg) (CVE-2026-107226) | MODERATE | AsyncHttpClient: Cookies received over plaintext HTTP can plant, overwrite or delete Secure cookies set over HTTPS | introduced 3.0.0, fixed 3.0.14 | 3.0.14 | 2026-10-08 |
| [GHSA-p2jm-6hj6-9rjg](https://github.com/advisories/GHSA-p2jm-6hj6-9rjg) (CVE-2026-107226) | MODERATE | AsyncHttpClient: Cookies received over plaintext HTTP can plant, overwrite or delete Secure cookies set over HTTPS | introduced 2.1.0, last_affected 2.16.1 |  | 2026-10-08 |
| [GHSA-x8v2-478q-2hvg](../../2026/10/GHSA-x8v2-478q-2hvg.md) (CVE-2026-107227) | HIGH | AsyncHttpClient: Unbounded WebSocket permessage-deflate decompression enables a decompression-bomb denial of service when compression is enabled | introduced 3.0.0, fixed 3.0.14 | 3.0.14 | 2026-10-08 |
| [GHSA-x8v2-478q-2hvg](../../2026/10/GHSA-x8v2-478q-2hvg.md) (CVE-2026-107227) | HIGH | AsyncHttpClient: Unbounded WebSocket permessage-deflate decompression enables a decompression-bomb denial of service when compression is enabled | introduced 2.2.0, last_affected 2.16.1 |  | 2026-10-08 |
| [GHSA-v2j5-22fr-j62r](../../2026/10/GHSA-v2j5-22fr-j62r.md) (CVE-2026-107230) | HIGH | AsyncHttpClient: Pooled connections can still be shared across NTLM, Negotiate and proxy logins | introduced 3.0.0, fixed 3.0.14 | 3.0.14 | 2026-10-08 |
| [GHSA-v2j5-22fr-j62r](../../2026/10/GHSA-v2j5-22fr-j62r.md) (CVE-2026-107230) | HIGH | AsyncHttpClient: Pooled connections can still be shared across NTLM, Negotiate and proxy logins | introduced 2.0.0, last_affected 2.16.1 |  | 2026-10-08 |
| [GHSA-mfj3-87qq-382v](https://github.com/advisories/GHSA-mfj3-87qq-382v) (CVE-2026-107283) | LOW | AsyncHttpClient: Digest authentication cnonce generated with a non-cryptographic random source | introduced 3.0.0, fixed 3.0.12 | 3.0.12 | 2026-10-08 |
| [GHSA-mfj3-87qq-382v](https://github.com/advisories/GHSA-mfj3-87qq-382v) (CVE-2026-107283) | LOW | AsyncHttpClient: Digest authentication cnonce generated with a non-cryptographic random source | introduced 2.0.0, fixed 2.16.1 | 2.16.1 | 2026-10-08 |
| [GHSA-3wp9-xfwm-rjjf](https://github.com/advisories/GHSA-3wp9-xfwm-rjjf) (CVE-2026-107285) | MODERATE | AsyncHttpClient: WebSocket proxy credentials sent to the origin server over a CONNECT tunnel | introduced 3.0.0, fixed 3.0.12 | 3.0.12 | 2026-10-08 |
| [GHSA-3wp9-xfwm-rjjf](https://github.com/advisories/GHSA-3wp9-xfwm-rjjf) (CVE-2026-107285) | MODERATE | AsyncHttpClient: WebSocket proxy credentials sent to the origin server over a CONNECT tunnel | introduced 2.0.0, fixed 2.16.1 | 2.16.1 | 2026-10-08 |
| [GHSA-f9m8-cv68-674w](https://github.com/advisories/GHSA-f9m8-cv68-674w) (CVE-2026-107280) | MODERATE | AsyncHttpClient: Cookie Domain attribute is not checked against the public suffix list, so a cookie can be set for co.uk | introduced 3.0.0, fixed 3.0.13 | 3.0.13 | 2026-10-08 |
| [GHSA-f9m8-cv68-674w](https://github.com/advisories/GHSA-f9m8-cv68-674w) (CVE-2026-107280) | MODERATE | AsyncHttpClient: Cookie Domain attribute is not checked against the public suffix list, so a cookie can be set for co.uk | introduced 2.0.0, fixed 2.16.1 | 2.16.1 | 2026-10-08 |
| [GHSA-jmqq-x5g9-9p2w](../../2026/10/GHSA-jmqq-x5g9-9p2w.md) (CVE-2026-107282) | CRITICAL | AsyncHttpClient: Replay to a different host sends the original host request and credentials to the new host | introduced 3.0.0, fixed 3.0.13 | 3.0.13 | 2026-10-08 |
| [GHSA-jmqq-x5g9-9p2w](../../2026/10/GHSA-jmqq-x5g9-9p2w.md) (CVE-2026-107282) | CRITICAL | AsyncHttpClient: Replay to a different host sends the original host request and credentials to the new host | introduced 2.0.0, fixed 2.16.1 | 2.16.1 | 2026-10-08 |
| [GHSA-rqf5-2wxv-rjf4](../../2026/10/GHSA-rqf5-2wxv-rjf4.md) (CVE-2026-107231) | HIGH | AsyncHttpClient: Digest challenge without a usable nonce downgrades to Basic and sends the password in cleartext | introduced 3.0.0.Beta1, fixed 3.0.13 | 3.0.13 | 2026-10-08 |
| [GHSA-rqf5-2wxv-rjf4](../../2026/10/GHSA-rqf5-2wxv-rjf4.md) (CVE-2026-107231) | HIGH | AsyncHttpClient: Digest challenge without a usable nonce downgrades to Basic and sends the password in cleartext | introduced 2.0.0, fixed 2.16.1 | 2.16.1 | 2026-10-08 |
| [GHSA-f8m2-889x-vw4x](https://github.com/advisories/GHSA-f8m2-889x-vw4x) (CVE-2026-85717) | MODERATE | AsyncHttpClient re-sends client-wide realm credentials to a cross-origin redirect target | introduced 3.0.9, fixed 3.0.12 | 3.0.12 | 2026-09-17 |
| [GHSA-f8m2-889x-vw4x](https://github.com/advisories/GHSA-f8m2-889x-vw4x) (CVE-2026-85717) | MODERATE | AsyncHttpClient re-sends client-wide realm credentials to a cross-origin redirect target | introduced 2.14.5, fixed 2.16.1 | 2.16.1 | 2026-09-17 |
| [GHSA-xr57-gcx8-52hf](https://github.com/advisories/GHSA-xr57-gcx8-52hf) (CVE-2026-85720) | MODERATE | AsyncHttpClient sends origin credentials to the proxy on the plaintext CONNECT request | introduced 3.0.0, fixed 3.0.12 | 3.0.12 | 2026-09-17 |
| [GHSA-xr57-gcx8-52hf](https://github.com/advisories/GHSA-xr57-gcx8-52hf) (CVE-2026-85720) | MODERATE | AsyncHttpClient sends origin credentials to the proxy on the plaintext CONNECT request | introduced 2.0.0, fixed 2.16.1 | 2.16.1 | 2026-09-17 |
| [GHSA-7grg-jcf7-rpmx](https://github.com/advisories/GHSA-7grg-jcf7-rpmx) (CVE-2026-85721) | HIGH | AsyncHttpClient's unbounded HTTP/1.1 response decompression enables a decompression-bomb denial of service | introduced 3.0.0, fixed 3.0.12 | 3.0.12 | 2026-09-17 |
| [GHSA-7grg-jcf7-rpmx](https://github.com/advisories/GHSA-7grg-jcf7-rpmx) (CVE-2026-85721) | HIGH | AsyncHttpClient's unbounded HTTP/1.1 response decompression enables a decompression-bomb denial of service | introduced 2.0.0, fixed 2.16.1 | 2.16.1 | 2026-09-17 |
| [GHSA-fj9w-c36g-h5x8](https://github.com/advisories/GHSA-fj9w-c36g-h5x8) (CVE-2026-85716) | LOW | AsyncHttpClient doesn't verify SCRAM and Digest mutual-authentication responses | introduced 3.0.8, fixed 3.0.12 | 3.0.12 | 2026-09-17 |
| [GHSA-m452-q8c9-rg2f](https://github.com/advisories/GHSA-m452-q8c9-rg2f) (CVE-2026-55688) | MODERATE | AsyncHttpClient stores cookie for an unrelated domain (cookie tossing) via ThreadSafeCookieStore | introduced 3.0.0.Beta1, fixed 3.0.11 | 3.0.11 | 2026-08-26 |
| [GHSA-m452-q8c9-rg2f](https://github.com/advisories/GHSA-m452-q8c9-rg2f) (CVE-2026-55688) | MODERATE | AsyncHttpClient stores cookie for an unrelated domain (cookie tossing) via ThreadSafeCookieStore | introduced 2.0.0, fixed 2.16.0 | 2.16.0 | 2026-08-26 |
| [GHSA-fmxf-pm6p-7xgm](https://github.com/advisories/GHSA-fmxf-pm6p-7xgm) (CVE-2026-45300) | HIGH | async-http-client: Cookie header not stripped on cross-origin redirect | introduced 3.0.0.Beta1, fixed 3.0.10 | 3.0.10 | 2026-05-18 |
| [GHSA-fmxf-pm6p-7xgm](https://github.com/advisories/GHSA-fmxf-pm6p-7xgm) (CVE-2026-45300) | HIGH | async-http-client: Cookie header not stripped on cross-origin redirect | introduced 2.0.0, fixed 2.15.0 | 2.15.0 | 2026-05-18 |
| [GHSA-cmxv-58fp-fm3g](https://github.com/advisories/GHSA-cmxv-58fp-fm3g) (CVE-2026-40490) | MODERATE | AsyncHttpClient leaks authorization credentials to untrusted domains on cross-origin redirects | introduced 3.0.0.Beta1, fixed 3.0.9 | 3.0.9 | 2026-04-14 |
| [GHSA-cmxv-58fp-fm3g](https://github.com/advisories/GHSA-cmxv-58fp-fm3g) (CVE-2026-40490) | MODERATE | AsyncHttpClient leaks authorization credentials to untrusted domains on cross-origin redirects | introduced 2.0.0, fixed 2.14.5 | 2.14.5 | 2026-04-14 |
| [GHSA-mfj5-cf8g-g2fv](https://github.com/advisories/GHSA-mfj5-cf8g-g2fv) (CVE-2024-53990) | CRITICAL | AsyncHttpClient (AHC) library's \`CookieStore\` replaces explicitly defined \`Cookie\`s | introduced 2.1.0, fixed 2.12.4 | 2.12.4 | 2024-12-02 |
| [GHSA-mfj5-cf8g-g2fv](https://github.com/advisories/GHSA-mfj5-cf8g-g2fv) (CVE-2024-53990) | CRITICAL | AsyncHttpClient (AHC) library's \`CookieStore\` replaces explicitly defined \`Cookie\`s | introduced 3.0.0.Beta1, fixed 3.0.1 | 3.0.1 | 2024-12-02 |
| [GHSA-93jq-624g-4p9p](https://github.com/advisories/GHSA-93jq-624g-4p9p) (CVE-2017-14063) | HIGH | Improper Input Validation in async-http-client | introduced 0, fixed 2.0.35 | 2.0.35 | 2018-10-19 |
