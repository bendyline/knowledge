---
id: "codeql-cs-web-cookie-httponly-not-set"
title: "Cookie 'HttpOnly' attribute is not set to true (C#)"
aliases:
  - "cs/web/cookie-httponly-not-set"
  - "CWE-1004"
codeql:
  id: "cs/web/cookie-httponly-not-set"
  language: "csharp"
  kind: "problem"
  severity: "warning"
  securitySeverity: 5
  precision: "high"
  cwes:
    - "CWE-1004"
---

# Cookie 'HttpOnly' attribute is not set to true

Sensitive cookies without the \`HttpOnly\` property set are accessible by client-side scripts such as JavaScript. This makes them more vulnerable to being stolen by an XSS attack.

| Field | Value |
| --- | --- |
| Query | `cs/web/cookie-httponly-not-set` |
| Language | C# |
| Kind | problem |
| Severity | warning |
| Security severity (CVSS-style) | 5.0 |
| Precision | high |
| Weaknesses | [CWE-1004](https://cwe.mitre.org/data/definitions/1004.html) |
| Tags | `security` |

## Overview

Cookies without the `HttpOnly` flag set are accessible to client-side scripts such as JavaScript running in the same origin. In case of a Cross-Site Scripting (XSS) vulnerability, the cookie can be stolen by a malicious script. If a sensitive cookie does not need to be accessed directly by client-side JS, the `HttpOnly` flag should be set.

## Recommendation

Set the `HttpOnly` flag to `true` for authentication cookies to ensure they are not accessible to client-side scripts.

When using ASP.NET Core, `CookiePolicyOptions` can be used to set a default policy for cookies. When using ASP.NET Web Forms, a default may also be configured in the `Web.config` file, using the `httpOnlyCookies` attribute of the the `<httpCookies>` element.

## Example

In the example below, `Microsoft.AspNetCore.Http.CookieOptions.HttpOnly` is set to `true`.

```csharp
class MyController : Controller
{
    void Login()
    {
        var cookieOptions = new Microsoft.AspNetCore.Http.CookieOptions() { HttpOnly = true };
        Response.Cookies.Append("auth", "secret", cookieOptions);
    }
}
```

In the following example, `CookiePolicyOptions` are set programmatically to configure defaults.

```csharp
public class Startup
{
    // This method gets called by the runtime. Use this method to configure the HTTP request pipeline.
    public void Configure(IApplicationBuilder app, IWebHostEnvironment env)
    {
        app.UseCookiePolicy(new CookiePolicyOptions()
        {
            Secure = Microsoft.AspNetCore.Http.CookieSecurePolicy.Always,
            HttpOnly = Microsoft.AspNetCore.CookiePolicy.HttpOnlyPolicy.Always
        });
    }
}
```

In the example below, `System.Web.HttpCookie.HttpOnly` is set to `true`.

```csharp
class MyController : Controller
{
    void Login()
    {
        var cookie = new System.Web.HttpCookie("cookieName") { HttpOnly = true };
    }
}
```

In the example below, the `httpOnlyCookies` attribute is set to `true` in the `Web.config` file.

```
<?xml version="1.0" encoding="utf-8" ?>
<configuration>
  <system.web>
    <httpCookies httpOnlyCookies="true"/>
  </system.web>
</configuration>
```

## References

- ASP.Net Core docs: [CookieOptions.HttpOnly Property](https://docs.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.http.cookieoptions.httponly).
- MDN: [Set-Cookie](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Set-Cookie) Header.
- Web Forms docs: [HttpCookie.HttpOnly Property](https://msdn.microsoft.com/en-us/library/system.web.httpcookie.httponly%28v=vs.110%29.aspx).
- Web Forms docs: [httpCookies Element](https://msdn.microsoft.com/library/ms228262%28v=vs.100%29.aspx).
- PortSwigger: [Cookie without HttpOnly flag set](https://portswigger.net/kb/issues/00500600_cookie-without-httponly-flag-set)
