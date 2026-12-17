---
id: "codeql-cpp-incorrect-pointer-scaling-char"
title: "Suspicious pointer scaling to char (C and C++)"
aliases:
  - "cpp/incorrect-pointer-scaling-char"
  - "CWE-468"
codeql:
  id: "cpp/incorrect-pointer-scaling-char"
  language: "cpp"
  kind: "problem"
  severity: "warning"
  securitySeverity: 8.8
  precision: "low"
  cwes:
    - "CWE-468"
---

# Suspicious pointer scaling to char

Implicit scaling of pointer arithmetic expressions can cause buffer overflow conditions.

| Field | Value |
| --- | --- |
| Query | `cpp/incorrect-pointer-scaling-char` |
| Language | C and C++ |
| Kind | problem |
| Severity | warning |
| Security severity (CVSS-style) | 8.8 |
| Precision | low |
| Weaknesses | [CWE-468](https://cwe.mitre.org/data/definitions/468.html) |
| Tags | `security` |

## Overview

Casting arbitrary pointers into `char*` and then accessing their contents should be done with care. The results may not be portable.

This query finds pointer arithmetic expressions where a pointer to `char` (or similar) is dereferenced even though the underlying value is of a type larger than `char`.

## Recommendation

1. Whenever possible, use the array subscript operator rather than pointer arithmetic. For example, replace `*(p+k)` with `p[k]`.
2. Cast to the correct type before using pointer arithmetic. For example, if the type of `p` is `char*` but it really points to an array of type `double[]` then use the syntax `(double*)p + k` to get a pointer to the `k`'th element of the array.

## Example

```cpp
char example1(int i) {
  int intArray[5] = { 1, 2, 3, 4, 5 };
  char *charPointer = (char *)intArray;
  // BAD: the pointer arithmetic uses type char*, so the offset
  // is not scaled by sizeof(int).
  return *(charPointer + i);
}

int example2(int i) {
  int intArray[10] = { 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 };
  int *intPointer = intArray;
  // GOOD: the offset is automatically scaled by sizeof(int).
  return *(intPointer + i);
}
```

## References
