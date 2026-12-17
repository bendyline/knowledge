---
id: "codeql-cs-web-request-validation-disabled"
title: "Page request validation is disabled (C#)"
aliases:
  - "cs/web/request-validation-disabled"
  - "CWE-16"
codeql:
  id: "cs/web/request-validation-disabled"
  language: "csharp"
  kind: "problem"
  severity: "warning"
  securitySeverity: 7.5
  precision: "high"
  cwes:
    - "CWE-16"
---

# Page request validation is disabled

ASP.NET pages should not disable the built-in request validation.

| Field | Value |
| --- | --- |
| Query | `cs/web/request-validation-disabled` |
| Language | C# |
| Kind | problem |
| Severity | warning |
| Security severity (CVSS-style) | 7.5 |
| Precision | high |
| Weaknesses | [CWE-16](https://cwe.mitre.org/data/definitions/16.html) |
| Tags | `security`, `frameworks/asp.net` |

## Overview

Request validation is a feature in ASP.NET that protects web applications against potentially malicious content in requests, specifically against cross-site scripting attacks (XSS).

## Recommendation

Enable the directive `validateRequest` in your `web.config` file: `<pages validateRequest="true" />`

## Example

The following example shows the `validateRequest` flag set to `false` in a `Web.config` file for ASP.NET. This will disable validation, and leave the web application vulnerable against common XSS attacks:

```
<configuration>
  <system.web>
    <pages validateRequest="false" />
  </system.web>
</configuration>
```

If `validateRequest` is set to `true`, validation is enabled:

```
<configuration>
  <system.web>
    <pages validateRequest="true" />
  </system.web>
</configuration>
```

## References

- MSDN: [Request Validation in ASP.NET](https://docs.microsoft.com/en-us/previous-versions/aspnet/hh882339%28v=vs.110%29?redirectedfrom=MSDN).
