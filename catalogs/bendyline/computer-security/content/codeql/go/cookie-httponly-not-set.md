---
id: "codeql-go-cookie-httponly-not-set"
title: "Cookie 'HttpOnly' attribute is not set to true (Go)"
aliases:
  - "go/cookie-httponly-not-set"
  - "CWE-1004"
codeql:
  id: "go/cookie-httponly-not-set"
  language: "go"
  kind: "path-problem"
  severity: "warning"
  securitySeverity: 5
  precision: "high"
  cwes:
    - "CWE-1004"
---

# Cookie 'HttpOnly' attribute is not set to true

Sensitive cookies without the \`HttpOnly\` property set are accessible by client-side scripts such as JavaScript. This makes them more vulnerable to being stolen by an XSS attack.

| Field | Value |
| --- | --- |
| Query | `go/cookie-httponly-not-set` |
| Language | Go |
| Kind | path-problem |
| Severity | warning |
| Security severity (CVSS-style) | 5.0 |
| Precision | high |
| Weaknesses | [CWE-1004](https://cwe.mitre.org/data/definitions/1004.html) |
| Tags | `security` |

## Overview

Cookies without the `HttpOnly` flag set are accessible to client-side scripts such as JavaScript running in the same origin. In case of a Cross-Site Scripting (XSS) vulnerability, the cookie can be stolen by a malicious script. If a sensitive cookie does not need to be accessed directly by client-side JS, the `HttpOnly` flag should be set.

## Recommendation

Set the `HttpOnly` flag to `true` for authentication cookies to ensure they are not accessible to client-side scripts.

## Example

In the following example, in the case marked BAD, the `HttpOnly` flag is not set, so the default value of `false` is used. In the case marked GOOD, the `HttpOnly` flag is set to `true`.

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
	http.SetCookie(w, &c) // BAD: The HttpOnly flag is set to false by default.
}

func handlerGood(w http.ResponseWriter, r *http.Request) {
	c := http.Cookie{
		Name:     "session",
		Value:    "secret",
		HttpOnly: true,
	}
	http.SetCookie(w, &c) // GOOD: The HttpOnly flag is set to true.
}
```

## References

- MDN: [Set-Cookie](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Set-Cookie) Header.
- PortSwigger: [Cookie without HttpOnly flag set](https://portswigger.net/kb/issues/00500600_cookie-without-httponly-flag-set)
