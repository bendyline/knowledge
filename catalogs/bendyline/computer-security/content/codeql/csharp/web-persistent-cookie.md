---
id: "codeql-cs-web-persistent-cookie"
title: "Cookie security: persistent cookie (C#)"
aliases:
  - "cs/web/persistent-cookie"
  - "CWE-539"
codeql:
  id: "cs/web/persistent-cookie"
  language: "csharp"
  kind: "problem"
  severity: "warning"
  securitySeverity: 8.2
  precision: "high"
  cwes:
    - "CWE-539"
---

# Cookie security: persistent cookie

Persistent cookies are vulnerable to attacks.

| Field | Value |
| --- | --- |
| Query | `cs/web/persistent-cookie` |
| Language | C# |
| Kind | problem |
| Severity | warning |
| Security severity (CVSS-style) | 8.2 |
| Precision | high |
| Weaknesses | [CWE-539](https://cwe.mitre.org/data/definitions/539.html) |
| Tags | `security` |

## Overview

This rule finds cookies that are made to expire in more than 5 minutes from now. Cookies are usually non-persistent, in which case they reside in the browser's memory only. However, by setting an expiration date in the future, cookies can be made persistent and are then written to disk to survive the browser restarts. If a persistent cookie is set to expire in a fairly distant future, it is easier for an attacker to steal its data.

## Recommendation

Do not put sensitive information in persistent cookies.

## References
