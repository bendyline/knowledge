---
id: "codeql-java-xss"
title: "Cross-site scripting (Java and Kotlin)"
aliases:
  - "java/xss"
  - "CWE-79"
codeql:
  id: "java/xss"
  language: "java"
  kind: "path-problem"
  severity: "error"
  securitySeverity: 7.8
  precision: "high"
  cwes:
    - "CWE-79"
---

# Cross-site scripting

Writing user input directly to a web page allows for a cross-site scripting vulnerability.

| Field | Value |
| --- | --- |
| Query | `java/xss` |
| Language | Java and Kotlin |
| Kind | path-problem |
| Severity | error |
| Security severity (CVSS-style) | 7.8 |
| Precision | high |
| Weaknesses | [CWE-79](https://cwe.mitre.org/data/definitions/79.html) |
| Tags | `security` |

## Overview

Directly writing user input (for example, an HTTP request parameter) to a web page, without properly sanitizing the input first, allows for a cross-site scripting vulnerability.

## Recommendation

To guard against cross-site scripting, consider using contextual output encoding/escaping before writing user input to the page, or one of the other solutions that are mentioned in the reference.

## Example

The following example shows the `page` parameter being written directly to the page, leaving the website vulnerable to cross-site scripting.

```java
public class XSS extends HttpServlet {
	protected void doGet(HttpServletRequest request, HttpServletResponse response)
	throws ServletException, IOException {
		// BAD: a request parameter is written directly to the Servlet response stream
		response.getWriter().print(
				"The page \"" + request.getParameter("page") + "\" was not found.");

	}
}
```

## References

- OWASP: [XSS (Cross Site Scripting) Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html).
- Wikipedia: [Cross-site scripting](https://en.wikipedia.org/wiki/Cross-site_scripting).
