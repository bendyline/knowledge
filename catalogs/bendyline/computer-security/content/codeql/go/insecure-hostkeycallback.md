---
id: "codeql-go-insecure-hostkeycallback"
title: "Use of insecure HostKeyCallback implementation (Go)"
aliases:
  - "go/insecure-hostkeycallback"
  - "CWE-322"
codeql:
  id: "go/insecure-hostkeycallback"
  language: "go"
  kind: "path-problem"
  severity: "warning"
  securitySeverity: 8.2
  precision: "high"
  cwes:
    - "CWE-322"
---

# Use of insecure HostKeyCallback implementation

Detects insecure SSL client configurations with an implementation of the \`HostKeyCallback\` that accepts all host keys.

| Field | Value |
| --- | --- |
| Query | `go/insecure-hostkeycallback` |
| Language | Go |
| Kind | path-problem |
| Severity | warning |
| Security severity (CVSS-style) | 8.2 |
| Precision | high |
| Weaknesses | [CWE-322](https://cwe.mitre.org/data/definitions/322.html) |
| Tags | `security` |

## Overview

The `ClientConfig` specifying the configuration for establishing a SSH connection has a field `HostKeyCallback` that must be initialized with a function that validates the host key returned by the server.

Not properly verifying the host key returned by a server provides attackers with an opportunity to perform a Machine-in-the-Middle (MitM) attack. A successful attack can compromise the confidentiality and integrity of the information communicated with the server.

The `ssh` package provides the predefined callback `InsecureIgnoreHostKey` that can be used during development and testing. It accepts any provided host key. This callback, or a semantically similar callback, should not be used in production code.

## Recommendation

The `HostKeyCallback` field of `ClientConfig` should be initialized with a function that validates a host key against an allow list. If a key is not on a predefined allow list, the connection must be terminated and the failed security operation should be logged.

When the allow list contains only a single host key then the function `FixedHostKey` can be used.

## Example

The following example shows the use of `InsecureIgnoreHostKey` and an insecure host key callback implementation commonly used in non-production code.

```go
package main

import (
	"golang.org/x/crypto/ssh"
	"net"
)

func main() {}

func insecureIgnoreHostKey() {
	_ = &ssh.ClientConfig{
		User:            "username",
		Auth:            []ssh.AuthMethod{nil},
		HostKeyCallback: ssh.InsecureIgnoreHostKey(),
	}
}

func insecureHostKeyCallback() {
	_ = &ssh.ClientConfig{
		User: "username",
		Auth: []ssh.AuthMethod{nil},
		HostKeyCallback: ssh.HostKeyCallback(
			func(hostname string, remote net.Addr, key ssh.PublicKey) error {
				return nil
			}),
	}
}
```

The next example shows a secure implementation using the `FixedHostKey` that implements an allow-list.

```go
package main

import (
	"golang.org/x/crypto/ssh"
	"io/ioutil"
)

func main() {}

func secureHostKeyCallback() {
	publicKeyBytes, _ := ioutil.ReadFile("allowed_hostkey.pub")
	publicKey, _ := ssh.ParsePublicKey(publicKeyBytes)

	_ = &ssh.ClientConfig{
		User:            "username",
		Auth:            []ssh.AuthMethod{nil},
		HostKeyCallback: ssh.FixedHostKey(publicKey),
	}
}
```

## References

- Go Dev: [package ssh](https://pkg.go.dev/golang.org/x/crypto/ssh?tab=doc).
