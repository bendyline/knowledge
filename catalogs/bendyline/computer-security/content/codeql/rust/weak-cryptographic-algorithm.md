---
id: "codeql-rust-weak-cryptographic-algorithm"
title: "Use of a broken or weak cryptographic algorithm (Rust)"
aliases:
  - "rust/weak-cryptographic-algorithm"
  - "CWE-327"
codeql:
  id: "rust/weak-cryptographic-algorithm"
  language: "rust"
  kind: "problem"
  severity: "warning"
  securitySeverity: 7.5
  precision: "high"
  cwes:
    - "CWE-327"
---

# Use of a broken or weak cryptographic algorithm

Using broken or weak cryptographic algorithms can compromise security.

| Field | Value |
| --- | --- |
| Query | `rust/weak-cryptographic-algorithm` |
| Language | Rust |
| Kind | problem |
| Severity | warning |
| Security severity (CVSS-style) | 7.5 |
| Precision | high |
| Weaknesses | [CWE-327](https://cwe.mitre.org/data/definitions/327.html) |
| Tags | `security` |

## Overview

Using broken or weak cryptographic algorithms may compromise security guarantees such as confidentiality, integrity, and authenticity.

Many cryptographic algorithms are known to be weak or flawed. The security guarantees of a system often rely on the underlying cryptography, so using a weak algorithm can have severe consequences. For example:

- If a weak encryption algorithm is used, an attacker may be able to decrypt sensitive data.
- If a weak algorithm is used for digital signatures, an attacker may be able to forge signatures and impersonate legitimate users.

This query alerts on any use of a weak cryptographic algorithm that is not a hashing algorithm. Use of broken or weak cryptographic hash functions are handled by the `rust/weak-sensitive-data-hashing` query.

## Recommendation

Ensure that you use a strong, modern cryptographic algorithm, such as AES-128 or RSA-2048.

## Example

The following code uses the `des` crate from the `RustCrypto` family to encrypt some secret data. The DES algorithm is old and considered very weak.

```rust
let des_cipher = cbc::Encryptor::<des::Des>::new(key.into(), iv.into()); // BAD: weak encryption
let encryption_result = des_cipher.encrypt_padded_mut::<des::cipher::block_padding::Pkcs7>(data, data_len);
```

Instead, we should use a strong modern algorithm. In this case, we have selected the 256-bit version of the AES algorithm.

```rust
let aes_cipher = cbc::Encryptor::<aes::Aes256>::new(key.into(), iv.into()); // GOOD: strong encryption
let encryption_result = aes_cipher.encrypt_padded_mut::<aes::cipher::block_padding::Pkcs7>(data, data_len);
```

## References

- NIST, FIPS 140 Annex A: [Approved Security Functions](https://csrc.nist.gov/publications/fips/fips140-2/fips1402annexa.pdf).
- NIST, SP 800-131A Revision 2: [Transitioning the Use of Cryptographic Algorithms and Key Lengths](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-131Ar2.pdf).
- OWASP: [Cryptographic Storage Cheat Sheet - Algorithms](https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html#algorithms).
