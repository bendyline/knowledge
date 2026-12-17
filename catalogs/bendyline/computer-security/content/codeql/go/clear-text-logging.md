---
id: "codeql-go-clear-text-logging"
title: "Clear-text logging of sensitive information (Go)"
aliases:
  - "go/clear-text-logging"
  - "CWE-312"
  - "CWE-315"
  - "CWE-359"
codeql:
  id: "go/clear-text-logging"
  language: "go"
  kind: "path-problem"
  severity: "error"
  securitySeverity: 7.5
  precision: "high"
  cwes:
    - "CWE-312"
    - "CWE-315"
    - "CWE-359"
---

# Clear-text logging of sensitive information

Logging sensitive information without encryption or hashing can expose it to an attacker.

| Field | Value |
| --- | --- |
| Query | `go/clear-text-logging` |
| Language | Go |
| Kind | path-problem |
| Severity | error |
| Security severity (CVSS-style) | 7.5 |
| Precision | high |
| Weaknesses | [CWE-312](https://cwe.mitre.org/data/definitions/312.html), [CWE-315](https://cwe.mitre.org/data/definitions/315.html), [CWE-359](https://cwe.mitre.org/data/definitions/359.html) |
| Tags | `security` |

## Overview

Sensitive information that is logged unencrypted is accessible to an attacker who gains access to the logs.

## Recommendation

Ensure that sensitive information is always encrypted or obfuscated before being logged.

In general, decrypt sensitive information only at the point where it is necessary for it to be used in cleartext.

Be aware that external processes often store the standard out and standard error streams of the application, causing logged sensitive information to be stored.

## Example

The following example code logs user credentials (in this case, their password) in plain text:

```go
package main

import (
	"log"
	"net/http"
)

func serve() {
	http.HandleFunc("/register", func(w http.ResponseWriter, r *http.Request) {
		r.ParseForm()
		user := r.Form.Get("user")
		pw := r.Form.Get("password")

		log.Printf("Registering new user %s with password %s.\n", user, pw)
	})
	http.ListenAndServe(":80", nil)
}
```

Instead, the credentials should be encrypted, obfuscated, or omitted entirely:

```go
package main

import (
	"log"
	"net/http"
)

func serve1() {
	http.HandleFunc("/register", func(w http.ResponseWriter, r *http.Request) {
		r.ParseForm()
		user := r.Form.Get("user")
		pw := r.Form.Get("password")

		log.Printf("Registering new user %s.\n", user)

		// ...
		use(pw)
	})
	http.ListenAndServe(":80", nil)
}
```

## References

- M. Dowd, J. McDonald and J. Schuhm, *The Art of Software Security Assessment*, 1st Edition, Chapter 2 - 'Common Vulnerabilities of Encryption', p. 43. Addison Wesley, 2006.
- M. Howard and D. LeBlanc, *Writing Secure Code*, 2nd Edition, Chapter 9 - 'Protecting Secret Data', p. 299. Microsoft, 2002.
- OWASP: [Logging Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html).
