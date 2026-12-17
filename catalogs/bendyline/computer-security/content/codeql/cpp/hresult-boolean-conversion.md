---
id: "codeql-cpp-hresult-boolean-conversion"
title: "Cast between HRESULT and a Boolean type (C and C++)"
aliases:
  - "cpp/hresult-boolean-conversion"
  - "CWE-253"
codeql:
  id: "cpp/hresult-boolean-conversion"
  language: "cpp"
  kind: "problem"
  severity: "error"
  securitySeverity: 7.5
  precision: "high"
  cwes:
    - "CWE-253"
---

# Cast between HRESULT and a Boolean type

Casting an HRESULT to/from a Boolean type and then using it in a test expression will yield an incorrect result because success (S_OK) in HRESULT is indicated by a value of 0.

| Field | Value |
| --- | --- |
| Query | `cpp/hresult-boolean-conversion` |
| Language | C and C++ |
| Kind | problem |
| Severity | error |
| Security severity (CVSS-style) | 7.5 |
| Precision | high |
| Weaknesses | [CWE-253](https://cwe.mitre.org/data/definitions/253.html) |
| Tags | `security` |

## Overview

This query indicates that an `HRESULT` is being cast to a Boolean type or vice versa.

The typical success value (`S_OK`) of an `HRESULT` equals 0. However, 0 indicates failure for a Boolean type.

Casting an `HRESULT` to a Boolean type and then using it in a test expression will yield an incorrect result.

## Recommendation

To check if a call that returns an `HRESULT` succeeded use the `FAILED` macro.

## Example

In the following example, `HRESULT` is used in a test expression incorrectly as it may yield an incorrect result.

```cpp
LPMALLOC pMalloc;
HRESULT hr = CoGetMalloc(1, &pMalloc);

if (!hr)
{
    // code ...
}
```

To fix this issue, use the `FAILED` macro in the test expression.

## References
