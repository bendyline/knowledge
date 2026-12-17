---
id: "codeql-cpp-overrunning-write-with-float"
title: "Potentially overrunning write with float to string conversion (C and C++)"
aliases:
  - "cpp/overrunning-write-with-float"
  - "CWE-120"
  - "CWE-787"
  - "CWE-805"
codeql:
  id: "cpp/overrunning-write-with-float"
  language: "cpp"
  kind: "problem"
  severity: "error"
  securitySeverity: 9.3
  precision: "medium"
  cwes:
    - "CWE-120"
    - "CWE-787"
    - "CWE-805"
---

# Potentially overrunning write with float to string conversion

Buffer write operations that do not control the length of data written may overflow when floating point inputs take extreme values.

| Field | Value |
| --- | --- |
| Query | `cpp/overrunning-write-with-float` |
| Language | C and C++ |
| Kind | problem |
| Severity | error |
| Security severity (CVSS-style) | 9.3 |
| Precision | medium |
| Weaknesses | [CWE-120](https://cwe.mitre.org/data/definitions/120.html), [CWE-787](https://cwe.mitre.org/data/definitions/787.html), [CWE-805](https://cwe.mitre.org/data/definitions/805.html) |
| Tags | `reliability`, `security` |

## Overview

The program performs a buffer copy or write operation that includes one or more float to string conversions (i.e. the %f format specifier), which may overflow the destination buffer if extreme inputs are given. In addition to causing program instability, techniques exist which may allow an attacker to use this vulnerability to execute arbitrary code.

## Recommendation

Always control the length of buffer copy and buffer write operations. `strncpy` should be used over `strcpy`, `snprintf` over `sprintf`, and in other cases 'n-variant' functions should be preferred.

## Example

```c
void displayValue(double value)
{
	char buffer[256];

	// BAD: extreme values may overflow the buffer
	sprintf(buffer, "%f", value);

	MessageBox(hWnd, buffer, "A Number", MB_OK);
}
```

In this example, the call to `sprintf` contains a `%f` format specifier. Though a 256 character buffer has been allowed, it is not sufficient for the most extreme floating point inputs. For example the representation of double value 1e304 (that is 1 with 304 zeroes after it) will overflow a buffer of this length.

To fix this issue three changes should be made:

- Control the size of the buffer using a preprocessor define.
- Replace the call to `sprintf` with `snprintf`, specifying the define as the maximum length to copy. This will prevent the buffer overflow.
- Consider using the `%g` format specifier instead of `%f`.

## References

- CERT C Coding Standard: [STR31-C. Guarantee that storage for strings has sufficient space for character data and the null terminator](https://www.securecoding.cert.org/confluence/display/c/STR31-C.+Guarantee+that+storage+for+strings+has+sufficient+space+for+character+data+and+the+null+terminator).
- CERT C++ Coding Standard: [STR50-CPP. Guarantee that storage for strings has sufficient space for character data and the null terminator](https://www.securecoding.cert.org/confluence/display/cplusplus/STR50-CPP.+Guarantee+that+storage+for+strings+has+sufficient+space+for+character+data+and+the+null+terminator).
