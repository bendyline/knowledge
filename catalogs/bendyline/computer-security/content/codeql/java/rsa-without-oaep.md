---
id: "codeql-java-rsa-without-oaep"
title: "Use of RSA algorithm without OAEP (Java and Kotlin)"
aliases:
  - "java/rsa-without-oaep"
  - "CWE-780"
codeql:
  id: "java/rsa-without-oaep"
  language: "java"
  kind: "path-problem"
  severity: "warning"
  securitySeverity: 7.5
  precision: "high"
  cwes:
    - "CWE-780"
---

# Use of RSA algorithm without OAEP

Using RSA encryption without OAEP padding can result in a padding oracle attack, leading to a weaker encryption.

| Field | Value |
| --- | --- |
| Query | `java/rsa-without-oaep` |
| Language | Java and Kotlin |
| Kind | path-problem |
| Severity | warning |
| Security severity (CVSS-style) | 7.5 |
| Precision | high |
| Weaknesses | [CWE-780](https://cwe.mitre.org/data/definitions/780.html) |
| Tags | `security` |

## Overview

Cryptographic algorithms often use padding schemes to make the plaintext less predictable. The OAEP (Optimal Asymmetric Encryption Padding) scheme should be used with RSA encryption. Using an outdated padding scheme such as PKCS1, or no padding at all, can weaken the encryption by making it vulnerable to a padding oracle attack.

## Recommendation

Use the OAEP scheme when using RSA encryption.

## Example

In the following example, the BAD case shows no padding being used, whereas the GOOD case shows an OAEP scheme being used.

```java
// BAD: No padding scheme is used
Cipher rsa = Cipher.getInstance("RSA/ECB/NoPadding");
...

//GOOD: OAEP padding is used
Cipher rsa = Cipher.getInstance("RSA/ECB/OAEPWithSHA-1AndMGF1Padding");
...
```

## References

- [Mobile Security Testing Guide](https://github.com/MobSF/owasp-mstg/blob/master/Document/0x04g-Testing-Cryptography.md#padding-oracle-attacks-due-to-weaker-padding-or-block-operation-implementations).
- [The Padding Oracle Attack](https://robertheaton.com/2013/07/29/padding-oracle-attack/).
