---
id: "codeql-rust-cleartext-transmission"
title: "Cleartext transmission of sensitive information (Rust)"
aliases:
  - "rust/cleartext-transmission"
  - "CWE-319"
codeql:
  id: "rust/cleartext-transmission"
  language: "rust"
  kind: "path-problem"
  severity: "warning"
  securitySeverity: 7.5
  precision: "high"
  cwes:
    - "CWE-319"
---

# Cleartext transmission of sensitive information

Transmitting sensitive information across a network in cleartext can expose it to an attacker.

| Field | Value |
| --- | --- |
| Query | `rust/cleartext-transmission` |
| Language | Rust |
| Kind | path-problem |
| Severity | warning |
| Security severity (CVSS-style) | 7.5 |
| Precision | high |
| Weaknesses | [CWE-319](https://cwe.mitre.org/data/definitions/319.html) |
| Tags | `security` |

## Overview

Sensitive information that is transmitted without encryption may be accessible to an attacker.

## Recommendation

Ensure that sensitive information is always encrypted before being transmitted over the network. In general, decrypt sensitive information only at the point where it is necessary for it to be used in cleartext. Avoid transmitting sensitive information when it is not necessary to.

## Example

The following example shows three cases of transmitting information. In the 'BAD' case, the transmitted data is sensitive (a credit card number) and is included as cleartext in the URL. URLs are often logged or otherwise visible in cleartext, and should not contain sensitive information.

In the 'GOOD' cases, the data is either not sensitive, or is protected with encryption. When encryption is used, ensure that you select a secure modern encryption algorithm, and put suitable key management practices into place.

```rust
func getData() {
	// ...

	// GOOD: not sensitive information
	let body = reqwest::get("https://example.com/song/{faveSong}").await?.text().await?;

	// BAD: sensitive information sent in cleartext in the URL
	let body = reqwest::get(format!("https://example.com/card/{creditCardNo}")).await?.text().await?;

	// GOOD: encrypted sensitive information sent in the URL
	let encryptedPassword = encrypt(password, encryptionKey);
	let body = reqwest::get(format!("https://example.com/card/{creditCardNo}")).await?.text().await?;

	// ...
}
```

## References

- OWASP Top 10:2021: [A02:2021 - Cryptographic Failures](https://top10.owasp.org/2021/A02_2021-Cryptographic_Failures/index.html).
- OWASP: [Key Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Key_Management_Cheat_Sheet.html).
