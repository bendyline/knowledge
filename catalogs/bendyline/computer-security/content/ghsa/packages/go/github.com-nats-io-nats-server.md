---
id: "ghsa-package-go-github.com-nats-io-nats-server"
title: "github.com/nats-io/nats-server"
aliases:
  - "Go/github.com/nats-io/nats-server"
  - "github.com/nats-io/nats-server (Go)"
  - "pkg:golang/github.com/nats-io/nats-server"
  - "nats-server"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/nats-io/nats-server"
  advisories: 13
  high: 6
  moderate: 6
  critical: 1
  latest: "2026-03-25"
---

# github.com/nats-io/nats-server

Security advisories reviewed by GitHub for the Go package github.com/nats-io/nats-server: 13 advisories (1 critical, 6 high, 6 moderate), most recently published 2026-03-25. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fnats-io%2Fnats-server>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-pq2q-rcw4-3hr6](https://github.com/advisories/GHSA-pq2q-rcw4-3hr6) (CVE-2026-27889) | HIGH | NATS: Pre-auth remote server crash via WebSocket frame length overflow in wsRead | introduced 0 |  | 2026-03-25 |
| [GHSA-3f24-pcvm-5jqc](https://github.com/advisories/GHSA-3f24-pcvm-5jqc) (CVE-2026-33248) | MODERATE | NATS has mTLS verify_and_map authentication bypass via incorrect Subject DN matching | introduced 0 |  | 2026-03-24 |
| [GHSA-55h8-8g96-x4hj](https://github.com/advisories/GHSA-55h8-8g96-x4hj) (CVE-2026-33246) | MODERATE | NATS: Leafnode connections allow spoofing of Nats-Request-Info identity headers | introduced 0 |  | 2026-03-24 |
| [GHSA-pwx7-fx9r-hr4h](https://github.com/advisories/GHSA-pwx7-fx9r-hr4h) (CVE-2026-33223) | MODERATE | NATS Server: Incomplete Stripping of Nats-Request-Info Header Allows Identity Spoofing | introduced 0 |  | 2026-03-24 |
| [GHSA-9983-vrx2-fg9c](https://github.com/advisories/GHSA-9983-vrx2-fg9c) (CVE-2026-33222) | MODERATE | NATS JetStream has an authorization bypass through its Management API | introduced 0 |  | 2026-03-24 |
| [GHSA-8r68-gvr4-jh7j](https://github.com/advisories/GHSA-8r68-gvr4-jh7j) (CVE-2026-33219) | MODERATE | NATS is vulnerable to pre-auth DoS through WebSockets client service | introduced 0 |  | 2026-03-24 |
| [GHSA-vprv-35vv-q339](https://github.com/advisories/GHSA-vprv-35vv-q339) (CVE-2026-33218) | HIGH | NATS has pre-auth server panic via leafnode handling | introduced 0 |  | 2026-03-24 |
| [GHSA-jxxm-27vp-c3m5](https://github.com/advisories/GHSA-jxxm-27vp-c3m5) (CVE-2026-33217) | HIGH | NATS allows MQTT clients to bypass ACL checks | introduced 0 |  | 2026-03-24 |
| [GHSA-v722-jcv5-w7mc](https://github.com/advisories/GHSA-v722-jcv5-w7mc) (CVE-2026-33216) | HIGH | NATS has MQTT plaintext password disclosure | introduced 0 |  | 2026-03-24 |
| [GHSA-52jh-2xxh-pwh6](https://github.com/advisories/GHSA-52jh-2xxh-pwh6) (CVE-2026-29785) | HIGH | NATS Server panic via malicious compression on leafnode port | introduced 0 |  | 2026-03-24 |
| [GHSA-qrvq-68c2-7grw](https://github.com/advisories/GHSA-qrvq-68c2-7grw) (CVE-2026-27571) | MODERATE | nats-server websockets are vulnerable to pre-auth memory DoS | introduced 0, last_affected 1.4.1 |  | 2026-02-24 |
| [GHSA-vpjc-4jcv-jc29](https://github.com/advisories/GHSA-vpjc-4jcv-jc29) (CVE-2022-28357) | CRITICAL | NATS nats-server allows directory traversal via unintended path to a management action | introduced 2.2.0, fixed 2.7.4 | 2.7.4 | 2023-09-19 |
| [GHSA-m4jx-6526-vvhm](https://github.com/advisories/GHSA-m4jx-6526-vvhm) (CVE-2020-28466) | HIGH | Denial of service in github.com/nats-io/nats-server/server | introduced 0, fixed 2.2.0 | 2.2.0 | 2022-02-15 |
