---
id: "codeql-go-insecure-tls"
title: "Insecure TLS configuration (Go)"
aliases:
  - "go/insecure-tls"
  - "CWE-327"
codeql:
  id: "go/insecure-tls"
  language: "go"
  kind: "path-problem"
  severity: "warning"
  securitySeverity: 7.5
  precision: "very-high"
  cwes:
    - "CWE-327"
---

# Insecure TLS configuration

If an application supports insecure TLS versions or ciphers, it may be vulnerable to machine-in-the-middle and other attacks.

| Field | Value |
| --- | --- |
| Query | `go/insecure-tls` |
| Language | Go |
| Kind | path-problem |
| Severity | warning |
| Security severity (CVSS-style) | 7.5 |
| Precision | very-high |
| Weaknesses | [CWE-327](https://cwe.mitre.org/data/definitions/327.html) |
| Tags | `security` |

## Overview

The TLS (Transport Layer Security) protocol secures communications over the Internet. The protocol allows client/server applications to communicate in a way that is designed to prevent eavesdropping, tampering, or message forgery.

The current latest version is 1.3 (with the 1.2 version still being considered secure). Older versions are not deemed to be secure anymore because of various security vulnerabilities, and tht makes them unfit for use in securing your applications.

Unfortunately, many applications and websites still support deprecated SSL/TLS versions and cipher suites.

## Recommendation

Only use secure TLS versions (1.3 and 1.2) and avoid using insecure cipher suites (you can see a list here: <https://golang.org/src/crypto/tls/cipher_suites.go#L81>)

A zero `MinVersion`, whether explicit or omitted, selects Go's default minimum TLS version. This is TLS 1.2 for clients since Go 1.18 and servers since Go 1.22. When using older Go versions or compatibility settings that allow older TLS versions, set `MinVersion` to `tls.VersionTLS12` or higher explicitly.

## Example

The following example shows a few ways how an insecure TLS configuration can be created:

```go
package main

import (
	"crypto/tls"
)

func main() {}

func insecureMinMaxTlsVersion() {
	{
		config := &tls.Config{}
		config.MinVersion = tls.VersionTLS10 // BAD: TLS 1.0 is a non-secure version of the protocol; it's not safe to use it as MinVersion.
	}
	{
		config := &tls.Config{}
		config.MinVersion = tls.VersionSSL30 // BAD: SSL 3.0 is a non-secure version of the protocol; it's not safe to use it as MinVersion.
	}
	{
		config := &tls.Config{}
		config.MaxVersion = tls.VersionSSL30 // BAD: SSL 3.0 is a non-secure version of the protocol; it's not safe to use it as MaxVersion.
	}
}

func insecureCipherSuites() {
	config := &tls.Config{
		CipherSuites: []uint16{
			tls.TLS_RSA_WITH_RC4_128_SHA, // BAD: TLS_RSA_WITH_RC4_128_SHA is one of the non-secure cipher suites; it's not safe to be used.
		},
	}
	_ = config
}
```

The following example shows how to create a safer TLS configuration:

```go
package main

import "crypto/tls"

func saferTLSConfig() {
	config := &tls.Config{}
	config.MinVersion = tls.VersionTLS12
	config.MaxVersion = tls.VersionTLS13
	// OR
	config.MaxVersion = 0 // GOOD: Setting MaxVersion to 0 means that the highest version available in the package will be used.
}
```

## References

- Wikipedia: [Transport Layer Security](https://en.wikipedia.org/wiki/Transport_Layer_Security)
- Mozilla: [Security/Server Side TLS](https://wiki.mozilla.org/Security/Server_Side_TLS)
- OWASP: [Transport Layer Protection Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Protection_Cheat_Sheet.html)
