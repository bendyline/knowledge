---
id: "ghsa-r9c8-gcjp-xfwh"
title: "GHSA-r9c8-gcjp-xfwh: RabbitMQ amqp091-go: Resource Exhaustion (OOM) via Unbounded Body Buffer Allocation"
aliases:
  - "GHSA-r9c8-gcjp-xfwh"
  - "CVE-2026-77410"
order: 79739082
ghsa:
  id: "GHSA-r9c8-gcjp-xfwh"
  severity: "HIGH"
  published: "2026-09-17T17:04:20Z"
  modified: "2026-09-17T17:04:20Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/rabbitmq/amqp091-go"
  cwes:
    - "CWE-789"
---

# GHSA-r9c8-gcjp-xfwh: RabbitMQ amqp091-go: Resource Exhaustion (OOM) via Unbounded Body Buffer Allocation

| Field | Value |
| --- | --- |
| Advisory | GHSA-r9c8-gcjp-xfwh |
| Aliases | CVE-2026-77410 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:H` |
| Weaknesses | [CWE-789](https://cwe.mitre.org/data/definitions/789.html) |
| Published | 2026-09-17T17:04:20Z |
| Modified | 2026-09-17T17:04:20Z |
| Reviewed by GitHub | 2026-09-17T17:04:20Z |
| Published by NVD | 2026-09-16T15:17:50Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/rabbitmq/amqp091-go | introduced 0, fixed 1.13.0 |  |

## Details

**Summary**
A flaw in the `recvContent` function allows a malicious AMQP server to trigger an Out-of-Memory (OOM) error, forcing the host operating system or container runtime to immediately terminate the client process.

**Vulnerability Details**
When receiving message content payloads, the client processes the expected size from the content header framework. The `recvContent` function attempts to optimize performance by pre-allocating memory for the message body based on the `ch.header.Size` field, which is a 64-bit unsigned integer (`uint64`).

```go
// channel.go:495-496
if cap(ch.body) == 0 {
    ch.body = make([]byte, 0, ch.header.Size)  // unbounded
}
```

The underlying library fails to validate or cap this requested size against any upper boundary—such as the maximum frame size negotiated during connection establishment (`FrameMax`). If a server specifies an extreme body size (e.g., `2^62` bytes), the Go runtime attempts to allocate an exabyte-scale slice capacity. This immediately exhausts available system memory, causing the operating system's OOM killer to terminate the application.

**Attack Vector / Exploitation Scenario**

- Message Delivery Phase: A malicious or compromised AMQP broker sends a standard `basic.deliver` frame containing a content header with an intentionally inflated `body-size` variable.
- Authentication Requirement: No special privileges or authentication bypasses are required; the crash occurs seamlessly during normal message consumption.

**Impact**

- Availability: High. Exploded memory consumption results in an instant process termination, destroying application state and availability for all threads sharing the environment.

## References

- WEB: <https://github.com/rabbitmq/amqp091-go/security/advisories/GHSA-r9c8-gcjp-xfwh>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-77410>
- WEB: <https://github.com/rabbitmq/amqp091-go/pull/346>
- WEB: <https://github.com/rabbitmq/amqp091-go/commit/91b65fa0096a99a580cf51a31b24028ff1c60382>
- PACKAGE: <https://github.com/rabbitmq/amqp091-go>
- WEB: <https://github.com/rabbitmq/amqp091-go/releases/tag/v1.13.0>
