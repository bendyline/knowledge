---
id: "codeql-cpp-very-likely-overrunning-write"
title: "Likely overrunning write (C and C++)"
aliases:
  - "cpp/very-likely-overrunning-write"
  - "CWE-120"
  - "CWE-787"
  - "CWE-805"
codeql:
  id: "cpp/very-likely-overrunning-write"
  language: "cpp"
  kind: "problem"
  severity: "error"
  securitySeverity: 9.3
  precision: "high"
  cwes:
    - "CWE-120"
    - "CWE-787"
    - "CWE-805"
---

# Likely overrunning write

Buffer write operations that do not control the length of data written may overflow

| Field | Value |
| --- | --- |
| Query | `cpp/very-likely-overrunning-write` |
| Language | C and C++ |
| Kind | problem |
| Severity | error |
| Security severity (CVSS-style) | 9.3 |
| Precision | high |
| Weaknesses | [CWE-120](https://cwe.mitre.org/data/definitions/120.html), [CWE-787](https://cwe.mitre.org/data/definitions/787.html), [CWE-805](https://cwe.mitre.org/data/definitions/805.html) |
| Tags | `reliability`, `security` |

## Overview

The program performs a buffer copy or write operation with no upper limit on the size of the copy. By analyzing the bounds of the expressions involved, it appears that certain inputs will cause a buffer overflow to occur in this case. In addition to causing program instability, techniques exist which may allow an attacker to use this vulnerability to execute arbitrary code.

## Recommendation

Always control the length of buffer copy and buffer write operations. `strncpy` should be used over `strcpy`, `snprintf` over `sprintf`, and in other cases 'n-variant' functions should be preferred.

## Example

```c
int sayHello(uint32_t userId)
{
	char buffer[17];

	if (userId > 9999) return USER_ID_OUT_OF_BOUNDS;

	// BAD: this message overflows the buffer if userId >= 1000,
	// as no space for the null terminator was accounted for
	sprintf(buffer, "Hello, user %d!", userId);

	MessageBox(hWnd, buffer, "New Message", MB_OK);
	
	return SUCCESS;
}
```

In this example, the call to `sprintf` writes a message of 14 characters (including the terminating null) plus the length of the string conversion of \`userId\` into a buffer with space for just 17 characters. While \`userId\` is checked to occupy no more than 4 characters when converted, there is no space in the buffer for the terminating null character if \`userId \>= 1000\`. In this case, the null character overflows the buffer resulting in undefined behavior.

To fix this issue these changes should be made:

- Control the size of the buffer by declaring it with a compile time constant.
- Preferably, replace the call to `sprintf` with `snprintf`, using the defined constant size of the buffer or \`sizeof(buffer)\` as maximum length to write. This will prevent the buffer overflow.
- Increasing the buffer size to account for the full range of \`userId\` and the terminating null character.

## References

- CERT C Coding Standard: [STR31-C. Guarantee that storage for strings has sufficient space for character data and the null terminator](https://www.securecoding.cert.org/confluence/display/c/STR31-C.+Guarantee+that+storage+for+strings+has+sufficient+space+for+character+data+and+the+null+terminator).
- CERT C++ Coding Standard: [STR50-CPP. Guarantee that storage for strings has sufficient space for character data and the null terminator](https://www.securecoding.cert.org/confluence/display/cplusplus/STR50-CPP.+Guarantee+that+storage+for+strings+has+sufficient+space+for+character+data+and+the+null+terminator).
