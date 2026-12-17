---
id: "codeql-cpp-uncontrolled-arithmetic"
title: "Uncontrolled data in arithmetic expression (C and C++)"
aliases:
  - "cpp/uncontrolled-arithmetic"
  - "CWE-190"
  - "CWE-191"
codeql:
  id: "cpp/uncontrolled-arithmetic"
  language: "cpp"
  kind: "path-problem"
  severity: "warning"
  securitySeverity: 8.6
  precision: "high"
  cwes:
    - "CWE-190"
    - "CWE-191"
---

# Uncontrolled data in arithmetic expression

Arithmetic operations on uncontrolled data that is not validated can cause overflows.

| Field | Value |
| --- | --- |
| Query | `cpp/uncontrolled-arithmetic` |
| Language | C and C++ |
| Kind | path-problem |
| Severity | warning |
| Security severity (CVSS-style) | 8.6 |
| Precision | high |
| Weaknesses | [CWE-190](https://cwe.mitre.org/data/definitions/190.html), [CWE-191](https://cwe.mitre.org/data/definitions/191.html) |
| Tags | `security` |

## Overview

Performing calculations on uncontrolled data can result in integer overflows unless the input is validated.

If the data is not under your control, and can take extremely large values, even arithmetic operations that would usually result in a small change in magnitude may result in overflows.

## Recommendation

Always guard against overflow in arithmetic operations on uncontrolled data by doing one of the following:

- Validate the data.
- Define a guard on the arithmetic expression, so that the operation is performed only if the result can be known to be less than, or equal to, the maximum value for the type, for example `INT_MAX`.
- Use a wider type, so that larger input values do not cause overflow.

## Example

In this example, a random integer is generated. Because the value is not controlled by the programmer, it could be extremely large. Performing arithmetic operations on this value could therefore cause an overflow. To avoid this happening, the example shows how to perform a check before performing an arithmetic operation.

```c
int main(int argc, char** argv) {
	int i = rand();
	// BAD: potential overflow
	int j = i + 1000;

	// ...

	int n = rand();
	int k;
	// GOOD: use a guard to prevent overflow
	if (n < INT_MAX-1000)
		k = n + 1000;
	else
		k = INT_MAX;
}
```

## References
