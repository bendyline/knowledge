---
id: "codeql-cs-web-missing-global-error-handler"
title: "Missing global error handler (C#)"
aliases:
  - "cs/web/missing-global-error-handler"
  - "CWE-12"
  - "CWE-248"
codeql:
  id: "cs/web/missing-global-error-handler"
  language: "csharp"
  kind: "problem"
  severity: "warning"
  securitySeverity: 7.5
  precision: "high"
  cwes:
    - "CWE-12"
    - "CWE-248"
---

# Missing global error handler

ASP.NET applications should not set the 'customError' mode to "off" without providing a global error handler, otherwise they may leak exception information.

| Field | Value |
| --- | --- |
| Query | `cs/web/missing-global-error-handler` |
| Language | C# |
| Kind | problem |
| Severity | warning |
| Security severity (CVSS-style) | 7.5 |
| Precision | high |
| Weaknesses | [CWE-12](https://cwe.mitre.org/data/definitions/12.html), [CWE-248](https://cwe.mitre.org/data/definitions/248.html) |
| Tags | `security` |

## Overview

`Web.config` files that set the `customErrors` mode to `Off` and do not provide an `Application_Error` method in the `global.asax.cs` file rely on the default error pages, which leak information such as stack traces.

## Recommendation

Set the `customErrors` to `On` to prevent the default error page from being displayed, or to `RemoteOnly` to only show the default error page when the application is accessed locally. Alternatively, provide an implementation of the `Application_Error` method in the `global.asax.cs` page.

## Example

The following example shows a `Web.config` file in which the custom errors mode has been set to `Off`.

```
<?xml version="1.0" encoding="utf-8" ?>
<configuration>
  <system.web>
    <customErrors mode="Off">
      ...
    </customErrors>
  </system.web>
</configuration>
```

This can be fixed either by specifying a different mode, such as `On`, in the `Web.config` file:

```
<?xml version="1.0" encoding="utf-8" ?>
<configuration>
  <system.web>
    <customErrors mode="On">
      ...
    </customErrors>
  </system.web>
</configuration>
```

or by defining an `Application_Error` method in the `global.asax.cs` file:

```csharp
using System;
using System.Web;

namespace WebApp
{
    public class Global : HttpApplication
    {
        void Application_Error(object sender, EventArgs e)
        {
            // Handle errors here
        }
    }
}
```

## References
