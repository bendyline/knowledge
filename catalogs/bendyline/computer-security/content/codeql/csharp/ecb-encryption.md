---
id: "codeql-cs-ecb-encryption"
title: "Encryption using ECB (C#)"
aliases:
  - "cs/ecb-encryption"
  - "CWE-327"
codeql:
  id: "cs/ecb-encryption"
  language: "csharp"
  kind: "problem"
  severity: "warning"
  securitySeverity: 7.5
  precision: "high"
  cwes:
    - "CWE-327"
---

# Encryption using ECB

Highlights uses of the encryption mode 'CipherMode.ECB'. This mode should normally not be used because it is vulnerable to replay attacks.

| Field | Value |
| --- | --- |
| Query | `cs/ecb-encryption` |
| Language | C# |
| Kind | problem |
| Severity | warning |
| Security severity (CVSS-style) | 7.5 |
| Precision | high |
| Weaknesses | [CWE-327](https://cwe.mitre.org/data/definitions/327.html) |
| Tags | `security` |

## Overview

ECB should not be used as a mode for encryption. It has dangerous weaknesses. Data is encrypted the same way every time meaning the same plaintext input will always produce the same ciphertext. This makes encrypted messages vulnerable to replay attacks.

## Recommendation

Use a different CypherMode.

## References

- Wikipedia, Block cypher modes of operation, [Electronic codebook (ECB)](https://en.wikipedia.org/wiki/Block_cipher_mode_of_operation#Electronic_codebook_.28ECB.29).
