---
id: "codeql-cs-exposure-of-sensitive-information"
title: "Exposure of private information (C#)"
aliases:
  - "cs/exposure-of-sensitive-information"
  - "CWE-359"
codeql:
  id: "cs/exposure-of-sensitive-information"
  language: "csharp"
  kind: "path-problem"
  severity: "error"
  securitySeverity: 6.5
  precision: "high"
  cwes:
    - "CWE-359"
---

# Exposure of private information

If private information is written to an external location, it may be accessible by unauthorized persons.

| Field | Value |
| --- | --- |
| Query | `cs/exposure-of-sensitive-information` |
| Language | C# |
| Kind | path-problem |
| Severity | error |
| Security severity (CVSS-style) | 6.5 |
| Precision | high |
| Weaknesses | [CWE-359](https://cwe.mitre.org/data/definitions/359.html) |
| Tags | `security` |

## Overview

Private information that is stored in an external location may be more vulnerable because that location may not be protected by the same access controls as other parts of the system.

Examples include log files, cookies and plain text storage on disk.

## Recommendation

Ensure that private information is only stored in secure data locations.

Custom methods that redact private information can be modeled as barriers for this query using the `file-content-store` kind. See the references below for details on defining these models.

## Example

The following example shows some private data - an address - being passed to a HTTP handler. This private information is then stored in a log file. This log file on disk may be accessible to users that do not normally have access to this private data.

```csharp
using System.Text;
using System.Web;
using System.Web.Security;

public class PrivateInformationHandler : IHttpHandler
{

    public void ProcessRequest(HttpContext ctx)
    {
        string address = ctx.Request.QueryString["Address1"];
        logger.Info("User has address: " + address);
    }
}
```

## References

- CodeQL documentation: [Customizing library models for C#](https://codeql.github.com/docs/codeql-language-guides/customizing-library-models-for-csharp/).
