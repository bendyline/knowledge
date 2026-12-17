---
id: "codeql-cs-sensitive-data-transmission"
title: "Information exposure through transmitted data (C#)"
aliases:
  - "cs/sensitive-data-transmission"
  - "CWE-201"
codeql:
  id: "cs/sensitive-data-transmission"
  language: "csharp"
  kind: "path-problem"
  severity: "error"
  securitySeverity: 4.3
  precision: "high"
  cwes:
    - "CWE-201"
---

# Information exposure through transmitted data

Transmitting sensitive information to the user is a potential security risk.

| Field | Value |
| --- | --- |
| Query | `cs/sensitive-data-transmission` |
| Language | C# |
| Kind | path-problem |
| Severity | error |
| Security severity (CVSS-style) | 4.3 |
| Precision | high |
| Weaknesses | [CWE-201](https://cwe.mitre.org/data/definitions/201.html) |
| Tags | `security` |

## Overview

Transmitting sensitive data to the user is a potential security risk. Always ensure that transmitted data is intended for the user. For example, passwords and the contents of database exceptions are generally not appropriate to send to the user, as they reveal information that could be abused or exploited.

## Recommendation

Avoid transmitting passwords or exceptions to the user. Instead, create a more user-friendly message that does not contain potentially sensitive information. Technical errors should be written to a log file.

## Example

The following example shows the user password being sent back to the user.

```csharp
public class Handler : IHttpHandler
{

    public void ProcessRequest(HttpContext ctx)
    {
        try
        {
       ...
    }
        catch (AuthenticationFailure ex)
        {
            ctx.Response.Write("Invalid password: " + password);
        }
    }
}
```

The following example shows a database exception being sent to the user. Exceptions can often contain unnecessary technical or sensitive information that should not be seen by the user.

```csharp
public class Handler : IHttpHandler
{

    public void ProcessRequest(HttpContext ctx)
    {
        try
        {
       ...
    }
        catch (DbException ex)
        {
            ctx.Response.Write("Database error: " + ex.Message);
        }
    }
}
```

## References

- OWASP: [Sensitive Data Exposure](https://www.owasp.org/index.php/Top_10_2013-A6-Sensitive_Data_Exposure).
