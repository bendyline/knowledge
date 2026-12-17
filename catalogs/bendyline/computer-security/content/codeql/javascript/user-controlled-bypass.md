---
id: "codeql-js-user-controlled-bypass"
title: "User-controlled bypass of security check (JavaScript and TypeScript)"
aliases:
  - "js/user-controlled-bypass"
  - "CWE-807"
  - "CWE-290"
codeql:
  id: "js/user-controlled-bypass"
  language: "javascript"
  kind: "path-problem"
  severity: "error"
  securitySeverity: 7.8
  precision: "medium"
  cwes:
    - "CWE-807"
    - "CWE-290"
---

# User-controlled bypass of security check

Conditions that the user controls are not suited for making security-related decisions.

| Field | Value |
| --- | --- |
| Query | `js/user-controlled-bypass` |
| Language | JavaScript and TypeScript |
| Kind | path-problem |
| Severity | error |
| Security severity (CVSS-style) | 7.8 |
| Precision | medium |
| Weaknesses | [CWE-807](https://cwe.mitre.org/data/definitions/807.html), [CWE-290](https://cwe.mitre.org/data/definitions/290.html) |
| Tags | `security` |

## Overview

Using user-controlled data in a permissions check may allow a user to gain unauthorized access to protected functionality or data.

## Recommendation

When checking whether a user is authorized for a particular activity, do not use data that is entirely controlled by that user in the permissions check. If necessary, always validate the input, ideally against a fixed list of expected values.   Similarly, do not decide which permission to check for, based on user data. In particular, avoid using computation to decide which permissions to check for. Use fixed permissions for particular actions, rather than generating the permission to check for.

## Example

In this example, we have a server that shows private information for a user, based on the request parameter `userId`. For privacy reasons, users may only view their own private information, so the server checks that the request parameter `userId` matches a cookie value for the user who is logged in.    This security check is, however, insufficient since an attacker can craft their cookie values to match those of any user. To prevent this, the server can cryptographically sign the security critical cookie values:

## References
