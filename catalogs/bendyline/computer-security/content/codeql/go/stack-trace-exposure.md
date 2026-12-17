---
id: "codeql-go-stack-trace-exposure"
title: "Information exposure through a stack trace (Go)"
aliases:
  - "go/stack-trace-exposure"
  - "CWE-209"
  - "CWE-497"
codeql:
  id: "go/stack-trace-exposure"
  language: "go"
  kind: "path-problem"
  severity: "error"
  securitySeverity: 5.4
  precision: "high"
  cwes:
    - "CWE-209"
    - "CWE-497"
---

# Information exposure through a stack trace

Information from a stack trace propagates to an external user. Stack traces can unintentionally reveal implementation details that are useful to an attacker for developing a subsequent exploit.

| Field | Value |
| --- | --- |
| Query | `go/stack-trace-exposure` |
| Language | Go |
| Kind | path-problem |
| Severity | error |
| Security severity (CVSS-style) | 5.4 |
| Precision | high |
| Weaknesses | [CWE-209](https://cwe.mitre.org/data/definitions/209.html), [CWE-497](https://cwe.mitre.org/data/definitions/497.html) |
| Tags | `security` |

## Overview

Software developers often add stack traces to error messages, as a debugging aid. Whenever that error message occurs for an end user, the developer can use the stack trace to help identify how to fix the problem. In particular, stack traces can tell the developer more about the sequence of events that led to a failure, as opposed to merely the final state of the software when the error occurred.

Unfortunately, the same information can be useful to an attacker. The sequence of class names in a stack trace can reveal the structure of the application as well as any internal components it relies on.

## Recommendation

Send the user a more generic error message that reveals less information. Either suppress the stack trace entirely, or log it only on the server.

## Example

In the following example, a panic is handled in two different ways. In the first version, labeled BAD, a detailed stack trace is written to a user-facing HTTP response object, which may disclose sensitive information. In the second version, the error message is logged only on the server. That way, the developers can still access and use the error log, but remote users will not see the information.

```go
package example

import (
	"log"
	"net/http"
	"runtime"
)

func handlePanic(w http.ResponseWriter, r *http.Request) {
	buf := make([]byte, 2<<16)
	buf = buf[:runtime.Stack(buf, true)]
	// BAD: printing a stack trace back to the response
	w.Write(buf)
	// GOOD: logging the response to the server and sending
	// a more generic message.
	log.Printf("Panic: %s", buf)
	w.Write([]byte("An unexpected runtime error occurred"))
}
```

## References

- OWASP: [Improper Error Handling](https://owasp.org/www-community/Improper_Error_Handling).
