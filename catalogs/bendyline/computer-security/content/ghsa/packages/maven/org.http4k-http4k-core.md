---
id: "ghsa-package-maven-org.http4k-http4k-core"
title: "org.http4k:http4k-core"
aliases:
  - "Maven/org.http4k:http4k-core"
  - "org.http4k:http4k-core (Maven)"
  - "pkg:maven/org.http4k/http4k-core"
  - "http4k-core"
ghsaPackage:
  ecosystem: "Maven"
  name: "org.http4k:http4k-core"
  advisories: 10
  high: 4
  moderate: 6
  latest: "2026-08-17"
---

# org.http4k\:http4k-core

Security advisories reviewed by GitHub for the Maven package org.http4k\:http4k-core: 10 advisories (4 high, 6 moderate), most recently published 2026-08-17. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Maven&q=org.http4k%3Ahttp4k-core>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-g4w2-6h2r-3m3w](https://github.com/advisories/GHSA-g4w2-6h2r-3m3w) (CVE-2026-53659) | HIGH | http4k: Unbounded gzip decompression in \`ServerFilters.GZip\` / \`RequestFilters.GunZip\` allowed memory-exhaustion DoS | introduced 6.0.0.0, fixed 6.49.0.0 | 6.49.0.0 | 2026-08-17 |
| [GHSA-g4w2-6h2r-3m3w](https://github.com/advisories/GHSA-g4w2-6h2r-3m3w) (CVE-2026-53659) | HIGH | http4k: Unbounded gzip decompression in \`ServerFilters.GZip\` / \`RequestFilters.GunZip\` allowed memory-exhaustion DoS | introduced 5.0.0.0, fixed 5.42.0.0 | 5.42.0.0 | 2026-08-17 |
| [GHSA-g4w2-6h2r-3m3w](https://github.com/advisories/GHSA-g4w2-6h2r-3m3w) (CVE-2026-53659) | HIGH | http4k: Unbounded gzip decompression in \`ServerFilters.GZip\` / \`RequestFilters.GunZip\` allowed memory-exhaustion DoS | introduced 0, last_affected 4.48.2.0 |  | 2026-08-17 |
| [GHSA-pr33-38xx-6r26](https://github.com/advisories/GHSA-pr33-38xx-6r26) | MODERATE | http4k: BasicCookieStorage\` (renamed \`InsecureCookieStorage\`) did not enforce RFC 6265 cookie scoping; new \`DefaultCookieStorage\` is now the default | introduced 6.0.0.0, fixed 6.48.0.0 | 6.48.0.0 | 2026-06-19 |
| [GHSA-pr33-38xx-6r26](https://github.com/advisories/GHSA-pr33-38xx-6r26) | MODERATE | http4k: BasicCookieStorage\` (renamed \`InsecureCookieStorage\`) did not enforce RFC 6265 cookie scoping; new \`DefaultCookieStorage\` is now the default | introduced 5.0.0.0, fixed 5.42.0.0 | 5.42.0.0 | 2026-06-19 |
| [GHSA-pr33-38xx-6r26](https://github.com/advisories/GHSA-pr33-38xx-6r26) | MODERATE | http4k: BasicCookieStorage\` (renamed \`InsecureCookieStorage\`) did not enforce RFC 6265 cookie scoping; new \`DefaultCookieStorage\` is now the default | introduced 0, fixed 4.51.0.0 | 4.51.0.0 | 2026-06-19 |
| [GHSA-m4w9-hjfw-vwj4](https://github.com/advisories/GHSA-m4w9-hjfw-vwj4) | HIGH | http4k: \`HmacSha256.hash\` (despite the \`Hmac\` naming) computed a plain unkeyed digest; clarified by deprecation in favour of \`Sha256.hash\` / \`Sha256.hmac\` | introduced 0, fixed 6.49.0.0 | 6.49.0.0 | 2026-06-19 |
| [GHSA-jrpc-7vxp-69p6](https://github.com/advisories/GHSA-jrpc-7vxp-69p6) | MODERATE | http4k: \`reverseProxy()\` defaulted to substring (\`Contains\`) matching on \`Host\`; tightened to \`Exact\` | introduced 6.0.0.0, fixed 6.49.0.0 | 6.49.0.0 | 2026-06-19 |
| [GHSA-jrpc-7vxp-69p6](https://github.com/advisories/GHSA-jrpc-7vxp-69p6) | MODERATE | http4k: \`reverseProxy()\` defaulted to substring (\`Contains\`) matching on \`Host\`; tightened to \`Exact\` | introduced 5.0.0.0, fixed 5.42.0.0 | 5.42.0.0 | 2026-06-19 |
| [GHSA-jrpc-7vxp-69p6](https://github.com/advisories/GHSA-jrpc-7vxp-69p6) | MODERATE | http4k: \`reverseProxy()\` defaulted to substring (\`Contains\`) matching on \`Host\`; tightened to \`Exact\` | introduced 0, fixed 4.51.0.0 | 4.51.0.0 | 2026-06-19 |
