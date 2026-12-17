---
id: "codeql-rust-non-https-url"
title: "Failure to use HTTPS URLs (Rust)"
aliases:
  - "rust/non-https-url"
  - "CWE-319"
  - "CWE-345"
codeql:
  id: "rust/non-https-url"
  language: "rust"
  kind: "path-problem"
  severity: "warning"
  securitySeverity: 8.1
  precision: "high"
  cwes:
    - "CWE-319"
    - "CWE-345"
---

# Failure to use HTTPS URLs

Non-HTTPS connections can be intercepted by third parties.

| Field | Value |
| --- | --- |
| Query | `rust/non-https-url` |
| Language | Rust |
| Kind | path-problem |
| Severity | warning |
| Security severity (CVSS-style) | 8.1 |
| Precision | high |
| Weaknesses | [CWE-319](https://cwe.mitre.org/data/definitions/319.html), [CWE-345](https://cwe.mitre.org/data/definitions/345.html) |
| Tags | `security` |

## Overview

Constructing URLs with the HTTP protocol can lead to insecure connections.

Furthermore, constructing URLs with the HTTP protocol can create problems if other parts of the code expect HTTPS URLs. A typical pattern is to use libraries that expect secure connections, which may fail or fall back to insecure behavior when provided with HTTP URLs instead of HTTPS URLs.

## Recommendation

When you construct a URL for network requests, ensure that you use an HTTPS URL rather than an HTTP URL. Then, any connections that are made using that URL are secure TLS connections.

## Example

The following examples show two ways of making a network request using a URL. When the request is made using an HTTP URL rather than an HTTPS URL, the connection is unsecured and can be intercepted by attackers:

```rust
// BAD: Using HTTP URL which can be intercepted
use reqwest;

fn main() {
    let url = "http://example.com/sensitive-data";
    
    // This makes an insecure HTTP request that can be intercepted
    let response = reqwest::blocking::get(url).unwrap();
    println!("Response: {}", response.text().unwrap());
}
```

A better approach is to use HTTPS. When the request is made using an HTTPS URL, the connection is a secure TLS connection:

```rust
// GOOD: Using HTTPS URL which provides encryption
use reqwest;

fn main() {
    let url = "https://example.com/sensitive-data";
    
    // This makes a secure HTTPS request that is encrypted
    let response = reqwest::blocking::get(url).unwrap();
    println!("Response: {}", response.text().unwrap());
}
```

## References

- OWASP: [Transport Layer Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html).
- OWASP Top 10: [A08:2021 - Software and Data Integrity Failures](https://owasp.org/Top10/A08_2021-Software_and_Data_Integrity_Failures/).
- Rust reqwest documentation: [reqwest crate](https://docs.rs/reqwest/).
