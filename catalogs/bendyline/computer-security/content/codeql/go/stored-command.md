---
id: "codeql-go-stored-command"
title: "Command built from stored data (Go)"
aliases:
  - "go/stored-command"
  - "CWE-78"
codeql:
  id: "go/stored-command"
  language: "go"
  kind: "path-problem"
  severity: "error"
  securitySeverity: 9.8
  precision: "low"
  cwes:
    - "CWE-78"
---

# Command built from stored data

Building a system command from stored data that is user-controlled can lead to execution of malicious code by the user.

| Field | Value |
| --- | --- |
| Query | `go/stored-command` |
| Language | Go |
| Kind | path-problem |
| Severity | error |
| Security severity (CVSS-style) | 9.8 |
| Precision | low |
| Weaknesses | [CWE-78](https://cwe.mitre.org/data/definitions/78.html) |
| Tags | `security` |

## Overview

If a system command invocation is built from stored data without sufficient sanitization, and that data is stored from a user input, a malicious user may be able to run commands to exfiltrate data or compromise the system.

## Recommendation

If possible, use hard-coded string literals to specify the command to run. Instead of interpreting stored input directly as command names, examine the input and then choose among hard-coded string literals.

If this is not possible, then add sanitization code to verify that the user input is safe before using it.

## Example

In the following example, the function `run` runs a command directly from the result of a query:

```go
package main

import (
	"database/sql"
	"os/exec"
)

var db *sql.DB

func run(query string) {
	rows, _ := db.Query(query)
	var cmdName string
	rows.Scan(&cmdName)
	cmd := exec.Command(cmdName)
	cmd.Run()
}
```

The function extracts the name of a system command from the database query, and then runs it without any further checks, which can cause a command-injection vulnerability. A possible solution is to ensure that commands are checked against a whitelist:

```go
package main

import (
	"database/sql"
	"os/exec"
)

var db *sql.DB

func run(query string) {
	rows, _ := db.Query(query)
	var cmdName string
	rows.Scan(&cmdName)
	if cmdName == "mybinary1" || cmdName == "mybinary2" {
		cmd := exec.Command(cmdName)
	}
	cmd.Run()
}
```

## References

- OWASP: [Command Injection](https://community.owasp.org/attacks/Command_Injection).
