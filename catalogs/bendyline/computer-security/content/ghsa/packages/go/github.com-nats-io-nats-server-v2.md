---
id: "ghsa-package-go-github.com-nats-io-nats-server-v2"
title: "github.com/nats-io/nats-server/v2"
aliases:
  - "Go/github.com/nats-io/nats-server/v2"
  - "github.com/nats-io/nats-server/v2 (Go)"
  - "pkg:golang/github.com/nats-io/nats-server/v2"
  - "nats-server"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/nats-io/nats-server/v2"
  advisories: 60
  high: 30
  moderate: 26
  critical: 2
  low: 2
  latest: "2026-12-01"
---

# github.com/nats-io/nats-server/v2

Security advisories reviewed by GitHub for the Go package github.com/nats-io/nats-server/v2: 60 advisories (2 critical, 30 high, 26 moderate, 2 low), most recently published 2026-12-01. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fnats-io%2Fnats-server%2Fv2>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-3g5q-cfh2-cq67](../../2026/12/GHSA-3g5q-cfh2-cq67.md) (CVE-2026-58250) | HIGH | NATS Server: Denial of service via repeated pre-authentication leafnode INFO messages | introduced 0, fixed 2.11.17 | 2.11.17 | 2026-12-01 |
| [GHSA-3g5q-cfh2-cq67](../../2026/12/GHSA-3g5q-cfh2-cq67.md) (CVE-2026-58250) | HIGH | NATS Server: Denial of service via repeated pre-authentication leafnode INFO messages | introduced 2.12.0-RC.1, fixed 2.12.8 | 2.12.8 | 2026-12-01 |
| [GHSA-p3j5-5hrq-p75h](https://github.com/advisories/GHSA-p3j5-5hrq-p75h) (CVE-2026-58254) | MODERATE | nats-server Leaf node connections bypass Nats-Trace-Dest permission check | introduced 0, fixed 2.12.8 | 2.12.8 | 2026-11-20 |
| [GHSA-p3j5-5hrq-p75h](https://github.com/advisories/GHSA-p3j5-5hrq-p75h) (CVE-2026-58254) | MODERATE | nats-server Leaf node connections bypass Nats-Trace-Dest permission check | introduced 2.14.0-RC.1, fixed 2.14.3 | 2.14.3 | 2026-11-20 |
| [GHSA-p957-7v2w-g93g](https://github.com/advisories/GHSA-p957-7v2w-g93g) (CVE-2026-58208) | MODERATE | NATS Server: MQTT-over-WebSocket Path Can Crash WebSocket-Only JetStream Servers Before MQTT Is Enabled | introduced 0, fixed 2.12.12 | 2.12.12 | 2026-11-20 |
| [GHSA-p957-7v2w-g93g](https://github.com/advisories/GHSA-p957-7v2w-g93g) (CVE-2026-58208) | MODERATE | NATS Server: MQTT-over-WebSocket Path Can Crash WebSocket-Only JetStream Servers Before MQTT Is Enabled | introduced 2.14.0-RC.1, fixed 2.14.3 | 2.14.3 | 2026-11-20 |
| [GHSA-r72h-j7qq-v6qg](../../2026/11/GHSA-r72h-j7qq-v6qg.md) (CVE-2026-58210) | HIGH | NATS Server allows unauthenticated memory exhaustion through incomplete MQTT CONNECT packets | introduced 0, fixed 2.12.12 | 2.12.12 | 2026-11-20 |
| [GHSA-r72h-j7qq-v6qg](../../2026/11/GHSA-r72h-j7qq-v6qg.md) (CVE-2026-58210) | HIGH | NATS Server allows unauthenticated memory exhaustion through incomplete MQTT CONNECT packets | introduced 2.14.0-RC.1, fixed 2.14.3 | 2.14.3 | 2026-11-20 |
| [GHSA-7qmq-8cc4-hxwg](https://github.com/advisories/GHSA-7qmq-8cc4-hxwg) (CVE-2026-58209) | MODERATE | NATS Server MQTT retained messages and QoS replay bypass subscription deny rules | introduced 0, fixed 2.12.12 | 2.12.12 | 2026-11-20 |
| [GHSA-7qmq-8cc4-hxwg](https://github.com/advisories/GHSA-7qmq-8cc4-hxwg) (CVE-2026-58209) | MODERATE | NATS Server MQTT retained messages and QoS replay bypass subscription deny rules | introduced 2.14.0-RC.1, fixed 2.14.3 | 2.14.3 | 2026-11-20 |
| [GHSA-4g68-3pwx-5vfj](https://github.com/advisories/GHSA-4g68-3pwx-5vfj) (CVE-2026-58214) | MODERATE | NATS Server MQTT subscribe permission bypass exposes internal QoS 2 metadata | introduced 0, fixed 2.12.12 | 2.12.12 | 2026-11-19 |
| [GHSA-4g68-3pwx-5vfj](https://github.com/advisories/GHSA-4g68-3pwx-5vfj) (CVE-2026-58214) | MODERATE | NATS Server MQTT subscribe permission bypass exposes internal QoS 2 metadata | introduced 2.14.0-RC.1, fixed 2.14.3 | 2.14.3 | 2026-11-19 |
| [GHSA-qrcv-3558-gj4f](../../2026/11/GHSA-qrcv-3558-gj4f.md) (CVE-2026-58213) | HIGH | NATS Server: MQTT SUBSCRIBE Protocol Injection via Leaf Node/Route Forwarding allows arbitrary NATS command injection | introduced 0, fixed 2.12.9 | 2.12.9 | 2026-11-19 |
| [GHSA-qrcv-3558-gj4f](../../2026/11/GHSA-qrcv-3558-gj4f.md) (CVE-2026-58213) | HIGH | NATS Server: MQTT SUBSCRIBE Protocol Injection via Leaf Node/Route Forwarding allows arbitrary NATS command injection | introduced 2.14.0-RC.1, fixed 2.14.1 | 2.14.1 | 2026-11-19 |
| [GHSA-pq2q-rcw4-3hr6](https://github.com/advisories/GHSA-pq2q-rcw4-3hr6) (CVE-2026-27889) | HIGH | NATS: Pre-auth remote server crash via WebSocket frame length overflow in wsRead | introduced 2.2.0, fixed 2.11.14 | 2.11.14 | 2026-03-25 |
| [GHSA-pq2q-rcw4-3hr6](https://github.com/advisories/GHSA-pq2q-rcw4-3hr6) (CVE-2026-27889) | HIGH | NATS: Pre-auth remote server crash via WebSocket frame length overflow in wsRead | introduced 2.12.0, fixed 2.12.5 | 2.12.5 | 2026-03-25 |
| [GHSA-3f24-pcvm-5jqc](https://github.com/advisories/GHSA-3f24-pcvm-5jqc) (CVE-2026-33248) | MODERATE | NATS has mTLS verify_and_map authentication bypass via incorrect Subject DN matching | introduced 0, fixed 2.11.15 | 2.11.15 | 2026-03-24 |
| [GHSA-3f24-pcvm-5jqc](https://github.com/advisories/GHSA-3f24-pcvm-5jqc) (CVE-2026-33248) | MODERATE | NATS has mTLS verify_and_map authentication bypass via incorrect Subject DN matching | introduced 2.12.0-RC.1, fixed 2.12.6 | 2.12.6 | 2026-03-24 |
| [GHSA-55h8-8g96-x4hj](https://github.com/advisories/GHSA-55h8-8g96-x4hj) (CVE-2026-33246) | MODERATE | NATS: Leafnode connections allow spoofing of Nats-Request-Info identity headers | introduced 0, fixed 2.11.15 | 2.11.15 | 2026-03-24 |
| [GHSA-55h8-8g96-x4hj](https://github.com/advisories/GHSA-55h8-8g96-x4hj) (CVE-2026-33246) | MODERATE | NATS: Leafnode connections allow spoofing of Nats-Request-Info identity headers | introduced 2.12.0-RC.1, fixed 2.12.6 | 2.12.6 | 2026-03-24 |
| [GHSA-pwx7-fx9r-hr4h](https://github.com/advisories/GHSA-pwx7-fx9r-hr4h) (CVE-2026-33223) | MODERATE | NATS Server: Incomplete Stripping of Nats-Request-Info Header Allows Identity Spoofing | introduced 0, fixed 2.11.15 | 2.11.15 | 2026-03-24 |
| [GHSA-pwx7-fx9r-hr4h](https://github.com/advisories/GHSA-pwx7-fx9r-hr4h) (CVE-2026-33223) | MODERATE | NATS Server: Incomplete Stripping of Nats-Request-Info Header Allows Identity Spoofing | introduced 2.12.0-RC.1, fixed 2.12.6 | 2.12.6 | 2026-03-24 |
| [GHSA-9983-vrx2-fg9c](https://github.com/advisories/GHSA-9983-vrx2-fg9c) (CVE-2026-33222) | MODERATE | NATS JetStream has an authorization bypass through its Management API | introduced 0, fixed 2.11.15 | 2.11.15 | 2026-03-24 |
| [GHSA-9983-vrx2-fg9c](https://github.com/advisories/GHSA-9983-vrx2-fg9c) (CVE-2026-33222) | MODERATE | NATS JetStream has an authorization bypass through its Management API | introduced 2.12.0-RC.1, fixed 2.12.6 | 2.12.6 | 2026-03-24 |
| [GHSA-8r68-gvr4-jh7j](https://github.com/advisories/GHSA-8r68-gvr4-jh7j) (CVE-2026-33219) | MODERATE | NATS is vulnerable to pre-auth DoS through WebSockets client service | introduced 0, fixed 2.11.15 | 2.11.15 | 2026-03-24 |
| [GHSA-8r68-gvr4-jh7j](https://github.com/advisories/GHSA-8r68-gvr4-jh7j) (CVE-2026-33219) | MODERATE | NATS is vulnerable to pre-auth DoS through WebSockets client service | introduced 2.12.0-RC.1, fixed 2.12.6 | 2.12.6 | 2026-03-24 |
| [GHSA-vprv-35vv-q339](https://github.com/advisories/GHSA-vprv-35vv-q339) (CVE-2026-33218) | HIGH | NATS has pre-auth server panic via leafnode handling | introduced 0, fixed 2.11.15 | 2.11.15 | 2026-03-24 |
| [GHSA-vprv-35vv-q339](https://github.com/advisories/GHSA-vprv-35vv-q339) (CVE-2026-33218) | HIGH | NATS has pre-auth server panic via leafnode handling | introduced 2.12.0-RC.1, fixed 2.12.6 | 2.12.6 | 2026-03-24 |
| [GHSA-jxxm-27vp-c3m5](https://github.com/advisories/GHSA-jxxm-27vp-c3m5) (CVE-2026-33217) | HIGH | NATS allows MQTT clients to bypass ACL checks | introduced 0, fixed 2.11.15 | 2.11.15 | 2026-03-24 |
| [GHSA-jxxm-27vp-c3m5](https://github.com/advisories/GHSA-jxxm-27vp-c3m5) (CVE-2026-33217) | HIGH | NATS allows MQTT clients to bypass ACL checks | introduced 2.12.0-RC.1, fixed 2.12.6 | 2.12.6 | 2026-03-24 |
| [GHSA-v722-jcv5-w7mc](https://github.com/advisories/GHSA-v722-jcv5-w7mc) (CVE-2026-33216) | HIGH | NATS has MQTT plaintext password disclosure | introduced 0, fixed 2.11.15 | 2.11.15 | 2026-03-24 |
| [GHSA-v722-jcv5-w7mc](https://github.com/advisories/GHSA-v722-jcv5-w7mc) (CVE-2026-33216) | HIGH | NATS has MQTT plaintext password disclosure | introduced 2.12.0-RC.1, fixed 2.12.6 | 2.12.6 | 2026-03-24 |
| [GHSA-fcjp-h8cc-6879](https://github.com/advisories/GHSA-fcjp-h8cc-6879) (CVE-2026-33215) | MODERATE | NATS is vulnerable to MQTT hijacking via Client ID | introduced 0, fixed 2.11.15 | 2.11.15 | 2026-03-24 |
| [GHSA-fcjp-h8cc-6879](https://github.com/advisories/GHSA-fcjp-h8cc-6879) (CVE-2026-33215) | MODERATE | NATS is vulnerable to MQTT hijacking via Client ID | introduced 2.12.0-RC.1, fixed 2.12.6 | 2.12.6 | 2026-03-24 |
| [GHSA-52jh-2xxh-pwh6](https://github.com/advisories/GHSA-52jh-2xxh-pwh6) (CVE-2026-29785) | HIGH | NATS Server panic via malicious compression on leafnode port | introduced 0, fixed 2.11.14 | 2.11.14 | 2026-03-24 |
| [GHSA-52jh-2xxh-pwh6](https://github.com/advisories/GHSA-52jh-2xxh-pwh6) (CVE-2026-29785) | HIGH | NATS Server panic via malicious compression on leafnode port | introduced 2.12.0-RC.1, fixed 2.12.5 | 2.12.5 | 2026-03-24 |
| [GHSA-x6g4-f6q3-fqvv](https://github.com/advisories/GHSA-x6g4-f6q3-fqvv) (CVE-2026-33247) | HIGH | NATS credentials are exposed in monitoring port via command-line argv | introduced 0, fixed 2.11.15 | 2.11.15 | 2026-03-24 |
| [GHSA-x6g4-f6q3-fqvv](https://github.com/advisories/GHSA-x6g4-f6q3-fqvv) (CVE-2026-33247) | HIGH | NATS credentials are exposed in monitoring port via command-line argv | introduced 2.12.0-RC.1, fixed 2.12.6 | 2.12.6 | 2026-03-24 |
| [GHSA-8m2x-3m6q-6w8j](https://github.com/advisories/GHSA-8m2x-3m6q-6w8j) (CVE-2026-33249) | MODERATE | NATS: Message tracing can be redirected to arbitrary subject | introduced 2.11.0, fixed 2.11.15 | 2.11.15 | 2026-03-24 |
| [GHSA-8m2x-3m6q-6w8j](https://github.com/advisories/GHSA-8m2x-3m6q-6w8j) (CVE-2026-33249) | MODERATE | NATS: Message tracing can be redirected to arbitrary subject | introduced 2.12.0-preview.1, fixed 2.12.6 | 2.12.6 | 2026-03-24 |
| [GHSA-qrvq-68c2-7grw](https://github.com/advisories/GHSA-qrvq-68c2-7grw) (CVE-2026-27571) | MODERATE | nats-server websockets are vulnerable to pre-auth memory DoS | introduced 0, fixed 2.11.12 | 2.11.12 | 2026-02-24 |
| [GHSA-qrvq-68c2-7grw](https://github.com/advisories/GHSA-qrvq-68c2-7grw) (CVE-2026-27571) | MODERATE | nats-server websockets are vulnerable to pre-auth memory DoS | introduced 2.12.0-RC.1, fixed 2.12.3 | 2.12.3 | 2026-02-24 |
| [GHSA-fhg8-qxh5-7q3w](https://github.com/advisories/GHSA-fhg8-qxh5-7q3w) (CVE-2025-30215) | CRITICAL | NATS Server may fail to authorize certain Jetstream admin APIs | introduced 2.11.0-RC.1, fixed 2.11.1 | 2.11.1 | 2025-04-15 |
| [GHSA-fhg8-qxh5-7q3w](https://github.com/advisories/GHSA-fhg8-qxh5-7q3w) (CVE-2025-30215) | CRITICAL | NATS Server may fail to authorize certain Jetstream admin APIs | introduced 2.2.0, fixed 2.10.27 | 2.10.27 | 2025-04-15 |
| [GHSA-2h2x-8hh2-mfq8](https://github.com/advisories/GHSA-2h2x-8hh2-mfq8) (CVE-2022-29946) | HIGH | NATS Server and Streaming Server fails to enforce negative user permissions, may allow denied subjects | introduced 0, fixed 2.8.2 | 2.8.2 | 2024-07-11 |
| [GHSA-jj54-5q2m-q7pj](https://github.com/advisories/GHSA-jj54-5q2m-q7pj) (CVE-2021-32026) | LOW | NATS server TLS missing ciphersuite settings when CLI flags used | introduced 0, fixed 2.2.3 | 2.2.3 | 2024-05-14 |
| [GHSA-mr45-rx8q-wcm9](https://github.com/advisories/GHSA-mr45-rx8q-wcm9) (CVE-2023-46129) | HIGH | xkeys seal encryption used fixed key for all encryption | introduced 2.10.0, fixed 2.10.4 | 2.10.4 | 2023-10-31 |
| [GHSA-4frv-5fj6-4p25](https://github.com/advisories/GHSA-4frv-5fj6-4p25) (withdrawn) | MODERATE | Duplicate Advisory: NATS.io: Adding accounts for just the system account adds auth bypass | introduced 2.2.0, fixed 2.9.23 | 2.9.23 | 2023-10-30 |
| [GHSA-4frv-5fj6-4p25](https://github.com/advisories/GHSA-4frv-5fj6-4p25) (withdrawn) | MODERATE | Duplicate Advisory: NATS.io: Adding accounts for just the system account adds auth bypass | introduced 2.10.0, fixed 2.10.2 | 2.10.2 | 2023-10-30 |
| [GHSA-fr2g-9hjm-wr23](https://github.com/advisories/GHSA-fr2g-9hjm-wr23) (CVE-2023-47090) | HIGH | NATS.io: Adding accounts for just the system account adds auth bypass | introduced 2.2.0, fixed 2.9.23 | 2.9.23 | 2023-10-19 |
| [GHSA-fr2g-9hjm-wr23](https://github.com/advisories/GHSA-fr2g-9hjm-wr23) (CVE-2023-47090) | HIGH | NATS.io: Adding accounts for just the system account adds auth bypass | introduced 2.10.0, fixed 2.10.2 | 2.10.2 | 2023-10-19 |
| [GHSA-6h3m-36w8-hv68](https://github.com/advisories/GHSA-6h3m-36w8-hv68) (CVE-2022-26652) | HIGH | Arbitrary file write in nats-server | introduced 2.2.0, fixed 2.7.4 | 2.7.4 | 2022-03-10 |
| [GHSA-9r5x-fjv3-q6h4](https://github.com/advisories/GHSA-9r5x-fjv3-q6h4) (withdrawn) | HIGH | Duplicate Advisory: Incorrect Access Control in github.com/nats-io/jwt and github.com/nats-io/nats-server/v2 | introduced 0, fixed 2.2.0 | 2.2.0 | 2022-02-15 |
| [GHSA-m4jx-6526-vvhm](https://github.com/advisories/GHSA-m4jx-6526-vvhm) (CVE-2020-28466) | HIGH | Denial of service in github.com/nats-io/nats-server/server | introduced 0, fixed 2.2.0 | 2.2.0 | 2022-02-15 |
| [GHSA-g6w6-r76c-28j7](https://github.com/advisories/GHSA-g6w6-r76c-28j7) (CVE-2022-24450) | HIGH | Incorrect Authorization in NATS nats-server | introduced 2.0.0, fixed 2.7.2 | 2.7.2 | 2022-02-08 |
| [GHSA-j756-f273-xhp4](https://github.com/advisories/GHSA-j756-f273-xhp4) | HIGH | github.com/nats-io/nats-server Import token permissions checking not enforced | introduced 0, fixed 2.2.0 | 2.2.0 | 2021-05-21 |
| [GHSA-gwj5-3vfq-q992](https://github.com/advisories/GHSA-gwj5-3vfq-q992) | LOW | Import loops in account imports, nats-server DoS | introduced 0, fixed 2.2.0 | 2.2.0 | 2021-05-21 |
| [GHSA-hmm9-r2m2-qg9w](https://github.com/advisories/GHSA-hmm9-r2m2-qg9w) | HIGH | Nil dereference in NATS JWT causing DoS of nats-server | introduced 0, fixed 2.1.9 | 2.1.9 | 2021-05-21 |
| [GHSA-2c64-vj8g-vwrq](https://github.com/advisories/GHSA-2c64-vj8g-vwrq) | HIGH | Incorrect handling of credential expiry by /nats-io/nats-server | introduced 0, fixed 2.1.9 | 2.1.9 | 2021-05-21 |
| [GHSA-jp4j-47f9-2vc3](https://github.com/advisories/GHSA-jp4j-47f9-2vc3) (CVE-2019-13126) | HIGH | Integer Overflow or Wraparound in NATS Server | introduced 0, fixed 2.2.0 | 2.2.0 | 2021-05-18 |
