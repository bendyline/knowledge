---
id: "codeql-cs-web-broad-cookie-domain"
title: "Cookie security: overly broad domain (C#)"
aliases:
  - "cs/web/broad-cookie-domain"
  - "CWE-287"
codeql:
  id: "cs/web/broad-cookie-domain"
  language: "csharp"
  kind: "problem"
  severity: "warning"
  securitySeverity: 9.3
  precision: "high"
  cwes:
    - "CWE-287"
---

# Cookie security: overly broad domain

Finds cookies with an overly broad domain.

| Field | Value |
| --- | --- |
| Query | `cs/web/broad-cookie-domain` |
| Language | C# |
| Kind | problem |
| Severity | warning |
| Security severity (CVSS-style) | 9.3 |
| Precision | high |
| Weaknesses | [CWE-287](https://cwe.mitre.org/data/definitions/287.html) |
| Tags | `security` |

## Overview

This rule finds cookies with an overly broad domain. Cookies with an overly broad domain, such as ".mybank.com", can be accessed by all web applications deployed on this domain and its sub-domains. A cookie with sensitive data, but with too broad a domain, could hence be read and tampered with by a less secure and untrusted application.

## Recommendation

Precisely define the domain of the web application for which this cookie is valid.

## Example

In this example `cookie1` is accessible from online-bank.com. `cookie2` is accessible from ebanking.online-bank.com and any subdomains of ebanking.online-bank.com.

```csharp
class CookieWithOverlyBroadDomain
{
    static public void AddCookie()
    {
        HttpCookie cookie1 = new HttpCookie("sessionID");
        cookie1.Domain = "online-bank.com";

        HttpCookie cookie2 = new HttpCookie("sessionID");
        cookie2.Domain = ".ebanking.online-bank.com";
    }
}
```

In the following example `cookie` is only accessible from ebanking.online-bank.com which is much more secure.

```csharp
class CookieWithOverlyBroadDomainFix
{
    static public void AddCookie()
    {
        HttpCookie cookie = new HttpCookie("sessionID");
        cookie.Domain = "ebanking.online-bank.com";
    }
}
```

## References

- MSDN: [HttpCookie.Domain Property](https://msdn.microsoft.com/en-us/library/system.web.httpcookie.domain.aspx).
