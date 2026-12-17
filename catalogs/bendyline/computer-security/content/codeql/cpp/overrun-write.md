---
id: "codeql-cpp-overrun-write"
title: "Overrunning write (C and C++)"
aliases:
  - "cpp/overrun-write"
  - "CWE-119"
  - "CWE-131"
codeql:
  id: "cpp/overrun-write"
  language: "cpp"
  kind: "path-problem"
  severity: "error"
  securitySeverity: 9.3
  precision: "medium"
  cwes:
    - "CWE-119"
    - "CWE-131"
---

# Overrunning write

Exceeding the size of a static array during write or access operations may result in a buffer overflow.

| Field | Value |
| --- | --- |
| Query | `cpp/overrun-write` |
| Language | C and C++ |
| Kind | path-problem |
| Severity | error |
| Security severity (CVSS-style) | 9.3 |
| Precision | medium |
| Weaknesses | [CWE-119](https://cwe.mitre.org/data/definitions/119.html), [CWE-131](https://cwe.mitre.org/data/definitions/131.html) |
| Tags | `reliability`, `security` |

## Overview

You must ensure that you do not exceed the size of an allocation during write and read operations. If an operation attempts to write to or access an element that is outside the range of the allocation then this results in a buffer overflow. Buffer overflows can lead to anything from a segmentation fault to a security vulnerability.

## Recommendation

Check the offsets and sizes used in the highlighted operations to ensure that a buffer overflow will not occur.

## Example

```cpp
int f(char * s, unsigned size) {
	char* buf = (char*)malloc(size);

	strncpy(buf, s, size + 1); // wrong: copy may exceed size of buf

	for (int i = 0; i <= size; i++) { // wrong: upper limit that is higher than size of buf
		cout << buf[i];
	}
}
```

## References

- I. Gerg. *An Overview and Example of the Buffer-Overflow Exploit*. IANewsletter vol 7 no 4. 2005.
- M. Donaldson. *Inside the Buffer Overflow Attack: Mechanism, Method & Prevention*. SANS Institute InfoSec Reading Room. 2002.
