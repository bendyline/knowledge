---
id: "codeql-cpp-open-call-with-mode-argument"
title: "File opened with O_CREAT flag but without mode argument (C and C++)"
aliases:
  - "cpp/open-call-with-mode-argument"
  - "CWE-732"
codeql:
  id: "cpp/open-call-with-mode-argument"
  language: "cpp"
  kind: "problem"
  severity: "error"
  securitySeverity: 7.8
  precision: "high"
  cwes:
    - "CWE-732"
---

# File opened with O_CREAT flag but without mode argument

Opening a file with the O_CREAT flag but without mode argument reads arbitrary bytes from the stack.

| Field | Value |
| --- | --- |
| Query | `cpp/open-call-with-mode-argument` |
| Language | C and C++ |
| Kind | problem |
| Severity | error |
| Security severity (CVSS-style) | 7.8 |
| Precision | high |
| Weaknesses | [CWE-732](https://cwe.mitre.org/data/definitions/732.html) |
| Tags | `security` |

## Overview

When opening a file with the `O_CREAT` or `O_TMPFILE` flag, the `mode` must be supplied. If the `mode` argument is omitted, some arbitrary bytes from the stack will be used as the file mode. This leaks some bits from the stack into the permissions of the file.

## Recommendation

The `mode` must be supplied when `O_CREAT` or `O_TMPFILE` is specified.

## Example

The first example opens a file with the `O_CREAT` flag without supplying the `mode` argument. In this case arbitrary bytes from the stack will be used as `mode` argument. The second example correctly supplies the `mode` argument and creates a file that is user readable and writable.

```c
int open_file_bad() {
	// BAD - this uses arbitrary bytes from the stack as mode argument
        return open(FILE, O_CREAT)
}

int open_file_good() {
	// GOOD - the mode argument is supplied
        return open(FILE, O_CREAT, S_IRUSR | S_IWUSR)
}
```
