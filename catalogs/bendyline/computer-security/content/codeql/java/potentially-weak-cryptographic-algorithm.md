---
id: "codeql-java-potentially-weak-cryptographic-algorithm"
title: "Use of a potentially broken or risky cryptographic algorithm (Java and Kotlin)"
aliases:
  - "java/potentially-weak-cryptographic-algorithm"
  - "CWE-327"
  - "CWE-328"
codeql:
  id: "java/potentially-weak-cryptographic-algorithm"
  language: "java"
  kind: "path-problem"
  severity: "warning"
  securitySeverity: 7.5
  precision: "medium"
  cwes:
    - "CWE-327"
    - "CWE-328"
---

# Use of a potentially broken or risky cryptographic algorithm

Using broken or weak cryptographic algorithms can allow an attacker to compromise security.

| Field | Value |
| --- | --- |
| Query | `java/potentially-weak-cryptographic-algorithm` |
| Language | Java and Kotlin |
| Kind | path-problem |
| Severity | warning |
| Security severity (CVSS-style) | 7.5 |
| Precision | medium |
| Weaknesses | [CWE-327](https://cwe.mitre.org/data/definitions/327.html), [CWE-328](https://cwe.mitre.org/data/definitions/328.html) |
| Tags | `security` |

## Overview

Using broken or weak cryptographic algorithms may compromise security guarantees such as confidentiality, integrity, and authenticity.

Many cryptographic algorithms are known to be weak or flawed. The security guarantees of a system often rely on the underlying cryptography, so using a weak algorithm can have severe consequences. For example:

- If a weak encryption algorithm is used, an attacker may be able to decrypt sensitive data.
- If a weak hashing algorithm is used to protect data integrity, an attacker may be able to craft a malicious input that has the same hash as a benign one.
- If a weak algorithm is used for digital signatures, an attacker may be able to forge signatures and impersonate legitimate users.

## Recommendation

Ensure that you use a strong, modern cryptographic algorithm. Use at least AES-128 or RSA-2048. Do not use the ECB encryption mode since it is vulnerable to replay and other attacks.

## Example

The following code shows an example of using a java `Cipher` to encrypt some data. When creating a `Cipher` instance, you must specify the encryption algorithm to use. The first example uses DES, which is an older algorithm that is now considered weak. The second example uses AES, which is a strong modern algorithm.

```java
// BAD: DES is a weak algorithm 
Cipher des = Cipher.getInstance("DES");
cipher.init(Cipher.ENCRYPT_MODE, secretKeySpec);

byte[] encrypted = cipher.doFinal(input.getBytes("UTF-8"));

// ...

// GOOD: AES is a strong algorithm
Cipher aes = Cipher.getInstance("AES");

// ...
```

## References

- NIST, FIPS 140 Annex a: [Approved Security Functions](https://csrc.nist.gov/publications/fips/fips140-2/fips1402annexa.pdf).
- NIST, SP 800-131A: [Transitions: Recommendation for Transitioning the Use of Cryptographic Algorithms and Key Lengths](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-131Ar2.pdf).
