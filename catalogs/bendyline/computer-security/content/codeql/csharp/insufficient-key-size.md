---
id: "codeql-cs-insufficient-key-size"
title: "Weak encryption: Insufficient key size (C#)"
aliases:
  - "cs/insufficient-key-size"
  - "CWE-326"
codeql:
  id: "cs/insufficient-key-size"
  language: "csharp"
  kind: "problem"
  severity: "warning"
  securitySeverity: 7.5
  precision: "high"
  cwes:
    - "CWE-326"
---

# Weak encryption: Insufficient key size

Finds uses of encryption algorithms with too small a key size

| Field | Value |
| --- | --- |
| Query | `cs/insufficient-key-size` |
| Language | C# |
| Kind | problem |
| Severity | warning |
| Security severity (CVSS-style) | 7.5 |
| Precision | high |
| Weaknesses | [CWE-326](https://cwe.mitre.org/data/definitions/326.html) |
| Tags | `security` |

## Overview

This rule finds uses of encryption algorithms with too small a key size. Encryption algorithms are vulnerable to brute force attack when too small a key size is used.

## Recommendation

The key should be at least 2048-bit long when using RSA encryption, and 128-bit long when using symmetric encryption.

## References

- Wikipedia. [Key size](https://en.wikipedia.org/wiki/Key_size).
