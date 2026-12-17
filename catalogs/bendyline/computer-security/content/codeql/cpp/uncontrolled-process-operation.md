---
id: "codeql-cpp-uncontrolled-process-operation"
title: "Uncontrolled process operation (C and C++)"
aliases:
  - "cpp/uncontrolled-process-operation"
  - "CWE-73"
  - "CWE-78"
  - "CWE-114"
codeql:
  id: "cpp/uncontrolled-process-operation"
  language: "cpp"
  kind: "path-problem"
  severity: "warning"
  securitySeverity: 8.2
  precision: "medium"
  cwes:
    - "CWE-73"
    - "CWE-78"
    - "CWE-114"
---

# Uncontrolled process operation

Using externally controlled strings in a process operation can allow an attacker to execute malicious commands.

| Field | Value |
| --- | --- |
| Query | `cpp/uncontrolled-process-operation` |
| Language | C and C++ |
| Kind | path-problem |
| Severity | warning |
| Security severity (CVSS-style) | 8.2 |
| Precision | medium |
| Weaknesses | [CWE-73](https://cwe.mitre.org/data/definitions/73.html), [CWE-78](https://cwe.mitre.org/data/definitions/78.html), [CWE-114](https://cwe.mitre.org/data/definitions/114.html) |
| Tags | `security` |

## Overview

The code passes user input directly to `system`, `dlopen`, `LoadLibrary` or some other process or library routine. As a result, the user can cause execution of arbitrary code.

## Recommendation

If possible, use hard-coded string literals for the command to run or library to load. Instead of passing the user input directly to the process or library function, examine the user input and then choose among hard-coded string literals.

If the applicable libraries or commands cannot be determined at compile time, then add code to verify that the user-input string is safe before using it.

## Example

```c
int main(int argc, char** argv) {
  char *lib = argv[2];
  
  // BAD: the user can cause arbitrary code to be loaded
  void* handle = dlopen(lib, RTLD_LAZY);
  
  // GOOD: only hard-coded libraries can be loaded
  void* handle2;

  if (!strcmp(lib, "inmem")) {
    handle2 = dlopen("/usr/share/dbwrap/inmem", RTLD_LAZY);
  } else if (!strcmp(lib, "mysql")) {
    handle2 = dlopen("/usr/share/dbwrap/mysql", RTLD_LAZY);
  } else {
    die("Invalid library specified\n");
  }
}
```

## References
