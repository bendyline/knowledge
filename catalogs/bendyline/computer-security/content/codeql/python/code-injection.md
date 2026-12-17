---
id: "codeql-py-code-injection"
title: "Code injection (Python)"
aliases:
  - "py/code-injection"
  - "CWE-94"
  - "CWE-95"
  - "CWE-116"
codeql:
  id: "py/code-injection"
  language: "python"
  kind: "path-problem"
  severity: "error"
  securitySeverity: 9.3
  precision: "high"
  cwes:
    - "CWE-94"
    - "CWE-95"
    - "CWE-116"
---

# Code injection

Interpreting unsanitized user input as code allows a malicious user to perform arbitrary code execution.

| Field | Value |
| --- | --- |
| Query | `py/code-injection` |
| Language | Python |
| Kind | path-problem |
| Severity | error |
| Security severity (CVSS-style) | 9.3 |
| Precision | high |
| Weaknesses | [CWE-94](https://cwe.mitre.org/data/definitions/94.html), [CWE-95](https://cwe.mitre.org/data/definitions/95.html), [CWE-116](https://cwe.mitre.org/data/definitions/116.html) |
| Tags | `security` |

## Overview

Directly evaluating user input (for example, an HTTP request parameter) as code without properly sanitizing the input first allows an attacker arbitrary code execution. This can occur when user input is passed to code that interprets it as an expression to be evaluated, such as `eval` or `exec`.

## Recommendation

Avoid including user input in any expression that may be dynamically evaluated. If user input must be included, use context-specific escaping before including it. It is important that the correct escaping is used for the type of evaluation that will occur.

## Example

The following example shows two functions setting a name from a request. The first function uses `exec` to execute the `setname` function. This is dangerous as it can allow a malicious user to execute arbitrary code on the server. For example, the user could supply the value `"' + subprocess.call('rm -rf') + '"` to destroy the server's file system. The second function calls the `setname` function directly and is thus safe.

```python
urlpatterns = [
    # Route to code_execution
    url(r'^code-ex1$', code_execution_bad, name='code-execution-bad'),
    url(r'^code-ex2$', code_execution_good, name='code-execution-good')
]

def code_execution(request):
    if request.method == 'POST':
        first_name = base64.decodestring(request.POST.get('first_name', ''))
        #BAD -- Allow user to define code to be run.
        exec("setname('%s')" % first_name)

def code_execution(request):
    if request.method == 'POST':
        first_name = base64.decodestring(request.POST.get('first_name', ''))
        #GOOD --Call code directly
        setname(first_name)
```

## References

- OWASP: [Code Injection](https://www.owasp.org/index.php/Code_Injection).
- Wikipedia: [Code Injection](https://en.wikipedia.org/wiki/Code_injection).
