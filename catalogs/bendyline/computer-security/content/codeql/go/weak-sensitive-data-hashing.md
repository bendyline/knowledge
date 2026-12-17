---
id: "codeql-go-weak-sensitive-data-hashing"
title: "Use of a broken or weak cryptographic hashing algorithm on sensitive data (Go)"
aliases:
  - "go/weak-sensitive-data-hashing"
  - "CWE-327"
  - "CWE-328"
  - "CWE-916"
codeql:
  id: "go/weak-sensitive-data-hashing"
  language: "go"
  kind: "path-problem"
  severity: "warning"
  securitySeverity: 7.5
  precision: "high"
  cwes:
    - "CWE-327"
    - "CWE-328"
    - "CWE-916"
---

# Use of a broken or weak cryptographic hashing algorithm on sensitive data

Using broken or weak cryptographic hashing algorithms can compromise security.

| Field | Value |
| --- | --- |
| Query | `go/weak-sensitive-data-hashing` |
| Language | Go |
| Kind | path-problem |
| Severity | warning |
| Security severity (CVSS-style) | 7.5 |
| Precision | high |
| Weaknesses | [CWE-327](https://cwe.mitre.org/data/definitions/327.html), [CWE-328](https://cwe.mitre.org/data/definitions/328.html), [CWE-916](https://cwe.mitre.org/data/definitions/916.html) |
| Tags | `security` |

## Overview

Using a broken or weak cryptographic hash function can leave data vulnerable, and should not be used in security related code.

A strong cryptographic hash function should be resistant to:

- pre-image attacks: if you know a hash value `h(x)`, you should not be able to easily find the input `x`.
- collision attacks: if you know a hash value `h(x)`, you should not be able to easily find a different input `y` with the same hash value `h(x) = h(y)`.

In cases with a limited input space, such as for passwords, the hash function also needs to be computationally expensive to be resistant to brute-force attacks. Passwords should also have an unique salt applied before hashing, but that is not considered by this query.

As an example, both MD5 and SHA-1 are known to be vulnerable to collision attacks.

Since it's OK to use a weak cryptographic hash function in a non-security context, this query only alerts when these are used to hash sensitive data (such as passwords, certificates, usernames).

Use of broken or weak cryptographic algorithms that are not hashing algorithms, is handled by the `rb/weak-cryptographic-algorithm` query.

## Recommendation

Ensure that you use a strong, modern cryptographic hash function:

- such as Argon2, scrypt, bcrypt, or PBKDF2 for passwords and other data with limited input space.
- such as SHA-2, or SHA-3 in other cases.

## Example

The following example shows two functions for checking whether the hash of a secret matches a known value. The first function uses SHA-1 that is known to be vulnerable to collision attacks. The second function uses SHA-256 that is a strong cryptographic hashing function.

```go
package main

import (
	"crypto/sha1"
	"crypto/sha256"
	"slices"
)

func SecretMatchesKnownHashBad(secret []byte, known_hash []byte) bool {
	// BAD, SHA1 is a weak crypto algorithm and secret is sensitive data
	h := sha1.New()
	return slices.Equal(h.Sum(secret), known_hash)
}

func SecretMatchesKnownHashGood(secret []byte, known_hash []byte) bool {
	// GOOD, SHA256 is a strong hashing algorithm
	h := sha256.New()
	return slices.Equal(h.Sum(secret), known_hash)
}
```

## Example

The following example shows two functions for hashing passwords. The first example uses SHA-256 to hash passwords. Although SHA-256 is a strong cryptographic hash function, it is not suitable for password hashing since it is not computationally expensive. The second function uses PBKDF2, which is a strong password hashing algorithm.

```go
package main

import (
	"crypto/pbkdf2"
	"crypto/rand"
	"crypto/sha256"
	"crypto/sha512"
)

func GetPasswordHashBad(password string) [32]byte {
	// BAD, SHA256 is a strong hashing algorithm but it is not computationally expensive
	return sha256.Sum256([]byte(password))
}

func GetPasswordHashGood(password string) []byte {
	// GOOD, PBKDF2 is a strong hashing algorithm and it is computationally expensive
	salt := make([]byte, 16)
	rand.Read(salt)
	key, _ := pbkdf2.Key(sha512.New, password, salt, 4096, 32)
	return key
}
```

## References

- OWASP: [Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)
