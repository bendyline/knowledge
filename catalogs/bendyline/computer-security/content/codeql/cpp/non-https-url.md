---
id: "codeql-cpp-non-https-url"
title: "Failure to use HTTPS URLs (C and C++)"
aliases:
  - "cpp/non-https-url"
  - "CWE-319"
  - "CWE-345"
codeql:
  id: "cpp/non-https-url"
  language: "cpp"
  kind: "path-problem"
  severity: "warning"
  securitySeverity: 8.1
  precision: "high"
  cwes:
    - "CWE-319"
    - "CWE-345"
---

# Failure to use HTTPS URLs

Non-HTTPS connections can be intercepted by third parties.

| Field | Value |
| --- | --- |
| Query | `cpp/non-https-url` |
| Language | C and C++ |
| Kind | path-problem |
| Severity | warning |
| Security severity (CVSS-style) | 8.1 |
| Precision | high |
| Weaknesses | [CWE-319](https://cwe.mitre.org/data/definitions/319.html), [CWE-345](https://cwe.mitre.org/data/definitions/345.html) |
| Tags | `security` |

## Overview

Constructing URLs with the HTTP protocol can lead to unsecured connections.

## Recommendation

When you construct a URL, ensure that you use an HTTPS URL rather than an HTTP URL. Then, any connections that are made using that URL are secure SSL connections.

## Example

The following example shows two ways of opening a connection using a URL. When the connection is opened using an HTTP URL rather than an HTTPS URL, the connection is unsecured. When the connection is opened using an HTTPS URL, the connection is a secure SSL connection.

```cpp
void openUrl(char *url)
{
	// ...
}

openUrl("http://example.com"); // BAD

openUrl("https://example.com"); // GOOD: Opening a connection to a URL using HTTPS enforces SSL.
```

## References

- OWASP: [Transport Layer Protection Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Protection_Cheat_Sheet.html).
- OWASP Top 10: [A08:2021 - Software and Data Integrity Failures](https://owasp.org/Top10/A08_2021-Software_and_Data_Integrity_Failures/).
