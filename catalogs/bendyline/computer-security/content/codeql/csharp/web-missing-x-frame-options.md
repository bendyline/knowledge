---
id: "codeql-cs-web-missing-x-frame-options"
title: "Missing clickjacking protection (C#)"
aliases:
  - "cs/web/missing-x-frame-options"
  - "CWE-451"
  - "CWE-829"
codeql:
  id: "cs/web/missing-x-frame-options"
  language: "csharp"
  kind: "problem"
  severity: "error"
  securitySeverity: 7.5
  precision: "high"
  cwes:
    - "CWE-451"
    - "CWE-829"
---

# Missing clickjacking protection

If neither the 'X-Frame-Options' header nor a Content Security Policy 'frame-ancestors' directive is provided, a malicious user may be able to overlay their own UI on top of the site by using an iframe.

| Field | Value |
| --- | --- |
| Query | `cs/web/missing-x-frame-options` |
| Language | C# |
| Kind | problem |
| Severity | error |
| Security severity (CVSS-style) | 7.5 |
| Precision | high |
| Weaknesses | [CWE-451](https://cwe.mitre.org/data/definitions/451.html), [CWE-829](https://cwe.mitre.org/data/definitions/829.html) |
| Tags | `security` |

## Overview

Web sites that do not restrict framing using the `X-Frame-Options` HTTP header or the `frame-ancestors` Content Security Policy directive may be vulnerable to UI redress attacks ("clickjacking"). In these attacks, the vulnerable site is loaded in a frame on an attacker-controlled site which uses opaque or transparent layers to trick the user into unintentionally clicking a button or link on the vulnerable site.

## Recommendation

Set the `X-Frame-Options` HTTP header to `DENY`, to instruct web browsers to block attempts to load the site in a frame. Alternatively, if framing is needed in certain circumstances, specify `SAMEORIGIN` to permit framing by the same origin. The `frame-ancestors` directive in an enforced `Content-Security-Policy` header provides a more flexible alternative. For example, use `frame-ancestors 'none'` to prevent all framing, or use its source list to specify which origins may embed the application.

For ASP.NET Framework applications, the header may be specified either in the `Web.config` file, using the `<customHeaders>` tag, or within the source code of the application using the `HttpResponse.AddHeader` method. In general, prefer specifying the header in the `Web.config` file to ensure it is added to all requests. If adding it to the source code, ensure that it is added unconditionally to all requests. For example, add the header in the `Application_BeginRequest` method in the `global.asax` file.

For ASP.NET Core applications, set the header on `HttpResponse.Headers`. This can be done using the header dictionary's indexer or its `Append`, `Add`, or `TryAdd` methods.

## Example

The following example shows how to specify the `X-Frame-Options` header within the `Web.config` file for ASP.NET:

```
<?xml version="1.0" encoding="utf-8" ?>
<configuration>
  <system.web>
  </system.web>
  <system.webServer>
    <httpProtocol>
      <customHeaders>
        <add name="X-Frame-Options" value="SAMEORIGIN" />
      </customHeaders>
    </httpProtocol>
  </system.webServer>
</configuration>
```

This next example shows how to specify the `X-Frame-Options` header within the `global.asax` file for an ASP.NET application:

```csharp
protected void Application_BeginRequest(object sender, EventArgs e)
{
    HttpContext.Current.Response.AddHeader("X-Frame-Options", "DENY");
}
```

The following ASP.NET Core example uses an enforced Content Security Policy to disallow framing:

```csharp
void Configure(IApplicationBuilder app)
{
    app.Use(async (context, next) =>
    {
        context.Response.Headers["Content-Security-Policy"] = "frame-ancestors 'none'";
        await next();
    });
}
```

## References

- OWASP: [Clickjacking Defense Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Clickjacking_Defense_Cheat_Sheet.html).
- Mozilla: [X-Frame-Options](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Frame-Options)
- Mozilla: [Content-Security-Policy: frame-ancestors](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy/frame-ancestors)
