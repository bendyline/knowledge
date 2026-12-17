---
id: "codeql-cs-insecure-request-validation-mode"
title: "Insecure configuration for ASP.NET requestValidationMode (C#)"
aliases:
  - "cs/insecure-request-validation-mode"
  - "CWE-16"
codeql:
  id: "cs/insecure-request-validation-mode"
  language: "csharp"
  kind: "problem"
  severity: "warning"
  securitySeverity: 7.5
  cwes:
    - "CWE-16"
---

# Insecure configuration for ASP.NET requestValidationMode

Setting 'requestValidationMode' to less than 4.5 disables built-in validations included by default in ASP.NET. Disabling or downgrading this protection is not recommended.

| Field | Value |
| --- | --- |
| Query | `cs/insecure-request-validation-mode` |
| Language | C# |
| Kind | problem |
| Severity | warning |
| Security severity (CVSS-style) | 7.5 |
| Weaknesses | [CWE-16](https://cwe.mitre.org/data/definitions/16.html) |
| Tags | `security` |

## Overview

The `requestValidationMode` attribute in ASP.NET is used to configure built-in validation to protect applications against code injections. Downgrading or disabling this configuration is not recommended. The default value of 4.5 is the only recommended value, as previous versions only test a subset of requests.

## Recommendation

Always set `requestValidationMode` to 4.5, or leave it at its default value.

## Example

The following example shows the `requestValidationMode` attribute set to a value of 4.0, which disables some protections and ignores individual `Page` directives:

```
<configuration>
  <system.web>
    <httpRuntime requestValidationMode="4.0"/>
  </system.web>
</configuration>
```

Setting the value to 4.5 enables request validation for all requests:

```
<configuration>
  <system.web>
    <httpRuntime requestValidationMode="4.5"/>
  </system.web>
</configuration>
```

## References

- Microsoft: [HttpRuntimeSection.RequestValidationMode Property](https://docs.microsoft.com/en-us/dotnet/api/system.web.configuration.httpruntimesection.requestvalidationmode?view=netframework-4.8).
- OWASP: [ASP.NET Request Validation](https://www.owasp.org/index.php/ASP.NET_Request_Validation).
