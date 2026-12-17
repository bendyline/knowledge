---
id: "ghsa-package-go-github.com-rabbitmq-amqp091-go"
title: "github.com/rabbitmq/amqp091-go"
aliases:
  - "Go/github.com/rabbitmq/amqp091-go"
  - "github.com/rabbitmq/amqp091-go (Go)"
  - "pkg:golang/github.com/rabbitmq/amqp091-go"
  - "amqp091-go"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/rabbitmq/amqp091-go"
  advisories: 11
  moderate: 1
  high: 7
  critical: 3
  latest: "2026-10-08"
---

# github.com/rabbitmq/amqp091-go

Security advisories reviewed by GitHub for the Go package github.com/rabbitmq/amqp091-go: 11 advisories (3 critical, 7 high, 1 moderate), most recently published 2026-10-08. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Frabbitmq%2Famqp091-go>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-w6r9-248c-frg8](https://github.com/advisories/GHSA-w6r9-248c-frg8) (CVE-2026-107386) | MODERATE | amqp091-go: Pre-negotiation frame limit is not enforced to 4KB | introduced 0, fixed 1.14.0 | 1.14.0 | 2026-10-08 |
| [GHSA-4v58-74mf-rjx3](https://github.com/advisories/GHSA-4v58-74mf-rjx3) (CVE-2026-77412) | HIGH | RabbitMQ amqp091-go: Denial of Service via Malicious Field Length in AMQP Client | introduced 0, fixed 1.13.0 | 1.13.0 | 2026-09-17 |
| [GHSA-c5pq-fr2g-9jpf](https://github.com/advisories/GHSA-c5pq-fr2g-9jpf) (CVE-2026-77411) | CRITICAL | RabbitMQ amqp091-go: Protocol Desynchronization and Frame Injection via Integer Overflow in readLongstr | introduced 0, fixed 1.13.0 | 1.13.0 | 2026-09-17 |
| [GHSA-r9c8-gcjp-xfwh](https://github.com/advisories/GHSA-r9c8-gcjp-xfwh) (CVE-2026-77410) | HIGH | RabbitMQ amqp091-go: Resource Exhaustion (OOM) via Unbounded Body Buffer Allocation | introduced 0, fixed 1.13.0 | 1.13.0 | 2026-09-17 |
| [GHSA-j497-x9hr-x34x](https://github.com/advisories/GHSA-j497-x9hr-x34x) (CVE-2026-77408) | CRITICAL | RabbitMQ amqp091-go: Silent Data Truncation and State Corruption via Shortstr Integer Overflow | introduced 0, fixed 1.13.0 | 1.13.0 | 2026-09-17 |
| [GHSA-27gv-rfvv-22mv](https://github.com/advisories/GHSA-27gv-rfvv-22mv) (CVE-2026-77407) | HIGH | RabbitMQ amqp091-go: Plaintext Credential Exposure via Exported PLAIN Authentication Struct Fields | introduced 0, fixed 1.13.0 | 1.13.0 | 2026-09-17 |
| [GHSA-rm6m-hrcw-jw33](https://github.com/advisories/GHSA-rm6m-hrcw-jw33) (CVE-2026-77406) | HIGH | RabbitMQ amqp091-go: Consumer Message Flooding via Signed-to-Unsigned Integer Casting in Qos Configuration | introduced 0, fixed 1.13.0 | 1.13.0 | 2026-09-17 |
| [GHSA-33mj-cw25-m34h](https://github.com/advisories/GHSA-33mj-cw25-m34h) (CVE-2026-77405) | CRITICAL | RabbitMQ amqp091-go: Missing Explicit TLS Minimum Version Configuration In URI Parser | introduced 0, fixed 1.13.0 | 1.13.0 | 2026-09-17 |
| [GHSA-465g-fh3v-9jw4](https://github.com/advisories/GHSA-465g-fh3v-9jw4) (CVE-2026-77404) | HIGH | RabbitMQ amqp091-go: Connection Configuration Overwrite via Unsanitized TLS Path Parameter Injection | introduced 0, fixed 1.13.0 | 1.13.0 | 2026-09-17 |
| [GHSA-xwwf-m8fg-p9q2](https://github.com/advisories/GHSA-xwwf-m8fg-p9q2) (CVE-2026-77403) | HIGH | RabbitMQ amqp091-go: Denial of Service via Sub-Spec Frame Size Negotiation | introduced 0, fixed 1.13.0 | 1.13.0 | 2026-09-17 |
| [GHSA-6c5v-hqjr-5xxp](https://github.com/advisories/GHSA-6c5v-hqjr-5xxp) (CVE-2026-79921) | HIGH | amqp091-go has a Potential Memory Exhaustion/Protocol Violation via Broker-Controlled Oversized Payload | introduced 0, fixed 1.13.0 | 1.13.0 | 2026-09-03 |
