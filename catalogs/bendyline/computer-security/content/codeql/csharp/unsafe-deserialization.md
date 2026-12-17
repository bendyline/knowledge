---
id: "codeql-cs-unsafe-deserialization"
title: "Unsafe deserializer (C#)"
aliases:
  - "cs/unsafe-deserialization"
  - "CWE-502"
codeql:
  id: "cs/unsafe-deserialization"
  language: "csharp"
  kind: "problem"
  severity: "warning"
  securitySeverity: 9.8
  precision: "low"
  cwes:
    - "CWE-502"
---

# Unsafe deserializer

Calling an unsafe deserializer with data controlled by an attacker can lead to denial of service and other security problems.

| Field | Value |
| --- | --- |
| Query | `cs/unsafe-deserialization` |
| Language | C# |
| Kind | problem |
| Severity | warning |
| Security severity (CVSS-style) | 9.8 |
| Precision | low |
| Weaknesses | [CWE-502](https://cwe.mitre.org/data/definitions/502.html) |
| Tags | `security` |

## Overview

Deserializing an object from untrusted input may result in security problems, such as denial of service or remote code execution.

Note that a deserialization method is only dangerous if it can instantiate arbitrary classes. Serialization frameworks that use a schema to instantiate only expected, predefined types are generally not tracked by this query. Such frameworks are generally safe with respect to arbitrary-class-instantiation and gadget-chain attacks when the schema is trusted and does not permit user-controlled type resolution. However, care must be taken to ensure the schema strictly limits the allowed types. Permitting common standard library classes can still leave the application vulnerable to gadget-chain attacks.

## Recommendation

Avoid using an unsafe deserialization framework.

## Example

In this example, a string is deserialized using a `JavaScriptSerializer` with a simple type resolver. Using a type resolver means that arbitrary code may be executed.

```csharp
using System.Web.Script.Serialization;

class Bad
{
    public static object Deserialize(string s)
    {
        JavaScriptSerializer sr = new JavaScriptSerializer(new SimpleTypeResolver());
        // BAD
        return sr.DeserializeObject(s);
    }
}
```

To fix this specific vulnerability, we avoid using a type resolver. In other cases, it may be necessary to use a different deserialization framework.

```csharp
using System.Web.Script.Serialization;

class Good
{
    public static object Deserialize(string s)
    {
        // GOOD
        JavaScriptSerializer sr = new JavaScriptSerializer();
        return sr.DeserializeObject(s);
    }
}
```

## References

- Muñoz, Alvaro and Mirosh, Oleksandr: [JSON Attacks](https://www.blackhat.com/docs/us-17/thursday/us-17-Munoz-Friday-The-13th-Json-Attacks.pdf).
