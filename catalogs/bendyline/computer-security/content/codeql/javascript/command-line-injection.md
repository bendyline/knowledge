---
id: "codeql-js-command-line-injection"
title: "Uncontrolled command line (JavaScript and TypeScript)"
aliases:
  - "js/command-line-injection"
  - "CWE-78"
  - "CWE-88"
codeql:
  id: "js/command-line-injection"
  language: "javascript"
  kind: "path-problem"
  severity: "error"
  securitySeverity: 9.8
  precision: "high"
  cwes:
    - "CWE-78"
    - "CWE-88"
---

# Uncontrolled command line

Using externally controlled strings in a command line may allow a malicious user to change the meaning of the command.

| Field | Value |
| --- | --- |
| Query | `js/command-line-injection` |
| Language | JavaScript and TypeScript |
| Kind | path-problem |
| Severity | error |
| Security severity (CVSS-style) | 9.8 |
| Precision | high |
| Weaknesses | [CWE-78](https://cwe.mitre.org/data/definitions/78.html), [CWE-88](https://cwe.mitre.org/data/definitions/88.html) |
| Tags | `correctness`, `security` |

## Overview

Code that passes untrusted user input directly to `child_process.exec` or similar APIs that execute shell commands allows the user to execute malicious code.

## Recommendation

If possible, use APIs that don't run shell commands and that accept command arguments as an array of strings rather than a single concatenated string. This is both safer and more portable.

If given arguments as a single string, avoid simply splitting the string on whitespace. Arguments may contain quoted whitespace, causing them to split into multiple arguments. Use a library like `shell-quote` to parse the string into an array of arguments instead.

If this approach is not viable, then add code to verify that the user input string is safe before using it.

## Example

The following example shows code that extracts a filename from an HTTP query parameter that may contain untrusted data, and then embeds it into a shell command to count its lines without examining it first:

```javascript
var cp = require("child_process"),
    http = require('http'),
    url = require('url');

var server = http.createServer(function(req, res) {
    let file = url.parse(req.url, true).query.path;

    cp.execSync(`wc -l ${file}`); // BAD
});
```

A malicious user can take advantage of this code by executing arbitrary shell commands. For example, by providing a filename like `foo.txt; rm -rf .`, the user can first count the lines in `foo.txt` and subsequently delete all files in the current directory.

To avoid this catastrophic behavior, use an API such as `child_process.execFileSync` that does not spawn a shell by default:

```javascript
var cp = require("child_process"),
    http = require('http'),
    url = require('url');

var server = http.createServer(function(req, res) {
    let file = url.parse(req.url, true).query.path;

    cp.execFileSync('wc', ['-l', file]); // GOOD
});
```

If you want to allow the user to specify other options to `wc`, you can use a library like `shell-quote` to parse the user input into an array of arguments without risking command injection:

```javascript
var cp = require("child_process"),
    http = require('http'),
    url = require('url'),
    shellQuote = require('shell-quote');

var server = http.createServer(function(req, res) {
    let options = url.parse(req.url, true).query.options;

    cp.execFileSync('wc', shellQuote.parse(options)); // GOOD
});
```

Alternatively, the original example can be made safe by checking the filename against an allowlist of safe characters before using it:

```javascript
var cp = require("child_process"),
    http = require('http'),
    url = require('url');

var server = http.createServer(function(req, res) {
    let file = url.parse(req.url, true).query.path;

    // only allow safe characters in file name
    if (file.match(/^[\w\.\-\/]+$/)) {
        cp.execSync(`wc -l ${file}`); // GOOD
    }
});
```

## References

- OWASP: [Command Injection](https://community.owasp.org/attacks/Command_Injection).
- npm: [shell-quote](https://www.npmjs.com/package/shell-quote).
