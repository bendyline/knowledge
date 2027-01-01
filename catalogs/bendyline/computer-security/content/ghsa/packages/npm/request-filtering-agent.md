---
id: "ghsa-package-npm-request-filtering-agent"
title: "request-filtering-agent"
aliases:
  - "npm/request-filtering-agent"
  - "request-filtering-agent (npm)"
  - "pkg:npm/request-filtering-agent"
ghsaPackage:
  ecosystem: "npm"
  name: "request-filtering-agent"
  advisories: 2
  high: 1
  moderate: 1
  latest: "2026-09-22"
---

# request-filtering-agent

Security advisories reviewed by GitHub for the npm package request-filtering-agent: 2 advisories (1 high, 1 moderate), most recently published 2026-09-22. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=request-filtering-agent>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-r3r9-wp5j-pq5g](https://github.com/advisories/GHSA-r3r9-wp5j-pq5g) (CVE-2026-62985) | HIGH | request-filtering-agent: Synchronous throw from createConnection() for literal private-IP hosts bypasses req.on('error'), crashing the Node.js process | introduced 0, fixed 3.2.1 | 3.2.1 | 2026-09-22 |
| [GHSA-pw25-c82r-75mm](https://github.com/advisories/GHSA-pw25-c82r-75mm) (CVE-2025-57814) | MODERATE | request-filtering-agent SSRF Bypass via HTTPS Requests to 127.0.0.1 | introduced 0, fixed 2.0.0 | 2.0.0 | 2025-08-25 |
