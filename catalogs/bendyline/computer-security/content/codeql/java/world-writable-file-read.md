---
id: "codeql-java-world-writable-file-read"
title: "Reading from a world writable file (Java and Kotlin)"
aliases:
  - "java/world-writable-file-read"
  - "CWE-732"
codeql:
  id: "java/world-writable-file-read"
  language: "java"
  kind: "problem"
  severity: "error"
  securitySeverity: 7.8
  precision: "high"
  cwes:
    - "CWE-732"
---

# Reading from a world writable file

Reading from a file which is set as world writable is dangerous because the file may be modified or removed by external actors.

| Field | Value |
| --- | --- |
| Query | `java/world-writable-file-read` |
| Language | Java and Kotlin |
| Kind | problem |
| Severity | error |
| Security severity (CVSS-style) | 7.8 |
| Precision | high |
| Weaknesses | [CWE-732](https://cwe.mitre.org/data/definitions/732.html) |
| Tags | `security` |

## Overview

Reading from a world-writable file is dangerous on a multi-user system because other users may be able to affect program execution by modifying or deleting the file.

## Recommendation

Do not make files explicitly world writable unless the file is intended to be written by multiple users on a multi-user system. In many cases, the file may only need to be writable for the current user.

For some file systems, there may be alternatives to setting the file to be world writable. For example, POSIX file systems support "groups" which may be used to ensure that only subset of all the users can write to the file. Access Control Lists (ACLs) are available for many operating system and file system combinations, and can provide fine-grained read and write support without resorting to world writable permissions.

## Example

In the following example, we are loading some configuration parameters from a file:

```java
private void readConfig(File configFile) {
  if (!configFile.exists()) {
    // Create an empty config file
    configFile.createNewFile();
    // Make the file writable for all
    configFile.setWritable(true, false);
  }
  // Now read the config
  loadConfig(configFile);
}
```

If the configuration file does not yet exist, an empty file is created. Creating an empty file can simplify the later code and is a convenience for the user. However, by setting the file to be world writable, we allow any user on the system to modify the configuration, not just the current user. If there may be untrusted users on the system, this is potentially dangerous.

## References

- SEI CERT Oracle Coding Standard for Java: [FIO01-J. Create files with appropriate access permissions](https://wiki.sei.cmu.edu/confluence/display/java/FIO01-J.+Create+files+with+appropriate+access+permissions).
