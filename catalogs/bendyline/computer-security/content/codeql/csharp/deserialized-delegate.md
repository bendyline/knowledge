---
id: "codeql-cs-deserialized-delegate"
title: "Deserialized delegate (C#)"
aliases:
  - "cs/deserialized-delegate"
  - "CWE-502"
codeql:
  id: "cs/deserialized-delegate"
  language: "csharp"
  kind: "problem"
  severity: "warning"
  securitySeverity: 9.8
  precision: "high"
  cwes:
    - "CWE-502"
---

# Deserialized delegate

Deserializing a delegate allows for remote code execution when an attacker can control the serialized data.

| Field | Value |
| --- | --- |
| Query | `cs/deserialized-delegate` |
| Language | C# |
| Kind | problem |
| Severity | warning |
| Security severity (CVSS-style) | 9.8 |
| Precision | high |
| Weaknesses | [CWE-502](https://cwe.mitre.org/data/definitions/502.html) |
| Tags | `security` |

## Overview

Deserializing a delegate object may result in remote code execution, when an attacker can control the serialized data.

## Recommendation

Avoid deserializing delegate objects, if possible, or make sure that the serialized data cannot be controlled by an attacker.

## Example

In this example, a file stream is deserialized to a `Func<int>` object, using a `BinaryFormatter`. The file stream is a parameter of a public method, so depending on the calls to `InvokeSerialized`, this may or may not pose a security problem.

```csharp
using System;
using System.IO;
using System.Runtime.Serialization.Formatters.Binary;

class Bad
{
    public static int InvokeSerialized(FileStream fs)
    {
        var formatter = new BinaryFormatter();
        // BAD
        var f = (Func<int>)formatter.Deserialize(fs);
        return f();
    }
}
```

## References

- Microsoft: [BinaryFormatter Class](https://docs.microsoft.com/en-us/dotnet/api/system.runtime.serialization.formatters.binary.binaryformatter).
