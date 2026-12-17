---
id: "codeql-cs-web-broad-cookie-path"
title: "Cookie security: overly broad path (C#)"
aliases:
  - "cs/web/broad-cookie-path"
  - "CWE-287"
codeql:
  id: "cs/web/broad-cookie-path"
  language: "csharp"
  kind: "problem"
  severity: "warning"
  securitySeverity: 9.3
  precision: "high"
  cwes:
    - "CWE-287"
---

# Cookie security: overly broad path

Finds cookies with an overly broad path.

| Field | Value |
| --- | --- |
| Query | `cs/web/broad-cookie-path` |
| Language | C# |
| Kind | problem |
| Severity | warning |
| Security severity (CVSS-style) | 9.3 |
| Precision | high |
| Weaknesses | [CWE-287](https://cwe.mitre.org/data/definitions/287.html) |
| Tags | `security` |

## Overview

This rule finds cookies with an overly broad path. Cookies with an overly broad path, such as the root context path ("/"), can be accessed by all web applications on the same domain name. A cookie with sensitive data, but with too broad a path, could hence be read and tampered by a less secure and untrusted application.

## Recommendation

Precisely define the path of the web application for which this cookie is valid.

## Example

In this example the cookie will be accessible to all applications regardless of their path. Most likely some of these applications are less secure than others and do not even need to access the same cookies.

```csharp
class CookieWithOverlyBroadPath
{
    static public void AddCookie()
    {
        HttpCookie cookie = new HttpCookie("sessionID");
        cookie.Path = "/";
    }
}
```

In the following example the cookie is only accessible to the web application at the "/ebanking" path.

```csharp
class CookieWithOverlyBroadPathFix
{
    static public void AddCookie()
    {
        HttpCookie cookie = new HttpCookie("sessionID");
        cookie.Path = "/ebanking";
    }
}
```

## References

- MSDN: [HttpCookie.Path Property](https://msdn.microsoft.com/en-us/library/system.web.httpcookie.path.aspx).
