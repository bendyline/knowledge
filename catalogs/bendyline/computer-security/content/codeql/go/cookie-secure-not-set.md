---
id: "codeql-go-cookie-secure-not-set"
title: "Cookie 'Secure' attribute is not set to true (Go)"
aliases:
  - "go/cookie-secure-not-set"
  - "CWE-614"
codeql:
  id: "go/cookie-secure-not-set"
  language: "go"
  kind: "problem"
  severity: "warning"
  securitySeverity: 4
  precision: "high"
  cwes:
    - "CWE-614"
---

# Cookie 'Secure' attribute is not set to true

Cookies without the \`Secure\` flag may be sent in cleartext. This makes them vulnerable to be intercepted by an attacker.

| Field | Value |
| --- | --- |
| Query | `go/cookie-secure-not-set` |
| Language | Go |
| Kind | problem |
| Severity | warning |
| Security severity (CVSS-style) | 4.0 |
| Precision | high |
| Weaknesses | [CWE-614](https://cwe.mitre.org/data/definitions/614.html) |
| Tags | `security` |

## Overview

Cookies without the `Secure` flag set may be transmitted using HTTP instead of HTTPS. This leaves them vulnerable to being read by a third party attacker. If a sensitive cookie such as a session key is intercepted this way, it would allow the attacker to perform actions on a user's behalf.

## Recommendation

Set the `Secure` flag to `true` to ensure cookies are only transmitted over secure HTTPS connections.

## Example

In the following example, in the case marked BAD, the `Secure` flag is set to `false` by default. In the case marked GOOD, the `Secure` flag is set to `true`.

```go
package main

import (
	"net/http"
)

func handlerBad(w http.ResponseWriter, r *http.Request) {
	c := http.Cookie{
		Name:  "session",
		Value: "secret",
	}
	http.SetCookie(w, &c) // BAD: The Secure flag is set to false by default.
}

func handlerGood(w http.ResponseWriter, r *http.Request) {
	c := http.Cookie{
		Name:   "session",
		Value:  "secret",
		Secure: true,
	}
	http.SetCookie(w, &c) // GOOD: The Secure flag is set to true.
}
```

## References

- MDN: [Set-Cookie](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Set-Cookie) Header.
- Detectify: [Cookie lack Secure flag](https://support.detectify.com/support/solutions/articles/48001048982-cookie-lack-secure-flag).
- PortSwigger: [TLS cookie without secure flag set](https://portswigger.net/kb/issues/00500200_tls-cookie-without-secure-flag-set).
