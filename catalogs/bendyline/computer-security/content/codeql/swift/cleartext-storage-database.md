---
id: "codeql-swift-cleartext-storage-database"
title: "Cleartext storage of sensitive information in a local database (Swift)"
aliases:
  - "swift/cleartext-storage-database"
  - "CWE-312"
codeql:
  id: "swift/cleartext-storage-database"
  language: "swift"
  kind: "path-problem"
  severity: "warning"
  securitySeverity: 7.5
  precision: "high"
  cwes:
    - "CWE-312"
---

# Cleartext storage of sensitive information in a local database

Storing sensitive information in a non-encrypted database can expose it to an attacker.

| Field | Value |
| --- | --- |
| Query | `swift/cleartext-storage-database` |
| Language | Swift |
| Kind | path-problem |
| Severity | warning |
| Security severity (CVSS-style) | 7.5 |
| Precision | high |
| Weaknesses | [CWE-312](https://cwe.mitre.org/data/definitions/312.html) |
| Tags | `security` |

## Overview

Sensitive information that is stored unencrypted in a database is accessible to an attacker who gains access to that database. For example, the information could be accessed by any process or user in a rooted device, or exposed through another vulnerability.

## Recommendation

Either encrypt the entire database, or ensure that each piece of sensitive information is encrypted before being stored. In general, decrypt sensitive information only at the point where it is necessary for it to be used in cleartext. Avoid storing sensitive information at all if you do not need to keep it.

## Example

The following example shows three cases of storing information using the Core Data library. In the 'BAD' case, the data that is stored is sensitive (a credit card number) and is not encrypted. In the 'GOOD' cases, the data is either not sensitive, or is protected with encryption. When encryption is used, take care to select a secure modern encryption algorithm, and put suitable key management practices into place.

```swift
import CryptoKit

private func encrypt(_ text: String, _ encryptionKey: SymmetricKey) -> String {
	let sealedBox = try! AES.GCM.seal(Data(text.utf8), using: encryptionKey)
	return sealedBox.combined!.base64EncodedString()
}

func storeMyData(databaseObject : NSManagedObject, faveSong : String, creditCardNo : String, encryptionKey: SymmetricKey) {
	// ...

	// GOOD: not sensitive information
	databaseObject.setValue(faveSong, forKey: "myFaveSong")

	// BAD: sensitive information saved in cleartext
	databaseObject.setValue(creditCardNo, forKey: "myCreditCardNo")

	// GOOD: encrypted sensitive information saved
	databaseObject.setValue(encrypt(creditCardNo, encryptionKey), forKey: "myCreditCardNo")

	// ...
}
```

## References

- OWASP Top 10:2021: [A02:2021 - Cryptographic Failures](https://top10.owasp.org/2021/A02_2021-Cryptographic_Failures/index.html).
- OWASP: [Key Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Key_Management_Cheat_Sheet.html).
