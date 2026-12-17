---
id: "codeql-js-clear-text-logging"
title: "Clear-text logging of sensitive information (JavaScript and TypeScript)"
aliases:
  - "js/clear-text-logging"
  - "CWE-312"
  - "CWE-359"
  - "CWE-532"
codeql:
  id: "js/clear-text-logging"
  language: "javascript"
  kind: "path-problem"
  severity: "error"
  securitySeverity: 7.5
  precision: "high"
  cwes:
    - "CWE-312"
    - "CWE-359"
    - "CWE-532"
---

# Clear-text logging of sensitive information

Logging sensitive information without encryption or hashing can expose it to an attacker.

| Field | Value |
| --- | --- |
| Query | `js/clear-text-logging` |
| Language | JavaScript and TypeScript |
| Kind | path-problem |
| Severity | error |
| Security severity (CVSS-style) | 7.5 |
| Precision | high |
| Weaknesses | [CWE-312](https://cwe.mitre.org/data/definitions/312.html), [CWE-359](https://cwe.mitre.org/data/definitions/359.html), [CWE-532](https://cwe.mitre.org/data/definitions/532.html) |
| Tags | `security` |

## Overview

If sensitive data is written to a log entry it could be exposed to an attacker who gains access to the logs.

Potential attackers can obtain sensitive user data when the log output is displayed. Additionally that data may expose system information such as full path names, system information, and sometimes usernames and passwords.

## Recommendation

Sensitive data should not be logged.

## Example

In the example the entire process environment is logged using \`console.info\`. Regular users of the production deployed application should not have access to this much information about the environment configuration.

```javascript
// BAD: Logging cleartext sensitive data
console.info(`[INFO] Environment: ${JSON.stringify(process.env)}`);
```

In the second example the data that is logged is not sensitive.

```javascript
let not_sensitive_data = { a: 1, b : 2} 
// GOOD: it is fine to log data that is not sensitive
console.info(`[INFO] Some object contains: ${JSON.stringify(not_sensitive_data)}`);
```

## References

- OWASP: [Insertion of Sensitive Information into Log File](https://owasp.org/Top10/A09_2021-Security_Logging_and_Monitoring_Failures/).
