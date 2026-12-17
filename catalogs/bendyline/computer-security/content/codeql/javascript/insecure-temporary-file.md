---
id: "codeql-js-insecure-temporary-file"
title: "Insecure temporary file (JavaScript and TypeScript)"
aliases:
  - "js/insecure-temporary-file"
  - "CWE-377"
  - "CWE-378"
codeql:
  id: "js/insecure-temporary-file"
  language: "javascript"
  kind: "path-problem"
  severity: "warning"
  securitySeverity: 7
  precision: "medium"
  cwes:
    - "CWE-377"
    - "CWE-378"
---

# Insecure temporary file

Creating a temporary file that is accessible by other users can lead to information disclosure and sometimes remote code execution.

| Field | Value |
| --- | --- |
| Query | `js/insecure-temporary-file` |
| Language | JavaScript and TypeScript |
| Kind | path-problem |
| Severity | warning |
| Security severity (CVSS-style) | 7.0 |
| Precision | medium |
| Weaknesses | [CWE-377](https://cwe.mitre.org/data/definitions/377.html), [CWE-378](https://cwe.mitre.org/data/definitions/378.html) |
| Tags | `security` |

## Overview

Temporary files created in the operating system's temporary directory are by default accessible to other users. In some cases, this can lead to information exposure, or in the worst case, to remote code execution.

## Recommendation

Use a well-tested library like [tmp](https://www.npmjs.com/package/tmp) for creating temporary files. These libraries ensure both that the file is inaccessible to other users and that the file does not already exist.

## Example

The following example creates a temporary file in the operating system's temporary directory.

```javascript
const fs = require('fs');
const os = require('os');
const path = require('path');

const file = path.join(os.tmpdir(), "test-" + (new Date()).getTime() + ".txt");
fs.writeFileSync(file, "content");
```

The file created above is accessible to other users, and there is no guarantee that the file does not already exist.

The below example uses the [tmp](https://www.npmjs.com/package/tmp) library to securely create a temporary file.

```javascript
const fs = require('fs');
const tmp = require('tmp');

const file = tmp.fileSync().name;
fs.writeFileSync(file, "content");
```

## References

- Mitre.org: [CWE-377](https://cwe.mitre.org/data/definitions/377.html).
- NPM: [tmp](https://www.npmjs.com/package/tmp).
