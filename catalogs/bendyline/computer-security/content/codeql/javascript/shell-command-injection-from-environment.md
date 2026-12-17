---
id: "codeql-js-shell-command-injection-from-environment"
title: "Shell command built from environment values (JavaScript and TypeScript)"
aliases:
  - "js/shell-command-injection-from-environment"
  - "CWE-78"
  - "CWE-88"
codeql:
  id: "js/shell-command-injection-from-environment"
  language: "javascript"
  kind: "path-problem"
  severity: "warning"
  securitySeverity: 6.3
  precision: "high"
  cwes:
    - "CWE-78"
    - "CWE-88"
---

# Shell command built from environment values

Building a shell command string with values from the enclosing environment may cause subtle bugs or vulnerabilities.

| Field | Value |
| --- | --- |
| Query | `js/shell-command-injection-from-environment` |
| Language | JavaScript and TypeScript |
| Kind | path-problem |
| Severity | warning |
| Security severity (CVSS-style) | 6.3 |
| Precision | high |
| Weaknesses | [CWE-78](https://cwe.mitre.org/data/definitions/78.html), [CWE-88](https://cwe.mitre.org/data/definitions/88.html) |
| Tags | `correctness`, `security` |

## Overview

Dynamically constructing a shell command with values from the local environment, such as file paths, may inadvertently change the meaning of the shell command. Such changes can occur when an environment value contains characters that the shell interprets in a special way, for instance quotes and spaces. This can result in the shell command misbehaving, or even allowing a malicious user to execute arbitrary commands on the system.

## Recommendation

If possible, use hard-coded string literals to specify the shell command to run, and provide the dynamic arguments to the shell command separately to avoid interpretation by the shell.

Alternatively, if the shell command must be constructed dynamically, then add code to ensure that special characters in environment values do not alter the shell command unexpectedly.

## Example

The following example shows a dynamically constructed shell command that recursively removes a temporary directory that is located next to the currently executing JavaScript file. Such utilities are often found in custom build scripts.

```javascript
var cp = require("child_process"),
  path = require("path");
function cleanupTemp() {
  let cmd = "rm -rf " + path.join(__dirname, "temp");
  cp.execSync(cmd); // BAD
}
```

The shell command will, however, fail to work as intended if the absolute path of the script's directory contains spaces. In that case, the shell command will interpret the absolute path as multiple paths, instead of a single path.

For instance, if the absolute path of the temporary directory is `/home/username/important project/temp`, then the shell command will recursively delete `/home/username/important` and `project/temp`, where the latter path gets resolved relative to the working directory of the JavaScript process.

Even worse, although less likely, a malicious user could provide the path `/home/username/; cat /etc/passwd #/important project/temp` in order to execute the command `cat /etc/passwd`.

To avoid such potentially catastrophic behaviors, provide the directory as an argument that does not get interpreted by a shell:

```javascript
var cp = require("child_process"),
  path = require("path");
function cleanupTemp() {
  let cmd = "rm",
    args = ["-rf", path.join(__dirname, "temp")];
  cp.execFileSync(cmd, args); // GOOD
}
```

## References

- OWASP: [Command Injection](https://community.owasp.org/attacks/Command_Injection).
