---
id: "codeql-cpp-arithmetic-with-extreme-values"
title: "Use of extreme values in arithmetic expression (C and C++)"
aliases:
  - "cpp/arithmetic-with-extreme-values"
  - "CWE-190"
  - "CWE-191"
codeql:
  id: "cpp/arithmetic-with-extreme-values"
  language: "cpp"
  kind: "problem"
  severity: "warning"
  securitySeverity: 8.6
  precision: "low"
  cwes:
    - "CWE-190"
    - "CWE-191"
---

# Use of extreme values in arithmetic expression

If a variable is assigned the maximum or minimum value for that variable's type and is then used in an arithmetic expression, this may result in an overflow.

| Field | Value |
| --- | --- |
| Query | `cpp/arithmetic-with-extreme-values` |
| Language | C and C++ |
| Kind | problem |
| Severity | warning |
| Security severity (CVSS-style) | 8.6 |
| Precision | low |
| Weaknesses | [CWE-190](https://cwe.mitre.org/data/definitions/190.html), [CWE-191](https://cwe.mitre.org/data/definitions/191.html) |
| Tags | `security`, `reliability` |

## Overview

Assigning the maximum or minimum value for a type to a variable of that type and then using the variable in calculations may cause overflows.

## Recommendation

Before using the variable, ensure that it is reassigned a value that does not cause an overflow, or use a wider type to do the arithmetic.

## Example

In this example, assigning `INT_MAX` to a variable and adding one causes an overflow. However, casting to a `long` beforehand ensures that the arithmetic is done in the wider type, and so does not overflow.

```c
int main(int argc, char** argv) {
	int i = INT_MAX;
	// BAD: overflow
	int j = i + 1;

	// ...

	int l = INT_MAX;
	// GOOD: no overflow
	long k = (long)l + 1;
}
```

## References
