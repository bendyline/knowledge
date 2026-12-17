---
id: "codeql-js-empty-password-in-configuration-file"
title: "Empty password in configuration file (JavaScript and TypeScript)"
aliases:
  - "js/empty-password-in-configuration-file"
  - "CWE-258"
  - "CWE-862"
codeql:
  id: "js/empty-password-in-configuration-file"
  language: "javascript"
  kind: "problem"
  severity: "warning"
  securitySeverity: 7.5
  precision: "medium"
  cwes:
    - "CWE-258"
    - "CWE-862"
---

# Empty password in configuration file

Failing to set a password reduces the security of your code.

| Field | Value |
| --- | --- |
| Query | `js/empty-password-in-configuration-file` |
| Language | JavaScript and TypeScript |
| Kind | problem |
| Severity | warning |
| Security severity (CVSS-style) | 7.5 |
| Precision | medium |
| Weaknesses | [CWE-258](https://cwe.mitre.org/data/definitions/258.html), [CWE-862](https://cwe.mitre.org/data/definitions/862.html) |
| Tags | `security` |

## Overview

The use of an empty string as a password in a configuration file is not secure.

## Recommendation

Choose a strong password and encrypt it if it has to be stored in a configuration file.

## References
