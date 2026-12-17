---
id: "codeql-go-request-forgery"
title: "Uncontrolled data used in network request (Go)"
aliases:
  - "go/request-forgery"
  - "CWE-918"
codeql:
  id: "go/request-forgery"
  language: "go"
  kind: "path-problem"
  severity: "error"
  securitySeverity: 9.1
  precision: "high"
  cwes:
    - "CWE-918"
---

# Uncontrolled data used in network request

Sending network requests with user-controlled data allows for request forgery attacks.

| Field | Value |
| --- | --- |
| Query | `go/request-forgery` |
| Language | Go |
| Kind | path-problem |
| Severity | error |
| Security severity (CVSS-style) | 9.1 |
| Precision | high |
| Weaknesses | [CWE-918](https://cwe.mitre.org/data/definitions/918.html) |
| Tags | `security` |

## Overview

Directly incorporating user input into an HTTP request without validating the input can facilitate different kinds of request forgery attacks, where the attacker essentially controls the request. If the vulnerable request is in server-side code, then security mechanisms, such as external firewalls, can be bypassed. If the vulnerable request is in client-side code, then unsuspecting users can send malicious requests to other servers, potentially resulting in a DDOS attack.

## Recommendation

To guard against request forgery, it is advisable to avoid putting user input directly into a network request. If a flexible network request mechanism is required, it is recommended to maintain a list of authorized request targets and choose from that list based on the user input provided.

## Example

The following example shows an HTTP request parameter being used directly in a URL request without validating the input, which facilitates an SSRF attack. The request `http.Get(...)` is vulnerable since attackers can choose the value of `target` to be anything they want. For instance, the attacker can choose `"internal.example.com/#"` as the target, causing the URL used in the request to be `"https://internal.example.com/#.example.com/data"`.

A request to `https://internal.example.com` may be problematic if that server is not meant to be directly accessible from the attacker's machine.

```go
package main

import (
	"net/http"
)

func handler(w http.ResponseWriter, req *http.Request) {
	target := req.FormValue("target")

	// BAD: `target` is controlled by the attacker
	resp, err := http.Get("https://" + target + ".example.com/data/")
	if err != nil {
		// error handling
	}

	// process request response
	use(resp)
}
```

One way to remedy the problem is to use the user input to select a known fixed string before performing the request:

```go
package main

import (
	"net/http"
)

func handler1(w http.ResponseWriter, req *http.Request) {
	target := req.FormValue("target")

	var subdomain string
	if target == "EU" {
		subdomain = "europe"
	} else {
		subdomain = "world"
	}

	// GOOD: `subdomain` is controlled by the server
	resp, err := http.Get("https://" + subdomain + ".example.com/data/")
	if err != nil {
		// error handling
	}

	// process request response
	use(resp)
}
```

## References

- OWASP: [SSRF](https://www.owasp.org/index.php/Server_Side_Request_Forgery)
