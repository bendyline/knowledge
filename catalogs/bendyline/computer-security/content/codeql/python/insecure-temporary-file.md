---
id: "codeql-py-insecure-temporary-file"
title: "Insecure temporary file (Python)"
aliases:
  - "py/insecure-temporary-file"
  - "CWE-377"
codeql:
  id: "py/insecure-temporary-file"
  language: "python"
  kind: "problem"
  severity: "error"
  securitySeverity: 7
  precision: "high"
  cwes:
    - "CWE-377"
---

# Insecure temporary file

Creating a temporary file using this method may be insecure.

| Field | Value |
| --- | --- |
| Query | `py/insecure-temporary-file` |
| Language | Python |
| Kind | problem |
| Severity | error |
| Security severity (CVSS-style) | 7.0 |
| Precision | high |
| Weaknesses | [CWE-377](https://cwe.mitre.org/data/definitions/377.html) |
| Tags | `security` |

## Overview

Functions that create temporary file names (such as `tempfile.mktemp` and `os.tempnam`) are fundamentally insecure, as they do not ensure exclusive access to a file with the temporary name they return. The file name returned by these functions is guaranteed to be unique on creation but the file must be opened in a separate operation. There is no guarantee that the creation and open operations will happen atomically. This provides an opportunity for an attacker to interfere with the file before it is opened.

Note that `mktemp` has been deprecated since Python 2.3.

## Recommendation

Replace the use of `mktemp` with some of the more secure functions in the `tempfile` module, such as `TemporaryFile`. If the file is intended to be accessed from other processes, consider using the `NamedTemporaryFile` function.

## Example

The following piece of code opens a temporary file and writes a set of results to it. Because the file name is created using `mktemp`, another process may access this file before it is opened using `open`.

```python
from tempfile import mktemp

def write_results(results):
    filename = mktemp()
    with open(filename, "w+") as f:
        f.write(results)
    print("Results written to", filename)
```

By changing the code to use `NamedTemporaryFile` instead, the file is opened immediately.

```python
from tempfile import NamedTemporaryFile

def write_results(results):
    with NamedTemporaryFile(mode="w+", delete=False) as f:
        f.write(results)
    print("Results written to", f.name)
```

## References

- Python Standard Library: [tempfile.mktemp](https://docs.python.org/3/library/tempfile.html#tempfile.mktemp).
