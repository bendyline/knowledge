---
id: "ghsa-package-npm-node-opcua"
title: "node-opcua"
aliases:
  - "npm/node-opcua"
  - "node-opcua (npm)"
  - "pkg:npm/node-opcua"
ghsaPackage:
  ecosystem: "npm"
  name: "node-opcua"
  advisories: 7
  critical: 1
  high: 6
  latest: "2026-11-10"
---

# node-opcua

Security advisories reviewed by GitHub for the npm package node-opcua: 7 advisories (1 critical, 6 high), most recently published 2026-11-10. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=node-opcua>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-xggf-m53x-jc3f](../../2026/11/GHSA-xggf-m53x-jc3f.md) (CVE-2026-95860) | CRITICAL | node-opcua: Namespace-Level RBAC Fail-Open - Anonymous Write/Call Bypass via Unbound \`DefaultRolePermissions | introduced 2.42.0, fixed 2.180.0 | 2.180.0 | 2026-11-10 |
| [GHSA-r2pf-9cw4-5j65](https://github.com/advisories/GHSA-r2pf-9cw4-5j65) (CVE-2026-68904) | HIGH | node-opcua: TCP Socket Leak (FIN-WAIT-2) via keepalive reconnection cycle - Resource Exhaustion | introduced 2.0.0, fixed 2.170.0 | 2.170.0 | 2026-09-16 |
| [GHSA-6wvw-vrw4-363w](https://github.com/advisories/GHSA-6wvw-vrw4-363w) (CVE-2026-54156) | HIGH | node-opcua: Unbounded nonce cache enables unauthenticated heap exhaustion DoS | introduced 0, fixed 2.166.0 | 2.166.0 | 2026-08-20 |
| [GHSA-mq36-523m-x7vv](https://github.com/advisories/GHSA-mq36-523m-x7vv) (CVE-2026-54155) | HIGH | node-opcua missing nonce verification in UserNameIdentityToken authentication | introduced 0, last_affected 2.165.0 |  | 2026-08-20 |
| [GHSA-vh4f-fgpp-x8x2](https://github.com/advisories/GHSA-vh4f-fgpp-x8x2) (CVE-2022-24375) | HIGH | node-opcua DoS when bypassing limitations for excessive memory consumption | introduced 0, fixed 2.74.0 | 2.74.0 | 2022-08-25 |
| [GHSA-4hr4-pjjh-2q2w](https://github.com/advisories/GHSA-4hr4-pjjh-2q2w) (CVE-2022-21208) | HIGH | Uncontrolled Resource Consumption in node-opcua | introduced 0, fixed 2.74.0 | 2.74.0 | 2022-08-24 |
| [GHSA-qpgc-xh7j-52q8](https://github.com/advisories/GHSA-qpgc-xh7j-52q8) (CVE-2022-25231) | HIGH | node-opcua DoS vulnerability via message with memory allocation that exceeds v8's memory limit | introduced 0, fixed 2.74.0 | 2.74.0 | 2022-08-24 |
