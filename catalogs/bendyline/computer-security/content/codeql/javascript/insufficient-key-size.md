---
id: "codeql-js-insufficient-key-size"
title: "Use of a weak cryptographic key (JavaScript and TypeScript)"
aliases:
  - "js/insufficient-key-size"
  - "CWE-326"
codeql:
  id: "js/insufficient-key-size"
  language: "javascript"
  kind: "problem"
  severity: "warning"
  securitySeverity: 7.5
  precision: "high"
  cwes:
    - "CWE-326"
---

# Use of a weak cryptographic key

Using a weak cryptographic key can allow an attacker to compromise security.

| Field | Value |
| --- | --- |
| Query | `js/insufficient-key-size` |
| Language | JavaScript and TypeScript |
| Kind | problem |
| Severity | warning |
| Security severity (CVSS-style) | 7.5 |
| Precision | high |
| Weaknesses | [CWE-326](https://cwe.mitre.org/data/definitions/326.html) |
| Tags | `security` |

## Overview

Modern encryption relies on it being computationally infeasible to break the cipher and decode a message without the key. As computational power increases, the ability to break ciphers grows and keys need to become larger.

## Recommendation

An encryption key should be at least 2048-bit long when using RSA encryption, and 128-bit long when using symmetric encryption.

## References

- Wikipedia: [RSA](https://en.wikipedia.org/wiki/RSA_%28cryptosystem%29).
- Wikipedia: [AES](https://en.wikipedia.org/wiki/Advanced_Encryption_Standard).
- NodeJS: [Crypto](https://nodejs.org/api/crypto.html).
- NIST: [Recommendation for Transitioning the Use of Cryptographic Algorithms and Key Lengths](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-131Ar1.pdf).
- Wikipedia: [Key size](https://en.wikipedia.org/wiki/Key_size)
