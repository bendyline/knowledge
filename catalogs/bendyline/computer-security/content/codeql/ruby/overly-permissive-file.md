---
id: "codeql-rb-overly-permissive-file"
title: "Overly permissive file permissions (Ruby)"
aliases:
  - "rb/overly-permissive-file"
  - "CWE-732"
codeql:
  id: "rb/overly-permissive-file"
  language: "ruby"
  kind: "path-problem"
  severity: "warning"
  securitySeverity: 7.8
  precision: "low"
  cwes:
    - "CWE-732"
---

# Overly permissive file permissions

Allowing files to be readable or writable by users other than the owner may allow sensitive information to be accessed.

| Field | Value |
| --- | --- |
| Query | `rb/overly-permissive-file` |
| Language | Ruby |
| Kind | path-problem |
| Severity | warning |
| Security severity (CVSS-style) | 7.8 |
| Precision | low |
| Weaknesses | [CWE-732](https://cwe.mitre.org/data/definitions/732.html) |
| Tags | `security` |

## Overview

When creating a file, POSIX systems allow permissions to be specified for owner, group and others separately. Permissions should be kept as strict as possible, preventing access to the files contents by other users.

## Recommendation

Restrict the file permissions of files to prevent any but the owner being able to read or write to that file

## References

- Wikipedia: [File system permissions](https://en.wikipedia.org/wiki/File_system_permissions).
