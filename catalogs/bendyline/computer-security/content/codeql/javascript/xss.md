---
id: "codeql-js-xss"
title: "Client-side cross-site scripting (JavaScript and TypeScript)"
aliases:
  - "js/xss"
  - "CWE-79"
  - "CWE-116"
codeql:
  id: "js/xss"
  language: "javascript"
  kind: "path-problem"
  severity: "error"
  securitySeverity: 7.8
  precision: "high"
  cwes:
    - "CWE-79"
    - "CWE-116"
---

# Client-side cross-site scripting

Writing user input directly to the DOM allows for a cross-site scripting vulnerability.

| Field | Value |
| --- | --- |
| Query | `js/xss` |
| Language | JavaScript and TypeScript |
| Kind | path-problem |
| Severity | error |
| Security severity (CVSS-style) | 7.8 |
| Precision | high |
| Weaknesses | [CWE-79](https://cwe.mitre.org/data/definitions/79.html), [CWE-116](https://cwe.mitre.org/data/definitions/116.html) |
| Tags | `security` |

## Overview

Directly writing user input (for example, a URL query parameter) to a webpage without properly sanitizing the input first, allows for a cross-site scripting vulnerability.

This kind of vulnerability is also called *DOM-based* cross-site scripting, to distinguish it from other types of cross-site scripting.

## Recommendation

To guard against cross-site scripting, consider using contextual output encoding/escaping before writing user input to the page, or one of the other solutions that are mentioned in the references.

## Example

The following example shows part of the page URL being written directly to the document, leaving the website vulnerable to cross-site scripting.

```javascript
function setLanguageOptions() {
    var href = document.location.href,
        deflt = href.substring(href.indexOf("default=")+8);
    document.write("<OPTION value=1>"+deflt+"</OPTION>");
    document.write("<OPTION value=2>English</OPTION>");
}
```

## References

- OWASP: [DOM based XSS Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/DOM_based_XSS_Prevention_Cheat_Sheet.html).
- OWASP: [XSS (Cross Site Scripting) Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html).
- OWASP [DOM Based XSS](https://www.owasp.org/index.php/DOM_Based_XSS).
- OWASP [Types of Cross-Site Scripting](https://www.owasp.org/index.php/Types_of_Cross-Site_Scripting).
- Wikipedia: [Cross-site scripting](https://en.wikipedia.org/wiki/Cross-site_scripting).
