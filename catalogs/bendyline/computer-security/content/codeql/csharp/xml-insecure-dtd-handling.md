---
id: "codeql-cs-xml-insecure-dtd-handling"
title: "Untrusted XML is read insecurely (C#)"
aliases:
  - "cs/xml/insecure-dtd-handling"
  - "CWE-611"
  - "CWE-827"
  - "CWE-776"
codeql:
  id: "cs/xml/insecure-dtd-handling"
  language: "csharp"
  kind: "path-problem"
  severity: "error"
  securitySeverity: 9.1
  precision: "high"
  cwes:
    - "CWE-611"
    - "CWE-827"
    - "CWE-776"
---

# Untrusted XML is read insecurely

Untrusted XML is read with an insecure resolver and DTD processing enabled.

| Field | Value |
| --- | --- |
| Query | `cs/xml/insecure-dtd-handling` |
| Language | C# |
| Kind | path-problem |
| Severity | error |
| Security severity (CVSS-style) | 9.1 |
| Precision | high |
| Weaknesses | [CWE-611](https://cwe.mitre.org/data/definitions/611.html), [CWE-827](https://cwe.mitre.org/data/definitions/827.html), [CWE-776](https://cwe.mitre.org/data/definitions/776.html) |
| Tags | `security` |

## Overview

XML documents can contain Document Type Definitions (DTDs), which may define new XML entities. These can be used to perform Denial of Service (DoS) attacks, or resolve to resources outside the intended sphere of control.

## Recommendation

When processing XML documents, ensure that DTD processing is disabled unless absolutely necessary, and if it is necessary, ensure that a secure resolver is used.

## Example

The following example shows an HTTP request parameter being read directly into an `XmlTextReader`. In the current version of the .NET Framework, `XmlTextReader` has DTD processing enabled by default.

```csharp
public class XMLHandler : IHttpHandler
{
    public void ProcessRequest(HttpContext ctx)
    {
        // BAD: XmlTextReader is insecure by default, and the payload is user-provided data
        XmlTextReader reader = new XmlTextReader(ctx.Request.QueryString["document"]);
    ...
  }
}
```

The solution is to set the `DtdProcessing` property to `DtdProcessing.Prohibit`.

## References

- OWASP: [XML External Entity (XXE) Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/XML_External_Entity_Prevention_Cheat_Sheet.html).
- Microsoft Docs: [System.XML: Security considerations](https://msdn.microsoft.com/en-us/library/system.xml.xmlreadersettings%28v=vs.110%29.aspx#Anchor_6).
