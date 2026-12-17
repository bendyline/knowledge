---
id: "codeql-cpp-incorrect-string-type-conversion"
title: "Cast from char* to wchar_t* (C and C++)"
aliases:
  - "cpp/incorrect-string-type-conversion"
  - "CWE-704"
codeql:
  id: "cpp/incorrect-string-type-conversion"
  language: "cpp"
  kind: "problem"
  severity: "error"
  securitySeverity: 8.8
  precision: "high"
  cwes:
    - "CWE-704"
---

# Cast from char\* to wchar_t\*

Casting a byte string to a wide-character string is likely to yield a string that is incorrectly terminated or aligned. This can lead to undefined behavior, including buffer overruns.

| Field | Value |
| --- | --- |
| Query | `cpp/incorrect-string-type-conversion` |
| Language | C and C++ |
| Kind | problem |
| Severity | error |
| Security severity (CVSS-style) | 8.8 |
| Precision | high |
| Weaknesses | [CWE-704](https://cwe.mitre.org/data/definitions/704.html) |
| Tags | `security` |

## Overview

This rule indicates a potentially incorrect cast from an byte string (`char *`) to a wide-character string (`wchar_t *`).

This cast might yield strings that are not correctly terminated; including potential buffer overruns when using such strings with some dangerous APIs.

## Recommendation

Do not explicitly cast byte strings to wide-character strings.

For string literals, prepend the literal string with the letter "L" to indicate that the string is a wide-character string (`wchar_t *`).

For converting a byte literal to a wide-character string literal, you would need to use the appropriate conversion function for the platform you are using. Please see the references section for options according to your platform.

## Example

In the following example, an byte string literal (`"a"`) is cast to a wide-character string.

```cpp
wchar_t* pSrc;

pSrc = (wchar_t*)"a"; // casting a byte-string literal "a" to a wide-character string
```

To fix this issue, prepend the literal with the letter "L" (`L"a"`) to define it as a wide-character string.

## References

- General resources: [std:\:mbstowcs](https://en.cppreference.com/w/cpp/string/multibyte/mbstowcs)
- Microsoft specific resources: [Security Considerations: International Features](https://docs.microsoft.com/en-us/windows/desktop/Intl/security-considerations--international-features)
