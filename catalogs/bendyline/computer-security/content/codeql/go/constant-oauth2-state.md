---
id: "codeql-go-constant-oauth2-state"
title: "Use of constant `state` value in OAuth 2.0 URL (Go)"
aliases:
  - "go/constant-oauth2-state"
  - "CWE-352"
codeql:
  id: "go/constant-oauth2-state"
  language: "go"
  kind: "path-problem"
  severity: "error"
  securitySeverity: 8.8
  precision: "high"
  cwes:
    - "CWE-352"
---

# Use of constant \`state\` value in OAuth 2.0 URL

Using a constant value for the \`state\` in the OAuth 2.0 URL makes the application susceptible to CSRF attacks.

| Field | Value |
| --- | --- |
| Query | `go/constant-oauth2-state` |
| Language | Go |
| Kind | path-problem |
| Severity | error |
| Security severity (CVSS-style) | 8.8 |
| Precision | high |
| Weaknesses | [CWE-352](https://cwe.mitre.org/data/definitions/352.html) |
| Tags | `security` |

## Overview

OAuth 2.0 clients must implement CSRF protection for the redirection URI, which is typically accomplished by including a "state" value that binds the request to the user's authenticated state. The Go OAuth 2.0 library allows you to specify a "state" value which is then included in the auth code URL. That state is then provided back by the remote authentication server in the redirect callback, from where it must be validated. Failure to do so makes the client susceptible to an CSRF attack.

## Recommendation

Always include a unique, non-guessable `state` value (provided to the call to `AuthCodeURL` function) that is also bound to the user's authenticated state with each authentication request, and then validated in the redirect callback.

## Example

The first example shows you the use of a constant state (bad).

```go
package main

import (
	"golang.org/x/oauth2"
)

func main() {}

var stateStringVar = "state"

func badWithStringLiteralState() {
	conf := &oauth2.Config{
		ClientID:     "YOUR_CLIENT_ID",
		ClientSecret: "YOUR_CLIENT_SECRET",
		Scopes:       []string{"SCOPE1", "SCOPE2"},
		Endpoint: oauth2.Endpoint{
			AuthURL:  "https://provider.com/o/oauth2/auth",
			TokenURL: "https://provider.com/o/oauth2/token",
		},
	}

	url := conf.AuthCodeURL(stateStringVar)
	// ...
}
```

The second example shows a better implementation idea.

```go
package main

import (
	"crypto/rand"
	"encoding/base64"
	"net/http"

	"golang.org/x/oauth2"
)

func betterWithVariableStateReturned(w http.ResponseWriter) {
	conf := &oauth2.Config{
		ClientID:     "YOUR_CLIENT_ID",
		ClientSecret: "YOUR_CLIENT_SECRET",
		Scopes:       []string{"SCOPE1", "SCOPE2"},
		Endpoint: oauth2.Endpoint{
			AuthURL:  "https://provider.com/o/oauth2/auth",
			TokenURL: "https://provider.com/o/oauth2/token",
		},
	}

	state := generateStateOauthCookie(w)
	url := conf.AuthCodeURL(state)
	_ = url
	// ...
}
func generateStateOauthCookie(w http.ResponseWriter) string {
	b := make([]byte, 128)
	rand.Read(b)
	// TODO: save the state string to cookies or HTML storage,
	// and bind it to the authenticated status of the user.
	state := base64.URLEncoding.EncodeToString(b)

	return state
}
```

## References

- IETF: [The OAuth 2.0 Authorization Framework](https://tools.ietf.org/html/rfc6749#section-10.12)
- IETF: [OAuth 2.0 Security Best Current Practice](https://tools.ietf.org/html/draft-ietf-oauth-security-topics-15#section-2.1)
