---
id: "codeql-rust-disabled-certificate-check"
title: "Disabled TLS certificate check (Rust)"
aliases:
  - "rust/disabled-certificate-check"
  - "CWE-295"
codeql:
  id: "rust/disabled-certificate-check"
  language: "rust"
  kind: "path-problem"
  severity: "warning"
  securitySeverity: 7.5
  precision: "high"
  cwes:
    - "CWE-295"
---

# Disabled TLS certificate check

An application that disables TLS certificate checking is more vulnerable to man-in-the-middle attacks.

| Field | Value |
| --- | --- |
| Query | `rust/disabled-certificate-check` |
| Language | Rust |
| Kind | path-problem |
| Severity | warning |
| Security severity (CVSS-style) | 7.5 |
| Precision | high |
| Weaknesses | [CWE-295](https://cwe.mitre.org/data/definitions/295.html) |
| Tags | `security` |

## Overview

The `danger_accept_invalid_certs` option on TLS connectors and HTTP clients controls whether certificate verification is performed. If this option is set to `true`, the client will accept any certificate, making it susceptible to man-in-the-middle attacks.

Similarly, the `danger_accept_invalid_hostnames` option controls whether hostname verification is performed. If this option is set to `true`, the client will accept any valid certificate regardless of the site that certificate is for, again making it susceptible to man-in-the-middle attacks.

## Recommendation

Do not set `danger_accept_invalid_certs` or `danger_accept_invalid_hostnames` to `true`, except in controlled environments such as tests. In production, always ensure certificate and hostname verification is enabled to prevent security risks.

## Example

The following code snippet shows a function that creates an HTTP client with certificate verification disabled:

```rust
// BAD: Disabling certificate validation in Rust

let _client = reqwest::Client::builder()
    .danger_accept_invalid_certs(true) // disables certificate validation
    .build()
    .unwrap();
```

In production code, always configure clients to verify certificates:

```rust
// GOOD: Certificate validation is enabled (default)

let _client = reqwest::Client::builder()
    .danger_accept_invalid_certs(false) // certificate validation enabled explicitly
    .build()
    .unwrap();

let _client = native_tls::TlsConnector::builder() // certificate validation enabled by default
    .build()
    .unwrap();
```

## References

- Rust native-tls crate: [TlsConnectorBuilder](https://docs.rs/native-tls/latest/native_tls/struct.TlsConnectorBuilder.html).
- Rust reqwest crate: [ClientBuilder](https://docs.rs/reqwest/latest/reqwest/struct.ClientBuilder.html).
- SSL.com: [Browsers and Certificate Validation](https://www.ssl.com/article/browsers-and-certificate-validation/).
