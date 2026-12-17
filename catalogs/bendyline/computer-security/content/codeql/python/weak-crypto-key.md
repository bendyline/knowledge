---
id: "codeql-py-weak-crypto-key"
title: "Use of weak cryptographic key (Python)"
aliases:
  - "py/weak-crypto-key"
  - "CWE-326"
codeql:
  id: "py/weak-crypto-key"
  language: "python"
  kind: "problem"
  severity: "error"
  securitySeverity: 7.5
  precision: "high"
  cwes:
    - "CWE-326"
---

# Use of weak cryptographic key

Use of a cryptographic key that is too small may allow the encryption to be broken.

| Field | Value |
| --- | --- |
| Query | `py/weak-crypto-key` |
| Language | Python |
| Kind | problem |
| Severity | error |
| Security severity (CVSS-style) | 7.5 |
| Precision | high |
| Weaknesses | [CWE-326](https://cwe.mitre.org/data/definitions/326.html) |
| Tags | `security` |

## Overview

Modern encryption relies on it being computationally infeasible to break the cipher and decode a message without the key. As computational power increases, the ability to break ciphers grows and keys need to become larger.

The three main asymmetric key algorithms currently in use are Rivest–Shamir–Adleman (RSA) cryptography, Digital Signature Algorithm (DSA), and Elliptic-curve cryptography (ECC). With current technology, key sizes of 2048 bits for RSA and DSA, or 256 bits for ECC, are regarded as unbreakable.

## Recommendation

Increase the key size to the recommended amount or larger. For RSA or DSA this is at least 2048 bits, for ECC this is at least 256 bits.

## References

- Wikipedia: [Digital Signature Algorithm](https://en.wikipedia.org/wiki/Digital_Signature_Algorithm).
- Wikipedia: [RSA cryptosystem](https://en.wikipedia.org/wiki/RSA_%28cryptosystem%29).
- Wikipedia: [Elliptic-curve cryptography](https://en.wikipedia.org/wiki/Elliptic-curve_cryptography).
- Python cryptography module: [cryptography.io](https://cryptography.io/en/latest/).
- NIST: [Recommendation for Transitioning the Use of Cryptographic Algorithms and Key Lengths](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-131Ar1.pdf).
