---
id: "codeql-py-flask-debug"
title: "Flask app is run in debug mode (Python)"
aliases:
  - "py/flask-debug"
  - "CWE-215"
  - "CWE-489"
codeql:
  id: "py/flask-debug"
  language: "python"
  kind: "problem"
  severity: "error"
  securitySeverity: 7.5
  precision: "high"
  cwes:
    - "CWE-215"
    - "CWE-489"
---

# Flask app is run in debug mode

Running a Flask app in debug mode may allow an attacker to run arbitrary code through the Werkzeug debugger.

| Field | Value |
| --- | --- |
| Query | `py/flask-debug` |
| Language | Python |
| Kind | problem |
| Severity | error |
| Security severity (CVSS-style) | 7.5 |
| Precision | high |
| Weaknesses | [CWE-215](https://cwe.mitre.org/data/definitions/215.html), [CWE-489](https://cwe.mitre.org/data/definitions/489.html) |
| Tags | `security` |

## Overview

Running a Flask application with debug mode enabled may allow an attacker to gain access through the Werkzeug debugger.

## Recommendation

Ensure that Flask applications that are run in a production environment have debugging disabled.

## Example

Running the following code starts a Flask webserver that has debugging enabled. By visiting `/crash`, it is possible to gain access to the debugger, and run arbitrary code through the interactive debugger.

```python
from flask import Flask

app = Flask(__name__)

@app.route('/crash')
def main():
    raise Exception()

app.run(debug=True)
```

## References

- Flask Quickstart Documentation: [Debug Mode](https://flask.palletsprojects.com/en/stable/quickstart/#debug-mode).
- Werkzeug Documentation: [Debugging Applications](http://werkzeug.pocoo.org/docs/0.14/debug/).
