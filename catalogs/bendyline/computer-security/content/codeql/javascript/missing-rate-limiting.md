---
id: "codeql-js-missing-rate-limiting"
title: "Missing rate limiting (JavaScript and TypeScript)"
aliases:
  - "js/missing-rate-limiting"
  - "CWE-770"
  - "CWE-307"
  - "CWE-400"
codeql:
  id: "js/missing-rate-limiting"
  language: "javascript"
  kind: "problem"
  severity: "warning"
  securitySeverity: 7.5
  precision: "high"
  cwes:
    - "CWE-770"
    - "CWE-307"
    - "CWE-400"
---

# Missing rate limiting

An HTTP request handler that performs expensive operations without restricting the rate at which operations can be carried out is vulnerable to denial-of-service attacks.

| Field | Value |
| --- | --- |
| Query | `js/missing-rate-limiting` |
| Language | JavaScript and TypeScript |
| Kind | problem |
| Severity | warning |
| Security severity (CVSS-style) | 7.5 |
| Precision | high |
| Weaknesses | [CWE-770](https://cwe.mitre.org/data/definitions/770.html), [CWE-307](https://cwe.mitre.org/data/definitions/307.html), [CWE-400](https://cwe.mitre.org/data/definitions/400.html) |
| Tags | `security` |

## Overview

HTTP request handlers should not perform expensive operations such as accessing the file system, executing an operating system command or interacting with a database without limiting the rate at which requests are accepted. Otherwise, the application becomes vulnerable to denial-of-service attacks where an attacker can cause the application to crash or become unresponsive by issuing a large number of requests at the same time.

## Recommendation

A rate-limiting middleware should be used to prevent such attacks.

## Example

The following example shows an Express application that serves static files without rate limiting:

```javascript
var express = require('express');
var app = express();

app.get('/:path', function(req, res) {
  let path = req.params.path;
  if (isValidPath(path))
    res.sendFile(path);
});
```

To prevent denial-of-service attacks, the `express-rate-limit` package can be used:

```javascript
var express = require('express');
var app = express();

// set up rate limiter: maximum of five requests per minute
var RateLimit = require('express-rate-limit');
var limiter = RateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // max 100 requests per windowMs
});

// apply rate limiter to all requests
app.use(limiter);

app.get('/:path', function(req, res) {
  let path = req.params.path;
  if (isValidPath(path))
    res.sendFile(path);
});
```

## References

- OWASP: [Denial of Service Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Denial_of_Service_Cheat_Sheet.html).
- Wikipedia: [Denial-of-service attack](https://en.wikipedia.org/wiki/Denial-of-service_attack).
- NPM: [express-rate-limit](https://www.npmjs.com/package/express-rate-limit).
