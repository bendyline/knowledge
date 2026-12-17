---
id: "ghsa-package-npm-hono-node-server"
title: "@hono/node-server"
aliases:
  - "npm/@hono/node-server"
  - "@hono/node-server (npm)"
  - "pkg:npm/@hono/node-server"
ghsaPackage:
  ecosystem: "npm"
  name: "@hono/node-server"
  advisories: 11
  moderate: 9
  high: 2
  latest: "2026-11-12"
---

# @hono/node-server

Security advisories reviewed by GitHub for the npm package @hono/node-server: 11 advisories (2 high, 9 moderate), most recently published 2026-11-12. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=%40hono%2Fnode-server>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-qv5m-9pm6-hqp3](https://github.com/advisories/GHSA-qv5m-9pm6-hqp3) (CVE-2026-126343) | MODERATE | @hono/node-server: Unhandled \`ECONNRESET\` on the socket during an asynchronous WebSocket upgrade crashes the process | introduced 2.0.0, fixed 2.1.6 | 2.1.6 | 2026-11-12 |
| [GHSA-jpvv-r467-5p4w](https://github.com/advisories/GHSA-jpvv-r467-5p4w) (CVE-2026-126210) | MODERATE | @hono/node-server: Backslash in the request path is parsed as a path separator, bypassing path-based access control at a reverse proxy | introduced 2.0.0, fixed 2.1.6 | 2.1.6 | 2026-11-12 |
| [GHSA-jpvv-r467-5p4w](https://github.com/advisories/GHSA-jpvv-r467-5p4w) (CVE-2026-126210) | MODERATE | @hono/node-server: Backslash in the request path is parsed as a path separator, bypassing path-based access control at a reverse proxy | introduced 0, fixed 1.19.18 | 1.19.18 | 2026-11-12 |
| [GHSA-rmxm-3fg6-px4f](https://github.com/advisories/GHSA-rmxm-3fg6-px4f) (CVE-2026-118663) | MODERATE | @hono/node-server: \`serveStatic\` decodes the request path a second time, leading to bypass of middleware on static paths | introduced 1.19.10, fixed 2.1.3 | 2.1.3 | 2026-10-28 |
| [GHSA-9mqv-5hh9-4cgg](https://github.com/advisories/GHSA-9mqv-5hh9-4cgg) (CVE-2026-73565) | MODERATE | Node.js Adapter for Hono: Unauthenticated memory-leak DoS via aborted WebSocket handshake | introduced 2.0.0, fixed 2.0.10 | 2.0.10 | 2026-07-21 |
| [GHSA-frvp-7c67-39w9](https://github.com/advisories/GHSA-frvp-7c67-39w9) | MODERATE | Node.js Adapter for Hono: Path traversal in \`serve-static\` on Windows via encoded backslash (\`%5C\`) | introduced 2.0.0, fixed 2.0.5 | 2.0.5 | 2026-07-21 |
| [GHSA-frvp-7c67-39w9](https://github.com/advisories/GHSA-frvp-7c67-39w9) | MODERATE | Node.js Adapter for Hono: Path traversal in \`serve-static\` on Windows via encoded backslash (\`%5C\`) | introduced 0, fixed 1.19.15 | 1.19.15 | 2026-07-21 |
| [GHSA-92pp-h63x-v22m](https://github.com/advisories/GHSA-92pp-h63x-v22m) (CVE-2026-39406) | MODERATE | @hono/node-server: Middleware bypass via repeated slashes in serveStatic | introduced 0, fixed 1.19.13 | 1.19.13 | 2026-04-08 |
| [GHSA-wc8c-qw6v-h7f6](https://github.com/advisories/GHSA-wc8c-qw6v-h7f6) (CVE-2026-29087) | HIGH | @hono/node-server has authorization bypass for protected static paths via encoded slashes in Serve Static Middleware | introduced 0, fixed 1.19.10 | 1.19.10 | 2026-03-04 |
| [GHSA-hgxw-5xg3-69jx](https://github.com/advisories/GHSA-hgxw-5xg3-69jx) (CVE-2024-32652) | HIGH | @hono/node-server has Denial of Service risk when receiving Host header that cannot be parsed | introduced 1.3.0, fixed 1.10.1 | 1.10.1 | 2024-04-19 |
| [GHSA-rjq5-w47x-x359](https://github.com/advisories/GHSA-rjq5-w47x-x359) (CVE-2024-23340) | MODERATE | @hono/node-server cannot handle "double dots" in URL | introduced 1.3.0, fixed 1.4.1 | 1.4.1 | 2024-01-23 |
