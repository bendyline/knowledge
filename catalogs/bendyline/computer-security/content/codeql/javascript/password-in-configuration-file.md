---
id: "codeql-js-password-in-configuration-file"
title: "Password in configuration file (JavaScript and TypeScript)"
aliases:
  - "js/password-in-configuration-file"
  - "CWE-256"
  - "CWE-260"
  - "CWE-313"
  - "CWE-522"
codeql:
  id: "js/password-in-configuration-file"
  language: "javascript"
  kind: "problem"
  severity: "warning"
  securitySeverity: 7.5
  precision: "low"
  cwes:
    - "CWE-256"
    - "CWE-260"
    - "CWE-313"
    - "CWE-522"
---

# Password in configuration file

Storing unencrypted passwords in configuration files is unsafe.

| Field | Value |
| --- | --- |
| Query | `js/password-in-configuration-file` |
| Language | JavaScript and TypeScript |
| Kind | problem |
| Severity | warning |
| Security severity (CVSS-style) | 7.5 |
| Precision | low |
| Weaknesses | [CWE-256](https://cwe.mitre.org/data/definitions/256.html), [CWE-260](https://cwe.mitre.org/data/definitions/260.html), [CWE-313](https://cwe.mitre.org/data/definitions/313.html), [CWE-522](https://cwe.mitre.org/data/definitions/522.html) |
| Tags | `security` |

## Overview

Storing a plaintext password in a configuration file allows anyone who can read the file to access the password-protected resources. Therefore it is a common attack vector.

## Recommendation

Passwords stored in configuration files should always be encrypted.

## References
