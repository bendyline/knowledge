---
id: "codeql-cs-web-requiressl-not-set"
title: "'requireSSL' attribute is not set to true (C#)"
aliases:
  - "cs/web/requiressl-not-set"
  - "CWE-319"
  - "CWE-614"
codeql:
  id: "cs/web/requiressl-not-set"
  language: "csharp"
  kind: "problem"
  severity: "error"
  securitySeverity: 7.5
  precision: "high"
  cwes:
    - "CWE-319"
    - "CWE-614"
---

# 'requireSSL' attribute is not set to true

Omitting the 'requireSSL' attribute allows data to be transmitted insecurely using HTTP. Always set 'requireSSL' to 'true' to ensure that HTTPS is used at all times.

| Field | Value |
| --- | --- |
| Query | `cs/web/requiressl-not-set` |
| Language | C# |
| Kind | problem |
| Severity | error |
| Security severity (CVSS-style) | 7.5 |
| Precision | high |
| Weaknesses | [CWE-319](https://cwe.mitre.org/data/definitions/319.html), [CWE-614](https://cwe.mitre.org/data/definitions/614.html) |
| Tags | `security` |

## Overview

Sensitive data that is transmitted using HTTP is vulnerable to being read by a third party. By default, web forms and cookies are sent via HTTP, not HTTPS. This setting can be changed by setting the `requireSSL` attribute to `"true"` in `Web.config`.

## Recommendation

When using web forms, ensure that `Web.config` contains a `<forms>` element with the attribute `requireSSL="true"`.

When using cookies, ensure that SSL is used, either via the `<forms>` attribute above, or the `<httpCookies>` element, with the attribute `requireSSL="true"`. It is also possible to require cookies to use SSL programmatically, by setting the property `System.Web.HttpCookie.Secure` to `true`.

## Example

The following example shows where to specify `requireSSL="true"` in a `Web.config` file.

```
<?xml version="1.0" encoding="utf-8" ?>
<configuration>
  <system.web>
    <authentication>
      <forms
        requireSSL="true"
        ... />
    </authentication>
    <httpCookies
        requireSSL="true"
        ... />
  </system.web>
</configuration>
```

## References

- MSDN: [HttpCookie.Secure Property](https://msdn.microsoft.com/en-us/library/system.web.httpcookie.secure%28v=vs.110%29.aspx), [FormsAuthentication.RequireSSL Property](https://msdn.microsoft.com/en-us/library/system.web.security.formsauthentication.requiressl%28v=vs.110%29.aspx), [forms Element for authentication](https://msdn.microsoft.com/en-us/library/1d3t3c61%28v=vs.100%29.aspx), [httpCookies Element](https://msdn.microsoft.com/library/ms228262%28v=vs.100%29.aspx).
