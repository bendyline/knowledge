---
id: "ghsa-package-npm-websocket-driver"
title: "websocket-driver"
aliases:
  - "npm/websocket-driver"
  - "websocket-driver (npm)"
  - "pkg:npm/websocket-driver"
ghsaPackage:
  ecosystem: "npm"
  name: "websocket-driver"
  advisories: 10
  high: 7
  critical: 2
  moderate: 1
  latest: "2026-12-04"
---

# websocket-driver

Security advisories reviewed by GitHub for the npm package websocket-driver: 10 advisories (2 critical, 7 high, 1 moderate), most recently published 2026-12-04. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=websocket-driver>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-mxfr-rg9v-vp3c](../../2026/12/GHSA-mxfr-rg9v-vp3c.md) (CVE-2026-144303) | HIGH | websocket-driver: Server crash triggered by client sending message data in the same TCP chunk as request headers | introduced 0, fixed 0.8.3 | 0.8.3 | 2026-12-04 |
| [GHSA-pgmr-8h6h-x8vv](../../2026/12/GHSA-pgmr-8h6h-x8vv.md) (CVE-2026-144302) | HIGH | websocket-driver: Memory exhaustion triggered by client continuing to send message data after the server sent a Close frame | introduced 0, fixed 0.8.3 | 0.8.3 | 2026-12-04 |
| [GHSA-j7r2-xppq-m353](../../2026/12/GHSA-j7r2-xppq-m353.md) (CVE-2026-140000) | HIGH | websocket-driver: Memory exhaustion triggered by small fragment frames holding long-lived references to TCP reads | introduced 0, fixed 0.8.2 | 0.8.2 | 2026-12-03 |
| [GHSA-7487-9gcw-9w8w](../../2026/12/GHSA-7487-9gcw-9w8w.md) (CVE-2026-140001) | HIGH | websocket-driver: Memory exhaustion triggered by buffering of zero-length fragmented frames | introduced 0, fixed 0.8.1 | 0.8.1 | 2026-12-01 |
| [GHSA-v674-7268-hvqh](../../2026/12/GHSA-v674-7268-hvqh.md) (CVE-2026-140002) | HIGH | websocket-driver: Memory exhaustion triggered by buffering of data received after socket is closed | introduced 0, fixed 0.8.1 | 0.8.1 | 2026-12-01 |
| [GHSA-c4gv-fww2-jp3r](../../2026/12/GHSA-c4gv-fww2-jp3r.md) (CVE-2026-140003) | HIGH | websocket-driver: Denial of service triggered by malformed Sec-WebSocket-Key1 header | introduced 0, fixed 0.8.0 | 0.8.0 | 2026-12-01 |
| [GHSA-v36f-rjg3-3v46](../../2026/12/GHSA-v36f-rjg3-3v46.md) (CVE-2026-140004) | CRITICAL | websocket-driver: Message corruption and denial of service triggered by crafted client message | introduced 0, fixed 0.8.0 | 0.8.0 | 2026-12-01 |
| [GHSA-9g4r-f5gq-qjrr](../../2026/12/GHSA-9g4r-f5gq-qjrr.md) (CVE-2026-140005) | HIGH | websocket-driver: Denial of service triggered by client sending a single pong frame | introduced 0, fixed 0.8.0 | 0.8.0 | 2026-12-01 |
| [GHSA-mp7j-qc5w-4988](https://github.com/advisories/GHSA-mp7j-qc5w-4988) (CVE-2026-54490) | MODERATE | websocket-driver: Resource limit bypass via message compression | introduced 0, fixed 0.7.5 | 0.7.5 | 2026-07-15 |
| [GHSA-xv26-6w52-cph6](https://github.com/advisories/GHSA-xv26-6w52-cph6) (CVE-2026-54466) | CRITICAL | websocket-driver: Message corruption via abuse of protocol length headers | introduced 0, fixed 0.7.5 | 0.7.5 | 2026-07-15 |
