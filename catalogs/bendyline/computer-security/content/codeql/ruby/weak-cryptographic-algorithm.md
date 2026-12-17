---
id: "codeql-rb-weak-cryptographic-algorithm"
title: "Use of a broken or weak cryptographic algorithm (Ruby)"
aliases:
  - "rb/weak-cryptographic-algorithm"
  - "CWE-327"
codeql:
  id: "rb/weak-cryptographic-algorithm"
  language: "ruby"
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
| Query | `rb/weak-cryptographic-algorithm` |
| Language | Ruby |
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

This query alerts on any use of a weak cryptographic algorithm that is not a hashing algorithm. Use of broken or weak cryptographic hash functions are handled by the `rb/weak-sensitive-data-hashing` query.

## Recommendation

Ensure that you use a strong, modern cryptographic algorithm, such as AES-128 or RSA-2048.

## Example

The following code uses the `OpenSSL` library to encrypt some secret data. When you create a cipher using `OpenSSL` you must specify the encryption algorithm to use. The first example uses DES, which is an older algorithm that is now considered weak. The second example uses AES, which is a stronger modern algorithm.

```ruby
require 'openssl'

class Encryptor
  attr_accessor :secret_key

  def encrypt_message_weak(message)
    cipher = OpenSSL::Cipher.new('des') # BAD: weak encryption
    cipher.encrypt
    cipher.key = secret_key
    cipher.update(message)
    cipher.final
  end

  def encrypt_message_strong(message)
    cipher = OpenSSL::Cipher::AES128.new # GOOD: strong encryption
    cipher.encrypt
    cipher.key = secret_key
    cipher.update(message)
    cipher.final
  end
end
```

## References

- NIST, FIPS 140 Annex a: [Approved Security Functions](https://csrc.nist.gov/publications/fips/fips140-2/fips1402annexa.pdf).
- NIST, SP 800-131A: [Transitions: Recommendation for Transitioning the Use of Cryptographic Algorithms and Key Lengths](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-131Ar1.pdf).
- OWASP: [Rule - Use strong approved cryptographic algorithms](https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html#rule---use-strong-approved-authenticated-encryption).
