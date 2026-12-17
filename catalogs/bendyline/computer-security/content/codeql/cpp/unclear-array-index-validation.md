---
id: "codeql-cpp-unclear-array-index-validation"
title: "Unclear validation of array index (C and C++)"
aliases:
  - "cpp/unclear-array-index-validation"
  - "CWE-129"
codeql:
  id: "cpp/unclear-array-index-validation"
  language: "cpp"
  kind: "path-problem"
  severity: "warning"
  securitySeverity: 8.8
  precision: "low"
  cwes:
    - "CWE-129"
---

# Unclear validation of array index

Accessing an array without first checking that the index is within the bounds of the array can cause undefined behavior and can also be a security risk.

| Field | Value |
| --- | --- |
| Query | `cpp/unclear-array-index-validation` |
| Language | C and C++ |
| Kind | path-problem |
| Severity | warning |
| Security severity (CVSS-style) | 8.8 |
| Precision | low |
| Weaknesses | [CWE-129](https://cwe.mitre.org/data/definitions/129.html) |
| Tags | `security` |

## Overview

C and C++ do not have built-in bounds checking for array indexing expressions such as `x[i]`. If `i` is out of bounds then the program will read/write whatever data happens to be at that address. An attacker who is able to control the value of `i` might be able to read or modify data which they are not authorized to access.

## Recommendation

Always check the bounds of array indexing expressions, especially if the index value is derived from user-controlled data.

## Example

In this example, a string is read from a socket and converted to an `int`. This `int` is then used to index the `data` array. Because the index value is a user-controlled value, it could be out of bounds.

```c
int example(int socket, int data[]) {
  char inputBuffer[CHAR_ARRAY_SIZE];
  int recvResult;
  int i;

  recvResult = recv(socket, inputBuffer, CHAR_ARRAY_SIZE - 1, 0);
  if (recvResult < 0)
  {
    return -1;
  }

  inputBuffer[recvResult] = '\0';
  i = atoi(inputBuffer);

  // BAD: i has not been validated.
  return data[i];
}
```

Below, the problem has been fixed by adding a guard:

```c
int example(int socket, int data[], int ndata) {
  char inputBuffer[CHAR_ARRAY_SIZE];
  int recvResult;
  int i;

  recvResult = recv(socket, inputBuffer, CHAR_ARRAY_SIZE - 1, 0);
  if (recvResult < 0)
  {
    return -1;
  }

  inputBuffer[recvResult] = '\0';
  i = atoi(inputBuffer);

  if (i < 0 || ndata <= i) {
    return -1;
  }

  // GOOD: i has been validated.
  return data[i];
}
```

## References
