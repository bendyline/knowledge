---
id: "ghsa-package-rubygems-websocket-driver"
title: "websocket-driver"
aliases:
  - "RubyGems/websocket-driver"
  - "websocket-driver (RubyGems)"
  - "pkg:gem/websocket-driver"
ghsaPackage:
  ecosystem: "RubyGems"
  name: "websocket-driver"
  advisories: 9
  high: 5
  critical: 1
  moderate: 3
  latest: "2026-12-04"
---

# websocket-driver

Security advisories reviewed by GitHub for the RubyGems package websocket-driver: 9 advisories (1 critical, 5 high, 3 moderate), most recently published 2026-12-04. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=RubyGems&q=websocket-driver>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-q3c8-h5pg-2836](../../2026/12/GHSA-q3c8-h5pg-2836.md) (CVE-2026-144293) | HIGH | websocket-driver: Excessive memory use caused by draft-75/76 buffering | introduced 0, fixed 0.9.2 | 0.9.2 | 2026-12-04 |
| [GHSA-xr87-hm5c-qpwp](../../2026/12/GHSA-xr87-hm5c-qpwp.md) (CVE-2026-144294) | HIGH | websocket-driver: Memory exhaustion triggered by client continuing to send message data after the server sent a Close frame | introduced 0, fixed 0.9.2 | 0.9.2 | 2026-12-04 |
| [GHSA-7c6x-34q5-4g2j](../../2026/12/GHSA-7c6x-34q5-4g2j.md) (CVE-2026-140015) | HIGH | websocket-driver: Memory exhaustion triggered by buffering of data received after socket is closed | introduced 0, fixed 0.9.1 | 0.9.1 | 2026-12-01 |
| [GHSA-pf93-24xc-xgxc](../../2026/12/GHSA-pf93-24xc-xgxc.md) (CVE-2026-140016) | CRITICAL | websocket-driver: Message corruption and denial of service triggered by crafted client message | introduced 0, fixed 0.9.0 | 0.9.0 | 2026-12-01 |
| [GHSA-5qm2-87xf-x3ff](../../2026/12/GHSA-5qm2-87xf-x3ff.md) (CVE-2026-140011) | HIGH | permessage-deflate-ruby: Memory exhaustion triggered by message decompression | introduced 0.5.0, fixed 0.9.0 | 0.9.0 | 2026-12-01 |
| [GHSA-2x63-gw47-w4mm](https://github.com/advisories/GHSA-2x63-gw47-w4mm) (CVE-2026-61666) | HIGH | websocket-driver-ruby: Denial of service via malformed Host header | introduced 0, fixed 0.8.2 | 0.8.2 | 2026-07-21 |
| [GHSA-8j3g-f24p-4mpw](https://github.com/advisories/GHSA-8j3g-f24p-4mpw) (CVE-2026-54465) | MODERATE | websocket-driver: Memory exhaustion in HTTP header parser | introduced 0, fixed 0.8.1 | 0.8.1 | 2026-07-15 |
| [GHSA-33ph-fccm-39pj](https://github.com/advisories/GHSA-33ph-fccm-39pj) (CVE-2026-54464) | MODERATE | websocket-driver: Resource limit bypass via message compression | introduced 0, fixed 0.8.1 | 0.8.1 | 2026-07-15 |
| [GHSA-ghhp-3qvg-889p](https://github.com/advisories/GHSA-ghhp-3qvg-889p) (CVE-2026-54463) | MODERATE | websocket-driver: Memory exhaustion via abuse of protocol length headers | introduced 0, fixed 0.8.1 | 0.8.1 | 2026-07-15 |
