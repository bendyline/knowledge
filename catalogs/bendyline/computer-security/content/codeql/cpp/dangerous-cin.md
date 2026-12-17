---
id: "codeql-cpp-dangerous-cin"
title: "Dangerous use of 'cin' (C and C++)"
aliases:
  - "cpp/dangerous-cin"
  - "CWE-676"
codeql:
  id: "cpp/dangerous-cin"
  language: "cpp"
  kind: "problem"
  severity: "error"
  securitySeverity: 10
  precision: "high"
  cwes:
    - "CWE-676"
---

# Dangerous use of 'cin'

Using \`cin\` without specifying the length of the input may be dangerous.

| Field | Value |
| --- | --- |
| Query | `cpp/dangerous-cin` |
| Language | C and C++ |
| Kind | problem |
| Severity | error |
| Security severity (CVSS-style) | 10.0 |
| Precision | high |
| Weaknesses | [CWE-676](https://cwe.mitre.org/data/definitions/676.html) |
| Tags | `reliability`, `security` |

## Overview

This rule finds calls to `std::istream::operator>>` on `std::cin` without a preceding call to `cin.width`. Consuming input from `cin` without specifying the length of the input is dangerous due to the possibility of buffer overflows.

## Recommendation

Always specify the length of any input expected from `cin` by calling `cin.width` before consuming the input.

## Example

The following example shows both a dangerous and a safe way to consume input from `cin`.

```cpp
#define BUFFER_SIZE 20

void bad()
{
	char buffer[BUFFER_SIZE];
	// BAD: Use of 'cin' without specifying the length of the input.
	cin >> buffer;
	buffer[BUFFER_SIZE-1] = '\0';
}

void good()
{
	char buffer[BUFFER_SIZE];
	// GOOD: Specifying the length of the input before using 'cin'.
	cin.width(BUFFER_SIZE);
	cin >> buffer;
	buffer[BUFFER_SIZE-1] = '\0';
}
```

## References
