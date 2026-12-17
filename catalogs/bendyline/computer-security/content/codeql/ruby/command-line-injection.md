---
id: "codeql-rb-command-line-injection"
title: "Uncontrolled command line (Ruby)"
aliases:
  - "rb/command-line-injection"
  - "CWE-78"
  - "CWE-88"
codeql:
  id: "rb/command-line-injection"
  language: "ruby"
  kind: "path-problem"
  severity: "error"
  securitySeverity: 9.8
  precision: "high"
  cwes:
    - "CWE-78"
    - "CWE-88"
---

# Uncontrolled command line

Using externally controlled strings in a command line may allow a malicious user to change the meaning of the command.

| Field | Value |
| --- | --- |
| Query | `rb/command-line-injection` |
| Language | Ruby |
| Kind | path-problem |
| Severity | error |
| Security severity (CVSS-style) | 9.8 |
| Precision | high |
| Weaknesses | [CWE-78](https://cwe.mitre.org/data/definitions/78.html), [CWE-88](https://cwe.mitre.org/data/definitions/88.html) |
| Tags | `correctness`, `security` |

## Overview

Code that passes user input directly to `Kernel.system`, `Kernel.exec`, or some other library routine that executes a command, allows the user to execute malicious code.

## Recommendation

If possible, use hard-coded string literals to specify the command to run or library to load. Instead of passing the user input directly to the process or library function, examine the user input and then choose among hard-coded string literals.

If the applicable libraries or commands cannot be determined at compile time, then add code to verify that the user input string is safe before using it.

## Example

The following example shows code that takes a shell script that can be changed maliciously by a user, and passes it straight to `Kernel.system` without examining it first.

```ruby
class UsersController < ActionController::Base
  def create
    command = params[:command]
    system(command) # BAD
  end
end
```

## References

- OWASP: [Command Injection](https://community.owasp.org/attacks/Command_Injection).
