---
id: "codeql-cs-web-xss"
title: "Cross-site scripting (C#)"
aliases:
  - "cs/web/xss"
  - "CWE-79"
  - "CWE-116"
codeql:
  id: "cs/web/xss"
  language: "csharp"
  kind: "path-problem"
  severity: "error"
  securitySeverity: 7.8
  precision: "high"
  cwes:
    - "CWE-79"
    - "CWE-116"
---

# Cross-site scripting

Writing user input directly to a web page allows for a cross-site scripting vulnerability.

| Field | Value |
| --- | --- |
| Query | `cs/web/xss` |
| Language | C# |
| Kind | path-problem |
| Severity | error |
| Security severity (CVSS-style) | 7.8 |
| Precision | high |
| Weaknesses | [CWE-79](https://cwe.mitre.org/data/definitions/79.html), [CWE-116](https://cwe.mitre.org/data/definitions/116.html) |
| Tags | `security` |

## Overview

Directly writing user input (for example, an HTTP request parameter) to a webpage, without properly sanitizing the input first, allows for a cross-site scripting vulnerability.

## Recommendation

To guard against cross-site scripting, consider using a library that provides suitable encoding functionality, such as the `System.Net.WebUtility` class, to sanitize the untrusted input before writing it to the page. For other possible solutions, see the references.

## Example

The following example shows the page parameter being written directly to the server error page, leaving the website vulnerable to cross-site scripting.

```csharp
using System;
using System.Web;

public class XSSHandler : IHttpHandler
{
    public void ProcessRequest(HttpContext ctx)
    {
        ctx.Response.Write(
            "The page \"" + ctx.Request.QueryString["page"] + "\" was not found.");
    }
}
```

Sanitizing the user-controlled data using the `WebUtility.HtmlEncode` method prevents the vulnerability:

```csharp
using System;
using System.Web;
using System.Net;

public class XSSHandler : IHttpHandler
{
    public void ProcessRequest(HttpContext ctx)
    {
        string page = WebUtility.HtmlEncode(ctx.Request.QueryString["page"]);
        ctx.Response.Write(
            "The page \"" + page + "\" was not found.");
    }
}
```

## References

- OWASP: [XSS (Cross Site Scripting) Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html).
- Wikipedia: [Cross-site scripting](https://en.wikipedia.org/wiki/Cross-site_scripting).
