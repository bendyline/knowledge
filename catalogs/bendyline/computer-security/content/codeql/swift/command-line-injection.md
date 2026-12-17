---
id: "codeql-swift-command-line-injection"
title: "System command built from user-controlled sources (Swift)"
aliases:
  - "swift/command-line-injection"
  - "CWE-78"
  - "CWE-88"
codeql:
  id: "swift/command-line-injection"
  language: "swift"
  kind: "path-problem"
  severity: "error"
  securitySeverity: 9.8
  precision: "high"
  cwes:
    - "CWE-78"
    - "CWE-88"
---

# System command built from user-controlled sources

Building a system command from user-controlled sources may allow a malicious user to change the meaning of the command.

| Field | Value |
| --- | --- |
| Query | `swift/command-line-injection` |
| Language | Swift |
| Kind | path-problem |
| Severity | error |
| Security severity (CVSS-style) | 9.8 |
| Precision | high |
| Weaknesses | [CWE-78](https://cwe.mitre.org/data/definitions/78.html), [CWE-88](https://cwe.mitre.org/data/definitions/88.html) |
| Tags | `security` |

## Overview

Constructing a system command with unsanitized user input is dangerous, since a malicious user may be able to craft input that executes arbitrary code.

## Recommendation

If possible, use hard-coded string literals to specify the command to run. Instead of interpreting user input directly as command names, examine the input and then choose among hard-coded string literals.

If this is not possible, then add sanitization code to verify that the user input is safe before using it.

## Example

The following example executes code from user input without sanitizing it first:

```swift
var task = Process()
task.launchPath = "/bin/bash"
task.arguments = ["-c", userControlledString] // BAD

task.launch()
```

If user input is used to construct a command it should be checked first. This ensures that the user cannot insert characters that have special meanings:

```swift
func validateCommand(_ command: String) -> String? {
    let allowedCommands = ["ls -l", "pwd", "echo"]
    if allowedCommands.contains(command) {
        return command
    }
    return nil
}

if let validatedString = validateCommand(userControlledString) {
    var task = Process()
    task.launchPath = "/bin/bash"
    task.arguments = ["-c", validatedString] // GOOD

    task.launch()
}
```

## References

- OWASP: [Command Injection](https://community.owasp.org/attacks/Command_Injection).
