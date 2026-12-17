---
id: "codeql-js-unnecessary-use-of-cat"
title: "Unnecessary use of `cat` process (JavaScript and TypeScript)"
aliases:
  - "js/unnecessary-use-of-cat"
  - "CWE-78"
codeql:
  id: "js/unnecessary-use-of-cat"
  language: "javascript"
  kind: "problem"
  severity: "error"
  securitySeverity: 6.3
  precision: "high"
  cwes:
    - "CWE-78"
---

# Unnecessary use of \`cat\` process

Using the  \`cat\` process to read a file is unnecessarily complex, inefficient, unportable, and can lead to subtle bugs, or even security vulnerabilities.

| Field | Value |
| --- | --- |
| Query | `js/unnecessary-use-of-cat` |
| Language | JavaScript and TypeScript |
| Kind | problem |
| Severity | error |
| Security severity (CVSS-style) | 6.3 |
| Precision | high |
| Weaknesses | [CWE-78](https://cwe.mitre.org/data/definitions/78.html) |
| Tags | `correctness`, `security`, `maintainability` |

## Overview

Using the unix command `cat` only to read a file is an unnecessarily complex way to achieve something that can be done in a simpler and safer manner using the Node.js `fs.readFile` API.

The use of `cat` for simple file reads leads to code that is unportable, inefficient, complex, and can lead to subtle bugs or even security vulnerabilities.

## Recommendation

Use `fs.readFile` or `fs.readFileSync` to read files from the file system.

## Example

The following example shows code that reads a file using `cat`:

```javascript
var child_process = require('child_process');

module.exports = function (name) {
    return child_process.execSync("cat " + name).toString();
};
```

The code in the example will break if the input `name` contains special characters (including space). Additionally, it does not work on Windows and if the input is user-controlled, a command injection attack can happen.

The `fs.readFile` API should be used to avoid these potential issues:

```javascript
var fs = require('fs');

module.exports = function (name) {
    return fs.readFileSync(name).toString();
};
```

## References

- OWASP: [Command Injection](https://community.owasp.org/attacks/Command_Injection).
- Node.js: [File System API](https://nodejs.org/api/fs.html).
- [The Useless Use of Cat Award](https://porkmail.org/era/unix/award.html#cat).
