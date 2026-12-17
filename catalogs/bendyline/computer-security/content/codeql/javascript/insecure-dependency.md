---
id: "codeql-js-insecure-dependency"
title: "Dependency download using unencrypted communication channel (JavaScript and TypeScript)"
aliases:
  - "js/insecure-dependency"
  - "CWE-300"
  - "CWE-319"
  - "CWE-494"
  - "CWE-829"
codeql:
  id: "js/insecure-dependency"
  language: "javascript"
  kind: "problem"
  severity: "warning"
  securitySeverity: 8.1
  precision: "high"
  cwes:
    - "CWE-300"
    - "CWE-319"
    - "CWE-494"
    - "CWE-829"
---

# Dependency download using unencrypted communication channel

Using unencrypted protocols to fetch dependencies can leave an application open to man-in-the-middle attacks.

| Field | Value |
| --- | --- |
| Query | `js/insecure-dependency` |
| Language | JavaScript and TypeScript |
| Kind | problem |
| Severity | warning |
| Security severity (CVSS-style) | 8.1 |
| Precision | high |
| Weaknesses | [CWE-300](https://cwe.mitre.org/data/definitions/300.html), [CWE-319](https://cwe.mitre.org/data/definitions/319.html), [CWE-494](https://cwe.mitre.org/data/definitions/494.html), [CWE-829](https://cwe.mitre.org/data/definitions/829.html) |
| Tags | `security` |

## Overview

Using an insecure protocol like HTTP or FTP to download build dependencies makes the build process vulnerable to a man-in-the-middle (MITM) attack.

This can allow attackers to inject malicious code into the downloaded dependencies, and thereby infect the build artifacts and execute arbitrary code on the machine building the artifacts.

## Recommendation

Always use a secure protocol, such as HTTPS or SFTP, when downloading artifacts from an URL.

## Example

The below example shows a `package.json` file that downloads a dependency using the insecure HTTP protocol.

```json
{
  "name": "example-project",
  "dependencies": {
    "unencrypted": "http://example.org/foo/tarball/release/0.0.1",
    "lodash": "^4.0.0"
  }
}
```

The fix is to change the protocol to HTTPS.

```json
{
  "name": "example-project",
  "dependencies": {
    "unencrypted": "https://example.org/foo/tarball/release/0.0.1",
    "lodash": "^4.0.0"
  }
}
```

## References

- Jonathan Leitschuh: [Want to take over the Java ecosystem? All you need is a MITM!](https://infosecwriteups.com/want-to-take-over-the-java-ecosystem-all-you-need-is-a-mitm-1fc329d898fb)
- Max Veytsman: [How to take over the computer of any Java (or Closure or Scala) Developer.](https://max.computer/blog/how-to-take-over-the-computer-of-any-java-or-clojure-or-scala-developer/)
- Wikipedia: [Supply chain attack.](https://en.wikipedia.org/wiki/Supply_chain_attack)
- Wikipedia: [Man-in-the-middle attack.](https://en.wikipedia.org/wiki/Man-in-the-middle_attack)
