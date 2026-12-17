---
id: "codeql-js-exposure-of-private-files"
title: "Exposure of private files (JavaScript and TypeScript)"
aliases:
  - "js/exposure-of-private-files"
  - "CWE-200"
  - "CWE-219"
  - "CWE-548"
codeql:
  id: "js/exposure-of-private-files"
  language: "javascript"
  kind: "problem"
  severity: "warning"
  securitySeverity: 6.5
  precision: "high"
  cwes:
    - "CWE-200"
    - "CWE-219"
    - "CWE-548"
---

# Exposure of private files

Exposing a node_modules folder, or the project folder to the public, can cause exposure of private information.

| Field | Value |
| --- | --- |
| Query | `js/exposure-of-private-files` |
| Language | JavaScript and TypeScript |
| Kind | problem |
| Severity | warning |
| Security severity (CVSS-style) | 6.5 |
| Precision | high |
| Weaknesses | [CWE-200](https://cwe.mitre.org/data/definitions/200.html), [CWE-219](https://cwe.mitre.org/data/definitions/219.html), [CWE-548](https://cwe.mitre.org/data/definitions/548.html) |
| Tags | `security` |

## Overview

Libraries like `express` provide easy methods for serving entire directories of static files from a web server. However, using these can sometimes lead to accidental information exposure. If for example the `node_modules` folder is served, then an attacker can access the `_where` field from a `package.json` file, which gives access to the absolute path of the file.

## Recommendation

Limit which folders of static files are served from a web server.

## Example

In the example below, all the files from the `node_modules` are served. This allows clients to easily access all the files inside that folder, which includes potentially private information inside `package.json` files.

```javascript
var express = require('express');

var app = express();

app.use('/node_modules', express.static(path.resolve(__dirname, '../node_modules')));
```

The issue has been fixed below by only serving specific folders within the `node_modules` folder.

```javascript
var express = require('express');

var app = express();

app.use("jquery", express.static('./node_modules/jquery/dist'));
app.use("bootstrap", express.static('./node_modules/bootstrap/dist'));
```

## References

- OWASP: [Sensitive Data Exposure](https://www.owasp.org/index.php/Top_10-2017_A3-Sensitive_Data_Exposure).
