---
id: "codeql-py-command-line-injection"
title: "Uncontrolled command line (Python)"
aliases:
  - "py/command-line-injection"
  - "CWE-78"
  - "CWE-88"
codeql:
  id: "py/command-line-injection"
  language: "python"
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
| Query | `py/command-line-injection` |
| Language | Python |
| Kind | path-problem |
| Severity | error |
| Security severity (CVSS-style) | 9.8 |
| Precision | high |
| Weaknesses | [CWE-78](https://cwe.mitre.org/data/definitions/78.html), [CWE-88](https://cwe.mitre.org/data/definitions/88.html) |
| Tags | `correctness`, `security` |

## Overview

Code that passes user input directly to `exec`, `eval`, or some other library routine that executes a command, allows the user to execute malicious code.

## Recommendation

If possible, use hard-coded string literals to specify the command to run or the library to load. Instead of passing the user input directly to the process or library function, examine the user input and then choose among hard-coded string literals.

If the applicable libraries or commands cannot be determined at compile time, then add code to verify that the user input string is safe before using it.

## Example

The following example shows two functions. The first is unsafe as it takes a shell script that can be changed by a user, and passes it straight to `subprocess.call()` without examining it first. The second is safe as it selects the command from a predefined allowlist.

```python
urlpatterns = [
    # Route to command_execution
    url(r'^command-ex1$', command_execution_unsafe, name='command-execution-unsafe'),
    url(r'^command-ex2$', command_execution_safe, name='command-execution-safe')
]

COMMANDS = {
    "list" :"ls",
    "stat" : "stat"
}

def command_execution_unsafe(request):
    if request.method == 'POST':
        action = request.POST.get('action', '')
        #BAD -- No sanitizing of input
        subprocess.call(["application", action])

def command_execution_safe(request):
    if request.method == 'POST':
        action = request.POST.get('action', '')
        #GOOD -- Use an allowlist
        subprocess.call(["application", COMMANDS[action]])
```

## References

- OWASP: [Command Injection](https://community.owasp.org/attacks/Command_Injection).
