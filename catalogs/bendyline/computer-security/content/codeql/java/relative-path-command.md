---
id: "codeql-java-relative-path-command"
title: "Executing a command with a relative path (Java and Kotlin)"
aliases:
  - "java/relative-path-command"
  - "CWE-78"
  - "CWE-88"
codeql:
  id: "java/relative-path-command"
  language: "java"
  kind: "problem"
  severity: "warning"
  securitySeverity: 5.4
  precision: "medium"
  cwes:
    - "CWE-78"
    - "CWE-88"
---

# Executing a command with a relative path

Executing a command with a relative path is vulnerable to malicious changes in the PATH environment variable.

| Field | Value |
| --- | --- |
| Query | `java/relative-path-command` |
| Language | Java and Kotlin |
| Kind | problem |
| Severity | warning |
| Security severity (CVSS-style) | 5.4 |
| Precision | medium |
| Weaknesses | [CWE-78](https://cwe.mitre.org/data/definitions/78.html), [CWE-88](https://cwe.mitre.org/data/definitions/88.html) |
| Tags | `security` |

## Overview

When a command is executed with a relative path, the runtime uses the PATH environment variable to find which executable to run. Therefore, any user who can change the PATH environment variable can cause the software to run a different, malicious executable.

## Recommendation

In most cases, simply use a command that has an absolute path instead of a relative path.

In some cases, the location of the executable might be different on different installations. In such cases, consider specifying the location of key executables with some form of configuration. When using this approach, be careful that the configuration system is not itself vulnerable to malicious modifications.

## Example

```java
class Test {
    public static void main(String[] args) {
        // BAD: relative path
        Runtime.getRuntime().exec("make");
        
        // GOOD: absolute path
        Runtime.getRuntime().exec("/usr/bin/make");

        // GOOD: build an absolute path from known values
        Runtime.getRuntime().exec(Paths.MAKE_PREFIX + "/bin/make");
    }
}
```

## References
