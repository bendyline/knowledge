---
id: "codeql-cpp-unbounded-write"
title: "Unbounded write (C and C++)"
aliases:
  - "cpp/unbounded-write"
  - "CWE-120"
  - "CWE-787"
  - "CWE-805"
codeql:
  id: "cpp/unbounded-write"
  language: "cpp"
  kind: "path-problem"
  severity: "error"
  securitySeverity: 9.3
  precision: "medium"
  cwes:
    - "CWE-120"
    - "CWE-787"
    - "CWE-805"
---

# Unbounded write

Buffer write operations that do not control the length of data written may overflow.

| Field | Value |
| --- | --- |
| Query | `cpp/unbounded-write` |
| Language | C and C++ |
| Kind | path-problem |
| Severity | error |
| Security severity (CVSS-style) | 9.3 |
| Precision | medium |
| Weaknesses | [CWE-120](https://cwe.mitre.org/data/definitions/120.html), [CWE-787](https://cwe.mitre.org/data/definitions/787.html), [CWE-805](https://cwe.mitre.org/data/definitions/805.html) |
| Tags | `reliability`, `security` |

## Overview

The program performs a buffer copy or write operation with no upper limit on the size of the copy. An unexpectedly long input that reaches this code will cause the buffer to overflow. In addition to causing program instability, techniques exist which may allow an attacker to use this vulnerability to execute arbitrary code.

## Recommendation

Always control the length of buffer copy and buffer write operations. `strncpy` should be used over `strcpy`, `snprintf` over `sprintf`, and in other cases 'n-variant' functions should be preferred.

## Example

```c
void congratulateUser(const char *userName)
{
	char buffer[80];

	// BAD: this could overflow the buffer if the UserName is long
	sprintf(buffer, "Congratulations, %s!", userName);

	MessageBox(hWnd, buffer, "New Message", MB_OK);
}
```

In this example, the call to `sprintf` may overflow `buffer`. This occurs if the argument `userName` is very long, such that the resulting string is more than the 80 characters allowed.

To fix the problem the call to `sprintf` should be replaced with `snprintf`, specifying a maximum length of 80 characters.

## References

- CERT C Coding Standard: [STR31-C. Guarantee that storage for strings has sufficient space for character data and the null terminator](https://www.securecoding.cert.org/confluence/display/c/STR31-C.+Guarantee+that+storage+for+strings+has+sufficient+space+for+character+data+and+the+null+terminator).
- CERT C++ Coding Standard: [STR50-CPP. Guarantee that storage for strings has sufficient space for character data and the null terminator](https://www.securecoding.cert.org/confluence/display/cplusplus/STR50-CPP.+Guarantee+that+storage+for+strings+has+sufficient+space+for+character+data+and+the+null+terminator).
