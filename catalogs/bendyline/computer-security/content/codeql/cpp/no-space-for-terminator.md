---
id: "codeql-cpp-no-space-for-terminator"
title: "No space for zero terminator (C and C++)"
aliases:
  - "cpp/no-space-for-terminator"
  - "CWE-131"
  - "CWE-120"
  - "CWE-122"
codeql:
  id: "cpp/no-space-for-terminator"
  language: "cpp"
  kind: "problem"
  severity: "error"
  securitySeverity: 9.8
  precision: "high"
  cwes:
    - "CWE-131"
    - "CWE-120"
    - "CWE-122"
---

# No space for zero terminator

Allocating a buffer using 'malloc' without ensuring that there is always space for the entire string and a zero terminator can cause a buffer overrun.

| Field | Value |
| --- | --- |
| Query | `cpp/no-space-for-terminator` |
| Language | C and C++ |
| Kind | problem |
| Severity | error |
| Security severity (CVSS-style) | 9.8 |
| Precision | high |
| Weaknesses | [CWE-131](https://cwe.mitre.org/data/definitions/131.html), [CWE-120](https://cwe.mitre.org/data/definitions/120.html), [CWE-122](https://cwe.mitre.org/data/definitions/122.html) |
| Tags | `reliability`, `security` |

## Overview

This rule identifies calls to `malloc` that call `strlen` to determine the required buffer size, but do not allocate space for the zero terminator.

## Recommendation

The highlighted code segment creates a buffer without ensuring it's large enough to accommodate the copied data. This leaves the code susceptible to a buffer overflow attack, which could lead to anything from program crashes to malicious code execution.

Increase the size of the buffer being allocated by one or replace `malloc`, `strcpy` pairs with a call to `strdup`

## Example

```c
void flawed_strdup(const char *input)
{
	char *copy;

	/* Fail to allocate space for terminating '\0' */
	copy = (char *)malloc(strlen(input));
	strcpy(copy, input);
	return copy;
}
```

## References

- CERT C Coding Standard: [MEM35-C. Allocate sufficient memory for an object](https://www.securecoding.cert.org/confluence/display/c/MEM35-C.+Allocate+sufficient+memory+for+an+object).
