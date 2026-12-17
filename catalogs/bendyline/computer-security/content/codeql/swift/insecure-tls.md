---
id: "codeql-swift-insecure-tls"
title: "Insecure TLS configuration (Swift)"
aliases:
  - "swift/insecure-tls"
  - "CWE-757"
codeql:
  id: "swift/insecure-tls"
  language: "swift"
  kind: "path-problem"
  severity: "error"
  securitySeverity: 7.5
  precision: "high"
  cwes:
    - "CWE-757"
---

# Insecure TLS configuration

TLS v1.0 and v1.1 versions are known to be vulnerable. TLS v1.2 or v1.3 should be used instead.

| Field | Value |
| --- | --- |
| Query | `swift/insecure-tls` |
| Language | Swift |
| Kind | path-problem |
| Severity | error |
| Security severity (CVSS-style) | 7.5 |
| Precision | high |
| Weaknesses | [CWE-757](https://cwe.mitre.org/data/definitions/757.html) |
| Tags | `security` |

## Overview

TLS v1.0 and v1.1 versions are known to be vulnerable.

## Recommendation

Use `tls_protocol_version_t.TLSv12` or `tls_protocol_version_t.TLSv13` when configuring `URLSession`.

## Example

Specify a newer `tls_protocol_version_t` explicitly, or omit it completely as the OS will use secure defaults.

```swift
// Set TLS version explicitly
func createURLSession() -> URLSession {
  let config = URLSessionConfiguration.default
  config.tlsMinimumSupportedProtocolVersion = tls_protocol_version_t.TLSv13
  return URLSession(configuration: config)
}

// Use the secure OS defaults
func createURLSession() -> URLSession {
  let config = URLSessionConfiguration.default
  return URLSession(configuration: config)
}
```

## References

- [Apple Platform Security - TLS security](https://support.apple.com/en-gb/guide/security/sec100a75d12/web) [Preventing Insecure Network Connections](https://developer.apple.com/documentation/security/preventing_insecure_network_connections)
