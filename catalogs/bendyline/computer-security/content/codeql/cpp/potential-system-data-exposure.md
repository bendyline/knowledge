---
id: "codeql-cpp-potential-system-data-exposure"
title: "Potential exposure of sensitive system data to an unauthorized control sphere (C and C++)"
aliases:
  - "cpp/potential-system-data-exposure"
  - "CWE-497"
codeql:
  id: "cpp/potential-system-data-exposure"
  language: "cpp"
  kind: "path-problem"
  severity: "warning"
  securitySeverity: 6.5
  precision: "medium"
  cwes:
    - "CWE-497"
---

# Potential exposure of sensitive system data to an unauthorized control sphere

Exposing sensitive system data helps a malicious user learn about the system and form an attack plan.

| Field | Value |
| --- | --- |
| Query | `cpp/potential-system-data-exposure` |
| Language | C and C++ |
| Kind | path-problem |
| Severity | warning |
| Security severity (CVSS-style) | 6.5 |
| Precision | medium |
| Weaknesses | [CWE-497](https://cwe.mitre.org/data/definitions/497.html) |
| Tags | `security` |

## Overview

Exposing system data or debugging information may help a malicious user learn about the system and form an attack plan. An attacker can use error messages that reveal technologies, operating systems, and product versions to tune their attack against known vulnerabilities in the software.

This query finds locations where system configuration information that is particularly sensitive might be revealed to a user.

## Recommendation

Do not expose system configuration information to users. Be wary of the difference between information that could be helpful to users, and unnecessary details that could be useful to a malicious user.

## Example

In this example the value of the `PATH` environment variable is revealed in full to the user when a particular error occurs. This might reveal information such as the software installed on your system to a malicious user who does not have legitimate access to that information.

```cpp
char* key = getenv("APP_KEY");

//...

fprintf(stderr, "Key not recognized: %s\n", key);
```

The message should be rephrased without this information, for example:

```cpp
char* key = getenv("APP_KEY");

//...

fprintf(stderr, "Application key not recognized. Please ensure the key is correct or contact a system administrator.\n", key);
```

## References
