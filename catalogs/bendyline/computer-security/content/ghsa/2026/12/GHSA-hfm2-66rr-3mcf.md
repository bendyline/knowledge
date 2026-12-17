---
id: "ghsa-hfm2-66rr-3mcf"
title: "GHSA-hfm2-66rr-3mcf: JWTKit: Unauthenticated denial of service when parsing malicious JWT headers"
aliases:
  - "GHSA-hfm2-66rr-3mcf"
  - "CVE-2026-142550"
order: 79738797
ghsa:
  id: "GHSA-hfm2-66rr-3mcf"
  severity: "HIGH"
  published: "2026-12-02T22:08:55Z"
  modified: "2026-12-02T22:08:55Z"
  ecosystems:
    - "SwiftURL"
  packages:
    - "github.com/vapor/jwt-kit"
  cwes:
    - "CWE-681"
---

# GHSA-hfm2-66rr-3mcf: JWTKit: Unauthenticated denial of service when parsing malicious JWT headers

| Field | Value |
| --- | --- |
| Advisory | GHSA-hfm2-66rr-3mcf |
| Aliases | CVE-2026-142550 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-681](https://cwe.mitre.org/data/definitions/681.html) |
| Published | 2026-12-02T22:08:55Z |
| Modified | 2026-12-02T22:08:55Z |
| Reviewed by GitHub | 2026-12-02T22:08:55Z |
| Published by NVD | 2026-12-02T21:18:16Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| SwiftURL | github.com/vapor/jwt-kit | introduced 0, fixed 5.8.0 | \<= 5.7.1 |

## Details

##### Summary
JWTKit can crash while parsing a JWT header containing an extremely large integer value.

When decoding header fields, the library parses JSON numbers as Double and converts integral values to Int without checking whether the value fits into the valid Int range. A header containing a value such as 1e300 causes a Swift runtime trap.

Because JWT headers are parsed before signature verification, an attacker can crash the application by sending a specially crafted JWT without requiring a valid signature.

##### Details
`JWTKeyCollection.verify()` parses the JWT header before selecting a signer and verifying the token signature.

The header is decoded by `JWTParser.parseHeader()`, which deserializes the JSON into JWTHeader. During this process, `JWTHeaderField.init(from:)` decodes JSON numbers as Double and converts integral values to Int without validating that they fit within the representable Int range:

```
let doubleValue = try container.decode(Double.self)
if doubleValue.truncatingRemainder(dividingBy: 1) == 0 {
    self = .int(Int(doubleValue))
}
```

An attacker can supply an extremely large integral value (for example, 1e300), causing the Int(doubleValue) conversion to trigger a Swift runtime trap. Because this occurs while parsing the JWT header, the application crashes before signature verification.

Affected code:

* Sources/JWTKit/JWTKeyCollection.swift (verify() - parseHeader())
* Sources/JWTKit/JWTParser.swift (parseHeader())
* Sources/JWTKit/JWTHeaderField.swift (JWTHeaderField.init(from:) unchecked Double - Int conversion)

##### PoC

The following code reproduces the issue through the public JWT verification API:

```
import JWTKit

let keys = JWTKeyCollection()
let token = """
eyJhbGciOiJIUzI1NiIsIngiOjFlMzAwfQ.eyJzdWIiOiIxMjMifQ.invalid
"""

do {
    struct Payload: JWTPayload {
        let sub: String

        func verify(using algorithm: some JWTAlgorithm) async throws {}
    }

    _ = try await keys.verify(token, as: Payload.self)

    print("Unexpected success")
} catch {
    print("JWT error:", error)
}
```
Result:

`Fatal error: Double value cannot be converted to Int because the result would be greater than Int.max`

Example stack trace:

```
JWTHeaderField.init(from:)
JWTParser.parseHeader(_:)
JWTKeyCollection.verify(_:as:)
```
Processing a JWT containing this header causes the application to crash while parsing the header, before the signature is verified.

##### Impact
A remote unauthenticated attacker can cause a **denial of service** by sending a specially crafted JWT. **No valid signature or knowledge of the signing key is required** because the crash occurs before signature verification.

##### Recommendations

Validate numeric values before converting Double to Int in `JWTHeaderField.init(from:)`.

The conversion should only be performed when the value is finite and within the valid Int range. Values outside this range should result in a decoding error instead of triggering a runtime trap.

Alternatively, decode JSON integer values directly as Int first and only use Double for non-integer numeric values to avoid unsafe floating-point conversions. This ensures malformed JWT headers are rejected safely before signature verification.

## References

- WEB: <https://github.com/vapor/jwt-kit/security/advisories/GHSA-hfm2-66rr-3mcf>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-142550>
- WEB: <https://github.com/vapor/jwt-kit/commit/a87b6f52efa0bf47f4925d52380e4f2d8346c003>
- PACKAGE: <https://github.com/vapor/jwt-kit>
- WEB: <https://github.com/vapor/jwt-kit/releases/tag/5.8.0>
