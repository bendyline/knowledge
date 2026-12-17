---
id: "codeql-go-disabled-certificate-check"
title: "Disabled TLS certificate check (Go)"
aliases:
  - "go/disabled-certificate-check"
  - "CWE-295"
codeql:
  id: "go/disabled-certificate-check"
  language: "go"
  kind: "problem"
  severity: "warning"
  securitySeverity: 7.5
  precision: "high"
  cwes:
    - "CWE-295"
---

# Disabled TLS certificate check

If an application disables TLS certificate checking, it may be vulnerable to man-in-the-middle attacks.

| Field | Value |
| --- | --- |
| Query | `go/disabled-certificate-check` |
| Language | Go |
| Kind | problem |
| Severity | warning |
| Security severity (CVSS-style) | 7.5 |
| Precision | high |
| Weaknesses | [CWE-295](https://cwe.mitre.org/data/definitions/295.html) |
| Tags | `security` |

## Overview

The field `InsecureSkipVerify` controls whether a TLS client verifies the server's certificate chain and host name. If set to `true`, the client will accept any certificate and any host name in that certificate, making it susceptible to man-in-the-middle attacks.

## Recommendation

Do not set `InsecureSkipVerify` to `true` except in tests.

## Example

The following code snippet shows a function that performs an HTTP request over TLS with certificate verification disabled:

```go
package main

import (
	"crypto/tls"
	"net/http"
)

func doAuthReq(authReq *http.Request) *http.Response {
	tr := &http.Transport{
		TLSClientConfig: &tls.Config{InsecureSkipVerify: true},
	}
	client := &http.Client{Transport: tr}
	res, _ := client.Do(authReq)
	return res
}
```

While this is acceptable in a test, it should not be used in production code. Instead, certificates should be configured such that verification can be performed.

## References

- Package tls: [Config](https://golang.org/pkg/crypto/tls/#Config).
- SSL.com: [Browsers and Certificate Validation](https://www.ssl.com/article/browsers-and-certificate-validation/).
