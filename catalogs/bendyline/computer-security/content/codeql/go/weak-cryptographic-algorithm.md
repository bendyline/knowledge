---
id: "codeql-go-weak-cryptographic-algorithm"
title: "Use of a broken or weak cryptographic algorithm (Go)"
aliases:
  - "go/weak-cryptographic-algorithm"
  - "CWE-327"
  - "CWE-328"
codeql:
  id: "go/weak-cryptographic-algorithm"
  language: "go"
  kind: "problem"
  severity: "warning"
  securitySeverity: 7.5
  precision: "high"
  cwes:
    - "CWE-327"
    - "CWE-328"
---

# Use of a broken or weak cryptographic algorithm

Using broken or weak cryptographic algorithms can compromise security.

| Field | Value |
| --- | --- |
| Query | `go/weak-cryptographic-algorithm` |
| Language | Go |
| Kind | problem |
| Severity | warning |
| Security severity (CVSS-style) | 7.5 |
| Precision | high |
| Weaknesses | [CWE-327](https://cwe.mitre.org/data/definitions/327.html), [CWE-328](https://cwe.mitre.org/data/definitions/328.html) |
| Tags | `security` |

## Overview

Using weak cryptographic algorithms can leave data vulnerable to being decrypted or forged by an attacker.

Many cryptographic algorithms provided by cryptography libraries are known to be weak. Using such an algorithm means that encrypted or hashed data is less secure than it appears to be.

## Recommendation

Ensure that you use a strong, modern cryptographic algorithm. Use at least AES-128 or RSA-2048 for encryption, and SHA-2 or SHA-3 for secure hashing.

## Example

The following code uses the different packages to encrypt some secret data. The first example uses DES, which is an older algorithm that is now considered weak. The following example uses AES, which is a stronger, more modern algorithm.

```go
package main

import (
	"crypto/aes"
	"crypto/des"
)

func EncryptMessageWeak(key []byte, message []byte) (dst []byte) {
	// BAD, DES is a weak crypto algorithm
	block, _ := des.NewCipher(key)
	block.Encrypt(dst, message)
	return
}

func EncryptMessageStrong(key []byte, message []byte) (dst []byte) {
	// GOOD, AES is a strong crypto algorithm
	block, _ := aes.NewCipher(key)
	block.Encrypt(dst, message)
	return
}
```

## References

- OWASP: [Cryptographic Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html).
- Wikipedia: [Cryptographically Strong Algorithms](https://en.wikipedia.org/wiki/Strong_cryptography#Cryptographically_strong_algorithms).
- Wikipedia: [Strong Cryptography Examples](https://en.wikipedia.org/wiki/Strong_cryptography#Examples).
- NIST, FIPS 140 Annex a: [Approved Security Functions](https://csrc.nist.gov/publications/fips/fips140-2/fips1402annexa.pdf).
- NIST, SP 800-131A: [Transitions: Recommendation for Transitioning the Use of Cryptographic Algorithms and Key Lengths](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-131Ar1.pdf).
