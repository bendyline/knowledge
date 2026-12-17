---
id: "codeql-cs-web-disabled-header-checking"
title: "Header checking disabled (C#)"
aliases:
  - "cs/web/disabled-header-checking"
  - "CWE-113"
codeql:
  id: "cs/web/disabled-header-checking"
  language: "csharp"
  kind: "problem"
  severity: "warning"
  securitySeverity: 6.1
  precision: "high"
  cwes:
    - "CWE-113"
---

# Header checking disabled

Finds places where header checking is disabled.

| Field | Value |
| --- | --- |
| Query | `cs/web/disabled-header-checking` |
| Language | C# |
| Kind | problem |
| Severity | warning |
| Security severity (CVSS-style) | 6.1 |
| Precision | high |
| Weaknesses | [CWE-113](https://cwe.mitre.org/data/definitions/113.html) |
| Tags | `security` |

## Overview

This rule finds places in the code where header checking is disabled. When header checking is enabled, which is the default, the `\r` or `\n` characters found in a response header are encoded to `%0d` and `%0a`. This defeats header-injection attacks by making the injected material part of the same header line. If you disable header checking, you open potential attack vectors against your client code.

## Recommendation

Do not disable header checking.

## References

- MSDN. [HttpRuntimeSection.EnableHeaderChecking Property](https://msdn.microsoft.com/en-us/library/system.web.configuration.httpruntimesection.enableheaderchecking.aspx).
