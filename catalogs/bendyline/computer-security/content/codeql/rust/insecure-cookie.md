---
id: "codeql-rust-insecure-cookie"
title: "'Secure' attribute is not set to true (Rust)"
aliases:
  - "rust/insecure-cookie"
  - "CWE-319"
  - "CWE-614"
codeql:
  id: "rust/insecure-cookie"
  language: "rust"
  kind: "path-problem"
  severity: "error"
  securitySeverity: 7.5
  precision: "high"
  cwes:
    - "CWE-319"
    - "CWE-614"
---

# 'Secure' attribute is not set to true

Omitting the 'Secure' attribute allows data to be transmitted insecurely using HTTP. Always set 'Secure' to 'true' to ensure that HTTPS is used at all times.

| Field | Value |
| --- | --- |
| Query | `rust/insecure-cookie` |
| Language | Rust |
| Kind | path-problem |
| Severity | error |
| Security severity (CVSS-style) | 7.5 |
| Precision | high |
| Weaknesses | [CWE-319](https://cwe.mitre.org/data/definitions/319.html), [CWE-614](https://cwe.mitre.org/data/definitions/614.html) |
| Tags | `security` |

## Overview

Failing to set the 'Secure' attribute on a cookie allows it to be transmitted over an unencrypted (HTTP) connection. If an attacker can observe a user's network traffic, they can access sensitive information in the cookie and potentially use it to impersonate the user.

## Recommendation

Always set the cookie 'Secure' attribute so that the browser only sends the cookie over HTTPS.

## Example

The following example creates a cookie using the [cookie](https://crates.io/crates/cookie) crate without the 'Secure' attribute:

```rust
use cookie::Cookie;

// BAD: creating a cookie without specifying the `secure` attribute
let cookie = Cookie::build(("session", "abcd1234")).build();
let mut jar = cookie::CookieJar::new();
jar.add(cookie.clone());
```

In the fixed example, we either call `secure(true)` on the `CookieBuilder` or `set_secure(true)` on the `Cookie` itself:

```rust
use cookie::Cookie;

// GOOD: set the `CookieBuilder` 'Secure' attribute so that the cookie is only sent over HTTPS
let secure_cookie = Cookie::build(("session", "abcd1234")).secure(true).build();
let mut jar = cookie::CookieJar::new();
jar.add(secure_cookie.clone());

// GOOD: alternatively, set the 'Secure' attribute on an existing `Cookie`
let mut secure_cookie2 = Cookie::new("session", "abcd1234");
secure_cookie2.set_secure(true);
jar.add(secure_cookie2);
```

## References

- MDN Web Docs: [Using HTTP cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies).
- OWASP Cheat Sheet Series: [Session Management Cheat Sheet - Transport Layer Security](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html#transport-layer-security).
- MDN Web Docs: [Set-Cookie header - Secure](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie#secure).
