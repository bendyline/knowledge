---
id: "codeql-go-hardcoded-credentials"
title: "Hard-coded credentials (Go)"
aliases:
  - "go/hardcoded-credentials"
  - "CWE-259"
  - "CWE-321"
  - "CWE-798"
codeql:
  id: "go/hardcoded-credentials"
  language: "go"
  kind: "problem"
  severity: "warning"
  securitySeverity: 9.8
  precision: "low"
  cwes:
    - "CWE-259"
    - "CWE-321"
    - "CWE-798"
---

# Hard-coded credentials

Hard-coding credentials in source code may enable an attacker to gain unauthorized access.

| Field | Value |
| --- | --- |
| Query | `go/hardcoded-credentials` |
| Language | Go |
| Kind | problem |
| Severity | warning |
| Security severity (CVSS-style) | 9.8 |
| Precision | low |
| Weaknesses | [CWE-259](https://cwe.mitre.org/data/definitions/259.html), [CWE-321](https://cwe.mitre.org/data/definitions/321.html), [CWE-798](https://cwe.mitre.org/data/definitions/798.html) |
| Tags | `security` |

## Overview

Including unencrypted hard-coded authentication credentials in source code is dangerous because the credentials may be easily discovered. For example, the code may be open source, or it may be leaked or accidentally revealed, making the credentials visible to an attacker. This, in turn, might enable them to gain unauthorized access, or to obtain privileged information.

## Recommendation

Remove hard-coded credentials, such as user names, passwords and certificates, from source code. Instead, place them in configuration files, environment variables or other data stores if necessary. If possible, store configuration files including credential data separately from the source code, in a secure location with restricted access.

## Example

The following code example connects to a Postgres database using the `lib/pq` package and hard-codes user name and password:

```go
package main

import (
	"database/sql"
	"fmt"

	_ "github.com/lib/pq"
)

const (
	user     = "dbuser"
	password = "s3cretp4ssword"
)

func connect() *sql.DB {
	connStr := fmt.Sprintf("postgres://%s:%s@localhost/pqgotest", user, password)
	db, err := sql.Open("postgres", connStr)
	if err != nil {
		return nil
	}
	return db
}
```

Instead, user name and password can be supplied through the environment variables `PGUSER` and `PGPASSWORD`, which can be set externally without hard-coding credentials in the source code.

## References

- OWASP: [Use of hard-coded password](https://www.owasp.org/index.php/Use_of_hard-coded_password).
