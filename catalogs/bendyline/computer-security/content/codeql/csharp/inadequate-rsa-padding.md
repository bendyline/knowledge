---
id: "codeql-cs-inadequate-rsa-padding"
title: "Weak encryption: inadequate RSA padding (C#)"
aliases:
  - "cs/inadequate-rsa-padding"
  - "CWE-327"
  - "CWE-780"
codeql:
  id: "cs/inadequate-rsa-padding"
  language: "csharp"
  kind: "problem"
  severity: "warning"
  securitySeverity: 7.5
  precision: "high"
  cwes:
    - "CWE-327"
    - "CWE-780"
---

# Weak encryption: inadequate RSA padding

Finds uses of RSA encryption with inadequate padding.

| Field | Value |
| --- | --- |
| Query | `cs/inadequate-rsa-padding` |
| Language | C# |
| Kind | problem |
| Severity | warning |
| Security severity (CVSS-style) | 7.5 |
| Precision | high |
| Weaknesses | [CWE-327](https://cwe.mitre.org/data/definitions/327.html), [CWE-780](https://cwe.mitre.org/data/definitions/780.html) |
| Tags | `security` |

## Overview

This query finds uses of RSA encryption without secure padding. Using PKCS#1 v1.5 padding can open up your application to several different attacks resulting in the exposure of the encryption key or the ability to determine plaintext from encrypted messages.

## Recommendation

Use the more secure PKCS#1 v2 (OAEP) padding.

## References

- Wikipedia. [RSA. Padding Schemes](https://en.wikipedia.org/wiki/RSA_%28algorithm%29#Padding_schemes).
