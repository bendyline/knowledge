---
id: "codeql-cpp-unsafe-create-process-call"
title: "NULL application name with an unquoted path in call to CreateProcess (C and C++)"
aliases:
  - "cpp/unsafe-create-process-call"
  - "CWE-428"
codeql:
  id: "cpp/unsafe-create-process-call"
  language: "cpp"
  kind: "problem"
  severity: "error"
  securitySeverity: 7.8
  precision: "medium"
  cwes:
    - "CWE-428"
---

# NULL application name with an unquoted path in call to CreateProcess

Calling a function of the CreateProcess\* family of functions, where the path contains spaces, introduces a security vulnerability.

| Field | Value |
| --- | --- |
| Query | `cpp/unsafe-create-process-call` |
| Language | C and C++ |
| Kind | problem |
| Severity | error |
| Security severity (CVSS-style) | 7.8 |
| Precision | medium |
| Weaknesses | [CWE-428](https://cwe.mitre.org/data/definitions/428.html) |
| Tags | `security` |

## Overview

This query indicates that there is a call to a function of the `CreateProcess*` family of functions, which introduces a security vulnerability.

## Recommendation

Do not use `NULL` for the `lpApplicationName` argument to the `CreateProcess*` function.

If you pass `NULL` for `lpApplicationName`, use quotation marks around the executable path in `lpCommandLine`.

## Example

In the following example, `CreateProcessW` is called with a `NULL` value for `lpApplicationName`, and the value for `lpCommandLine` that represent the application path is not quoted and has spaces in it.

If an attacker has access to the file system, they can elevate privileges by creating a file such as `C:\Program.exe` that will be executed instead of the intended application.

```cpp
STARTUPINFOW si;
PROCESS_INFORMATION pi;

// ... 

CreateProcessW(                           // BUG
    NULL,                                 // lpApplicationName
    (LPWSTR)L"C:\\Program Files\\MyApp",  // lpCommandLine
    NULL, NULL, FALSE, 0, NULL, NULL, &si, &pi);

// ...
```

To fix this issue, specify a valid string for `lpApplicationName`, or quote the path for `lpCommandLine`. For example:

`(LPWSTR)L"\"C:\\Program Files\\MyApp\"", // lpCommandLine`

## References

- [CreateProcessA function (Microsoft documentation).](https://docs.microsoft.com/en-us/windows/desktop/api/processthreadsapi/nf-processthreadsapi-createprocessa)
- [CreateProcessW function (Microsoft documentation).](https://docs.microsoft.com/en-us/windows/desktop/api/processthreadsapi/nf-processthreadsapi-createprocessw)
- [CreateProcessAsUserA function (Microsoft documentation).](https://docs.microsoft.com/en-us/windows/desktop/api/processthreadsapi/nf-processthreadsapi-createprocessasusera)
- [CreateProcessAsUserW function (Microsoft documentation).](https://docs.microsoft.com/en-us/windows/desktop/api/processthreadsapi/nf-processthreadsapi-createprocessasuserw)
- [CreateProcessWithLogonW function (Microsoft documentation).](https://docs.microsoft.com/en-us/windows/desktop/api/winbase/nf-winbase-createprocesswithlogonw)
- [CreateProcessWithTokenW function (Microsoft documentation).](https://docs.microsoft.com/en-us/windows/desktop/api/winbase/nf-winbase-createprocesswithtokenw)
