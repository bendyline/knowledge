---
id: "codeql-js-build-artifact-leak"
title: "Storage of sensitive information in build artifact (JavaScript and TypeScript)"
aliases:
  - "js/build-artifact-leak"
  - "CWE-312"
  - "CWE-315"
  - "CWE-359"
codeql:
  id: "js/build-artifact-leak"
  language: "javascript"
  kind: "path-problem"
  severity: "error"
  securitySeverity: 7.5
  precision: "high"
  cwes:
    - "CWE-312"
    - "CWE-315"
    - "CWE-359"
---

# Storage of sensitive information in build artifact

Including sensitive information in a build artifact can expose it to an attacker.

| Field | Value |
| --- | --- |
| Query | `js/build-artifact-leak` |
| Language | JavaScript and TypeScript |
| Kind | path-problem |
| Severity | error |
| Security severity (CVSS-style) | 7.5 |
| Precision | high |
| Weaknesses | [CWE-312](https://cwe.mitre.org/data/definitions/312.html), [CWE-315](https://cwe.mitre.org/data/definitions/315.html), [CWE-359](https://cwe.mitre.org/data/definitions/359.html) |
| Tags | `security` |

## Overview

Sensitive information included in a build artifact can allow an attacker to access the sensitive information if the artifact is published.

## Recommendation

Only store information that is meant to be publicly available in a build artifact.

## Example

The following example creates a `webpack` configuration that inserts all environment variables from the host into the build artifact:

```javascript
const webpack = require("webpack");

module.exports = [{
    plugins: [
        new webpack.DefinePlugin({
            "process.env": JSON.stringify(process.env)
        })
    ]
}];
```

The environment variables might include API keys or other sensitive information, and the build-system should instead insert only the environment variables that are supposed to be public.

The issue has been fixed below, where only the `DEBUG` environment variable is inserted into the artifact.

```javascript
const webpack = require("webpack");

module.exports = [{
    plugins: [
        new webpack.DefinePlugin({
            'process.env': JSON.stringify({ DEBUG: process.env.DEBUG })
        })
    ]
}];
```

## References

- webpack: [DefinePlugin API](https://webpack.js.org/plugins/define-plugin/).
