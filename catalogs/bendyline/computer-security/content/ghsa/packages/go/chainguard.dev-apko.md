---
id: "ghsa-package-go-chainguard.dev-apko"
title: "chainguard.dev/apko"
aliases:
  - "Go/chainguard.dev/apko"
  - "chainguard.dev/apko (Go)"
  - "pkg:golang/chainguard.dev/apko"
  - "apko"
ghsaPackage:
  ecosystem: "Go"
  name: "chainguard.dev/apko"
  advisories: 8
  high: 6
  moderate: 2
  latest: "2026-07-10"
---

# chainguard.dev/apko

Security advisories reviewed by GitHub for the Go package chainguard.dev/apko: 8 advisories (6 high, 2 moderate), most recently published 2026-07-10. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=chainguard.dev%2Fapko>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-fpg8-7664-jc5q](https://github.com/advisories/GHSA-fpg8-7664-jc5q) (CVE-2026-54174) | HIGH | melange: Incomplete package integrity verification allows data section substitution | introduced 0, fixed 1.2.9 | 1.2.9 | 2026-07-10 |
| [GHSA-hcwr-pq9g-rq3m](https://github.com/advisories/GHSA-hcwr-pq9g-rq3m) (CVE-2026-42575) | HIGH | apko doesn't verify downloaded apk packages against APKINDEX checksum (package substitution possible) | introduced 0, fixed 1.2.7 | 1.2.7 | 2026-05-04 |
| [GHSA-qq3r-w4hj-gjp6](https://github.com/advisories/GHSA-qq3r-w4hj-gjp6) (CVE-2026-42574) | HIGH | apko dirFS has a symlink-following path traversal that allows multiple entry points to escape the build root | introduced 0.14.8, fixed 1.2.5 | 1.2.5 | 2026-05-04 |
| [GHSA-m7hm-vm4x-28jf](https://github.com/advisories/GHSA-m7hm-vm4x-28jf) (CVE-2026-42576) | MODERATE | apko \`DiscoverKeys\` has a panic on non-rsa jwks key that causes crash during key discovery | introduced 0, fixed 1.2.7 | 1.2.7 | 2026-05-04 |
| [GHSA-6p9p-q6wh-9j89](https://github.com/advisories/GHSA-6p9p-q6wh-9j89) (CVE-2026-25122) | MODERATE | apko affected by unbounded resource consumption in expandapk.Split on attacker-controlled .apk streams | introduced 0.14.8, fixed 1.1.0 | 1.1.0 | 2026-02-03 |
| [GHSA-5g94-c2wx-8pxw](https://github.com/advisories/GHSA-5g94-c2wx-8pxw) (CVE-2026-25121) | HIGH | apko has a path traversal in apko dirFS which allows filesystem writes outside base | introduced 0.14.8, fixed 1.1.0 | 1.1.0 | 2026-02-03 |
| [GHSA-x6ph-r535-3vjw](https://github.com/advisories/GHSA-x6ph-r535-3vjw) (CVE-2025-53945) | HIGH | apko is vulnerable to attack through incorrect permissions in /etc/ld.so.cache and other files | introduced 0.27.0, fixed 0.29.5 | 0.29.5 | 2025-07-18 |
| [GHSA-v6mg-7f7p-qmqp](https://github.com/advisories/GHSA-v6mg-7f7p-qmqp) (CVE-2024-36127) | HIGH | apko Exposure of HTTP basic auth credentials in log output | introduced 0, fixed 0.14.5 | 0.14.5 | 2024-06-04 |
