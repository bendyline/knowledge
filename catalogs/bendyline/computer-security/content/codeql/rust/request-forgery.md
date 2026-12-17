---
id: "codeql-rust-request-forgery"
title: "Server-side request forgery (Rust)"
aliases:
  - "rust/request-forgery"
  - "CWE-918"
codeql:
  id: "rust/request-forgery"
  language: "rust"
  kind: "path-problem"
  severity: "error"
  securitySeverity: 9.1
  precision: "high"
  cwes:
    - "CWE-918"
---

# Server-side request forgery

Making a network request with user-controlled data in the URL allows for request forgery attacks.

| Field | Value |
| --- | --- |
| Query | `rust/request-forgery` |
| Language | Rust |
| Kind | path-problem |
| Severity | error |
| Security severity (CVSS-style) | 9.1 |
| Precision | high |
| Weaknesses | [CWE-918](https://cwe.mitre.org/data/definitions/918.html) |
| Tags | `security` |

## Overview

Directly incorporating user input into an HTTP request without validating the input can facilitate server-side request forgery (SSRF) attacks. In these attacks, the server may be tricked into making a request to an unintended API endpoint or resource. If the server is connected to an internal network, attackers can bypass security boundaries to target internal services. Forged requests can execute unintended actions, leak data if redirected to an external server, or compromise the server if responses are handled insecurely.

## Recommendation

To guard against SSRF attacks, you should avoid putting user-provided input directly into a request URL. Instead, maintain a list of authorized URLs on the server; then choose from that list based on the input provided. Alternatively, ensure requests constructed from user input are limited to a particular host or a more restrictive URL prefix.

## Example

The following example shows an HTTP request parameter being used directly to form a new request without validating the input, which facilitates SSRF attacks. It also shows how to remedy the problem by validating the user input against a known fixed string.

```rust
// BAD: Endpoint handler that makes requests based on user input
async fn vulnerable_endpoint_handler(req: Request) -> Result<Response> {
    // This request is vulnerable to SSRF attacks as the user controls the
    // entire URL
    let response = reqwest::get(&req.user_url).await;
    
    match response {
        Ok(resp) => {
            let body = resp.text().await.unwrap_or_default();
            Ok(Response {
                message: "Success".to_string(),
                data: body,
            })
        }
        Err(_) => Err("Request failed")
    }
}

// GOOD: Validate user input against an allowlist
async fn secure_endpoint_handler(req: Request) -> Result<Response> {
    // Allow list of specific, known-safe URLs
    let allowed_hosts = ["api.example.com", "trusted-service.com"];
    
    if !allowed_hosts.contains(&req.user_url) {
        return Err("Untrusted domain");
    }
    // This request is safe as the user input has been validated
    let response = reqwest::get(&req.user_url).await;
    match response {
        Ok(resp) => {
            let body = resp.text().await.unwrap_or_default();
            Ok(Response {
                message: "Success".to_string(),
                data: body,
            })
        }
        Err(_) => Err("Request failed")
    }
}
```

## References

- [OWASP Server Side Request Forgery](https://owasp.org/www-community/attacks/Server_Side_Request_Forgery).
