---
id: "codeql-py-clear-text-storage-sensitive-data"
title: "Clear-text storage of sensitive information (Python)"
aliases:
  - "py/clear-text-storage-sensitive-data"
  - "CWE-312"
  - "CWE-315"
  - "CWE-359"
codeql:
  id: "py/clear-text-storage-sensitive-data"
  language: "python"
  kind: "path-problem"
  severity: "error"
  securitySeverity: 7.5
  precision: "high"
  cwes:
    - "CWE-312"
    - "CWE-315"
    - "CWE-359"
---

# Clear-text storage of sensitive information

Sensitive information stored without encryption or hashing can expose it to an attacker.

| Field | Value |
| --- | --- |
| Query | `py/clear-text-storage-sensitive-data` |
| Language | Python |
| Kind | path-problem |
| Severity | error |
| Security severity (CVSS-style) | 7.5 |
| Precision | high |
| Weaknesses | [CWE-312](https://cwe.mitre.org/data/definitions/312.html), [CWE-315](https://cwe.mitre.org/data/definitions/315.html), [CWE-359](https://cwe.mitre.org/data/definitions/359.html) |
| Tags | `security` |

## Overview

Sensitive information that is stored unencrypted is accessible to an attacker who gains access to the storage. This is particularly important for cookies, which are stored on the machine of the end-user.

## Recommendation

Ensure that sensitive information is always encrypted before being stored. If possible, avoid placing sensitive information in cookies altogether. Instead, prefer storing, in the cookie, a key that can be used to look up the sensitive information.

In general, decrypt sensitive information only at the point where it is necessary for it to be used in cleartext.

Be aware that external processes often store the `standard out` and `standard error` streams of the application, causing logged sensitive information to be stored as well.

## Example

The following example code stores user credentials (in this case, their password) in a cookie in plain text:

```python
from flask import Flask, make_response, request

app = Flask("Leak password")

@app.route('/')
def index():
    password = request.args.get("password")
    resp = make_response(render_template(...))
    resp.set_cookie("password", password)
    return resp
```

Instead, the credentials should be encrypted, for instance by using the `cryptography` module, or not stored at all.

## References

- M. Dowd, J. McDonald and J. Schuhm, *The Art of Software Security Assessment*, 1st Edition, Chapter 2 - 'Common Vulnerabilities of Encryption', p. 43. Addison Wesley, 2006.
- M. Howard and D. LeBlanc, *Writing Secure Code*, 2nd Edition, Chapter 9 - 'Protecting Secret Data', p. 299. Microsoft, 2002.
