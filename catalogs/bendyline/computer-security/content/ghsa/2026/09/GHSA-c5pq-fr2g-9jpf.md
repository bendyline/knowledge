---
id: "ghsa-c5pq-fr2g-9jpf"
title: "GHSA-c5pq-fr2g-9jpf: RabbitMQ amqp091-go: Protocol Desynchronization and Frame Injection via Integer Overflow in readLongstr"
aliases:
  - "GHSA-c5pq-fr2g-9jpf"
  - "CVE-2026-77411"
order: 79739082
ghsa:
  id: "GHSA-c5pq-fr2g-9jpf"
  severity: "CRITICAL"
  published: "2026-09-17T17:04:25Z"
  modified: "2026-09-17T17:04:25Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/rabbitmq/amqp091-go"
  cwes:
    - "CWE-754"
---

# GHSA-c5pq-fr2g-9jpf: RabbitMQ amqp091-go: Protocol Desynchronization and Frame Injection via Integer Overflow in readLongstr

| Field | Value |
| --- | --- |
| Advisory | GHSA-c5pq-fr2g-9jpf |
| Aliases | CVE-2026-77411 |
| GitHub severity | CRITICAL |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:H/VA:H/SC:H/SI:H/SA:H` |
| Weaknesses | [CWE-754](https://cwe.mitre.org/data/definitions/754.html) |
| Published | 2026-09-17T17:04:25Z |
| Modified | 2026-09-17T17:04:25Z |
| Reviewed by GitHub | 2026-09-17T17:04:25Z |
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

A critical stream desynchronization vulnerability has been identified in the AMQP wire-protocol parser. When parsing a long string (`readLongstr`) within a table field, providing a length that exceeds the maximum signed 32-bit integer (`2^31 - 1`, or roughly `2.1` GiB) triggers an improper error-handling condition. The parser abruptly aborts the read and returns a success status (`"",nil`) without consuming the specified bytes from the underlying network buffer. This causes all subsequent read operations to become misaligned. The parser interprets arbitrary offsets within the remaining payload bytes as valid AMQP frame headers, leading to potential Remote Code Execution (RCE), data injection, or complete connection hijacking.

**Vulnerability Details**

The vulnerability exists within the bounds-checking logic of the readLongstr function:
```go
// read.go:113-114 — silent no-op return, bytes left in stream
if length > (^uint32(0) >> 1) {
    return  // returns "", nil, does NOT consume `length` bytes
}
```
When `length` evaluates to a value greater than `0x7FFFFFFF`:

1. The function executes a silent `return` statement.
2. Because Go utilizes named or zero-value initialization for unassigned return registers, this yields `"", nil` (indicating a successful read of an empty string).
3. The Critical Failure: The reader's cursor is not advanced by `length` bytes. The malformed payload remains sitting in the TCP/buffer stream.

**Impact**

As `readTable` continues iterating over the stream under the assumption that the string was successfully parsed, the byte alignment is entirely broken.

- Parser Desynchronization: Future AMQP frame headers are read from arbitrary offsets inside the attacker-controlled message payload.
- Payload Reinterpretation: A malicious actor can carefully craft the trailing bytes of the initial payload to perfectly mimic valid AMQP frames (e.g., `connection.close`, `channel.open`, or message publishing frames), forcing the client/server to execute unintended actions.

## References

- WEB: <https://github.com/rabbitmq/amqp091-go/security/advisories/GHSA-c5pq-fr2g-9jpf>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-77411>
- WEB: <https://github.com/rabbitmq/amqp091-go/pull/347>
- WEB: <https://github.com/rabbitmq/amqp091-go/commit/143c1ace5fa7344cee135e5c7d22970f0de68282>
- PACKAGE: <https://github.com/rabbitmq/amqp091-go>
- WEB: <https://github.com/rabbitmq/amqp091-go/releases/tag/v1.13.0>
