---
id: "codeql-go-html-template-escaping-bypass-xss"
title: "Cross-site scripting via HTML template escaping bypass (Go)"
aliases:
  - "go/html-template-escaping-bypass-xss"
  - "CWE-79"
  - "CWE-116"
codeql:
  id: "go/html-template-escaping-bypass-xss"
  language: "go"
  kind: "path-problem"
  severity: "error"
  securitySeverity: 7.8
  precision: "high"
  cwes:
    - "CWE-79"
    - "CWE-116"
---

# Cross-site scripting via HTML template escaping bypass

Converting user input to a special type that avoids escaping when fed into an HTML template allows for a cross-site scripting vulnerability.

| Field | Value |
| --- | --- |
| Query | `go/html-template-escaping-bypass-xss` |
| Language | Go |
| Kind | path-problem |
| Severity | error |
| Security severity (CVSS-style) | 7.8 |
| Precision | high |
| Weaknesses | [CWE-79](https://cwe.mitre.org/data/definitions/79.html), [CWE-116](https://cwe.mitre.org/data/definitions/116.html) |
| Tags | `security` |

## Overview

In Go, the `html/template` package has a few special types (`HTML`, `HTMLAttr`, `JS`, `JSStr`, `CSS`, `Srcset`, and `URL`) that allow values to be rendered as-is in the template, avoiding the escaping that all the other strings go through.

Using them on user-provided values allows for a cross-site scripting vulnerability.

## Recommendation

Make sure to never use those types on untrusted content.

## Example

In the first example you can see the special types and how they are used in a template:

```go
package main

import (
	"html/template"
	"net/http"
)

func bad(w http.ResponseWriter, r *http.Request) {
	r.ParseForm()
	username := r.Form.Get("username")
	tmpl, _ := template.New("test").Parse(`<b>Hi {{.}}</b>`)
	tmpl.Execute(w, template.HTML(username))
}
```

To avoid XSS, all user input should be a normal string type.

```go
package main

import (
	"html/template"
	"net/http"
)

func good(w http.ResponseWriter, r *http.Request) {
	r.ParseForm()
	username := r.Form.Get("username")
	tmpl, _ := template.New("test").Parse(`<b>Hi {{.}}</b>`)
	tmpl.Execute(w, username)
}
```
