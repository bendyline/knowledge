---
id: "ghsa-package-go-github.com-axllent-mailpit"
title: "github.com/axllent/mailpit"
aliases:
  - "Go/github.com/axllent/mailpit"
  - "github.com/axllent/mailpit (Go)"
  - "pkg:golang/github.com/axllent/mailpit"
  - "mailpit"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/axllent/mailpit"
  advisories: 16
  high: 3
  moderate: 13
  latest: "2026-09-02"
---

# github.com/axllent/mailpit

Security advisories reviewed by GitHub for the Go package github.com/axllent/mailpit: 16 advisories (3 high, 13 moderate), most recently published 2026-09-02. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Faxllent%2Fmailpit>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-w878-pj84-3j5v](https://github.com/advisories/GHSA-w878-pj84-3j5v) (CVE-2026-67445) | HIGH | Mailpit: SMTP command parser buffers unbounded command lines before syntax rejection | introduced 0, fixed 1.30.4 | 1.30.4 | 2026-09-02 |
| [GHSA-75mr-qw9x-3r39](https://github.com/advisories/GHSA-75mr-qw9x-3r39) (CVE-2026-67446) | HIGH | Mailpit: Thumbnail generation decodes unbounded image dimensions before scaling | introduced 0, fixed 1.30.4 | 1.30.4 | 2026-09-02 |
| [GHSA-8r62-w5wh-fc5m](https://github.com/advisories/GHSA-8r62-w5wh-fc5m) (CVE-2026-67448) | MODERATE | Mailpit: WebSocket origin check bypass via percent-encoded path (regression of CVE-2026-22689) | introduced 1.29.0, fixed 1.30.6 | 1.30.6 | 2026-08-20 |
| [GHSA-r553-m4fv-5v97](https://github.com/advisories/GHSA-r553-m4fv-5v97) (CVE-2026-67447) | MODERATE | Mailpit: SMTP DATA line reader buffers over-limit input before size enforcement | introduced 1.30.0, fixed 1.30.5 | 1.30.5 | 2026-08-20 |
| [GHSA-28pq-6qxg-wg5r](https://github.com/advisories/GHSA-28pq-6qxg-wg5r) (CVE-2026-48824) | MODERATE | Mailpit: Sibling-endpoint memory-exhaustion DoS via unbounded JSON body on /api/v1/messages, /api/v1/tags, and /api/v1/message/\{id\}/release (incomplete fix of GHSA-fpxj-m5q8-fphw) | introduced 0, fixed 1.30.1 | 1.30.1 | 2026-07-01 |
| [GHSA-w4mc-hhc6-xp28](https://github.com/advisories/GHSA-w4mc-hhc6-xp28) (CVE-2026-55187) | MODERATE | Mailpit: Incomplete SSRF protection in Link Check API via IPv6 transition mechanisms | introduced 0, fixed 1.30.2 | 1.30.2 | 2026-06-19 |
| [GHSA-fpxj-m5q8-fphw](https://github.com/advisories/GHSA-fpxj-m5q8-fphw) (CVE-2026-45713) | HIGH | Mailpit: Unauthenticated remote memory-exhaustion DoS via unlimited SMTP DATA and /api/v1/send body sizes | introduced 0, fixed 1.30.0 | 1.30.0 | 2026-05-19 |
| [GHSA-w4vj-r5pg-3722](https://github.com/advisories/GHSA-w4vj-r5pg-3722) (CVE-2026-45712) | MODERATE | Mailpit: Concurrent map read & write in proxy CSS rewriter - remote unauth crash (fatal error: concurrent map read and map write) | introduced 0, fixed 1.30.0 | 1.30.0 | 2026-05-19 |
| [GHSA-qx5x-85p8-vg4j](https://github.com/advisories/GHSA-qx5x-85p8-vg4j) (CVE-2026-45711) | MODERATE | Mailpit: Path traversal & arbitrary file write in mailpit dump --http via attacker-controlled message IDs | introduced 0, fixed 1.30.0 | 1.30.0 | 2026-05-19 |
| [GHSA-j3fj-qppj-fmmc](https://github.com/advisories/GHSA-j3fj-qppj-fmmc) (CVE-2026-45709) | MODERATE | Mailpit has an incomplete fix for GHSA-6jxm: HTML check still permits SSRF to private/loopback/IMDS via missing IP-filter dialer | introduced 1.28.3, fixed 1.30.0 | 1.30.0 | 2026-05-19 |
| [GHSA-mpf7-p9x7-96r3](https://github.com/advisories/GHSA-mpf7-p9x7-96r3) (CVE-2026-27808) | MODERATE | Mailpit is Vulnerable to Server-Side Request Forgery (SSRF) via Link Check API | introduced 0, fixed 1.29.2 | 1.29.2 | 2026-02-26 |
| [GHSA-6jxm-fv7w-rw5j](https://github.com/advisories/GHSA-6jxm-fv7w-rw5j) (CVE-2026-23845) | MODERATE | Mailpit has a Server-Side Request Forgery (SSRF) via HTML Check API | introduced 0, fixed 1.28.3 | 1.28.3 | 2026-01-21 |
| [GHSA-54wq-72mp-cq7c](https://github.com/advisories/GHSA-54wq-72mp-cq7c) (CVE-2026-23829) | MODERATE | Mailpit has an SMTP Header Injection via Regex Bypass | introduced 0, fixed 1.28.3 | 1.28.3 | 2026-01-20 |
| [GHSA-524m-q5m7-79mm](https://github.com/advisories/GHSA-524m-q5m7-79mm) (CVE-2026-22689) | MODERATE | Mailpit is vulnerable to Cross-Site WebSocket Hijacking (CSWSH) allowing unauthenticated access to emails | introduced 1.2.6, fixed 1.28.2 | 1.28.2 | 2026-01-13 |
| [GHSA-524m-q5m7-79mm](https://github.com/advisories/GHSA-524m-q5m7-79mm) (CVE-2026-22689) | MODERATE | Mailpit is vulnerable to Cross-Site WebSocket Hijacking (CSWSH) allowing unauthenticated access to emails | introduced 0, fixed 0.0.0-20260110031614 | 0.0.0-20260110031614 | 2026-01-13 |
| [GHSA-8v65-47jx-7mfr](https://github.com/advisories/GHSA-8v65-47jx-7mfr) (CVE-2026-21859) | MODERATE | Mailpit Proxy Endpoint has Server-Side Request Forgery (SSRF) vulnerability | introduced 0, fixed 1.28.1 | 1.28.1 | 2026-01-06 |
