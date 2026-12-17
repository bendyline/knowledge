---
id: "codeql-cs-web-directory-browse-enabled"
title: "ASP.NET config file enables directory browsing (C#)"
aliases:
  - "cs/web/directory-browse-enabled"
  - "CWE-548"
codeql:
  id: "cs/web/directory-browse-enabled"
  language: "csharp"
  kind: "problem"
  severity: "warning"
  securitySeverity: 6.5
  precision: "very-high"
  cwes:
    - "CWE-548"
---

# ASP.NET config file enables directory browsing

Directory browsing should not be enabled in production as it can leak sensitive information.

| Field | Value |
| --- | --- |
| Query | `cs/web/directory-browse-enabled` |
| Language | C# |
| Kind | problem |
| Severity | warning |
| Security severity (CVSS-style) | 6.5 |
| Precision | very-high |
| Weaknesses | [CWE-548](https://cwe.mitre.org/data/definitions/548.html) |
| Tags | `security` |

## Overview

ASP.NET applications that enable directory browsing can leak sensitive information to an attacker. The precise nature of the vulnerability depends on which files are listed and accessible.

## Recommendation

If this configuration may be used in production, remove the `directoryBrowse` element from the `Web.config` file or set the value to false.

## Example

The following example shows the `directoryBrowse` `enabled` attribute set to true in a `Web.config` file for ASP.NET:

```
<?xml version="1.0" encoding="utf-8" ?>
<configuration>
  <system.webServer>
    <directoryBrowse enabled="true"/>
   ...
  </system.webServer>
</configuration>
```

To fix this problem, the `enabled` attribute should be set to `false`, or the `directoryBrowse` element should be removed completely:

```
<?xml version="1.0" encoding="utf-8" ?>
<configuration>
  <system.webServer>
    <directoryBrowse enabled="false"/>
   ...
  </system.webServer>
</configuration>
```

## References

- Microsoft Learn: [directoryBrowse element](https://learn.microsoft.com/en-us/iis/configuration/system.webserver/directorybrowse#attributes).
