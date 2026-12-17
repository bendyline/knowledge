---
id: "codeql-actions-secrets-in-artifacts"
title: "Storage of sensitive information in GitHub Actions artifact (GitHub Actions)"
aliases:
  - "actions/secrets-in-artifacts"
  - "CWE-312"
codeql:
  id: "actions/secrets-in-artifacts"
  language: "actions"
  kind: "problem"
  severity: "error"
  securitySeverity: 7.5
  precision: "high"
  cwes:
    - "CWE-312"
---

# Storage of sensitive information in GitHub Actions artifact

Including sensitive information in a GitHub Actions artifact can expose it to an attacker.

| Field | Value |
| --- | --- |
| Query | `actions/secrets-in-artifacts` |
| Language | GitHub Actions |
| Kind | problem |
| Severity | error |
| Security severity (CVSS-style) | 7.5 |
| Precision | high |
| Weaknesses | [CWE-312](https://cwe.mitre.org/data/definitions/312.html) |
| Tags | `actions`, `security` |

## Overview

Sensitive information included in a GitHub Actions artifact can allow an attacker to access the sensitive information if the artifact is published.

## Recommendation

Only store information that is meant to be publicly available in a GitHub Actions artifact.

## Example

### Incorrect Usage

The following example uses `actions/checkout` to checkout code which stores the GITHUB_TOKEN in the \`.git/config\` file and then stores the contents of the \`.git\` repository into the artifact:

```yaml
name: secrets-in-artifacts
on:
  pull_request:
jobs:
  a-job: # VULNERABLE
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: "Upload artifact"
        uses: actions/upload-artifact@1746f4ab65b179e0ea60a494b83293b640dd5bba # v4.3.2
        with:
          name: file
          path: .
```

### Correct Usage

The issue has been fixed below, where the `actions/upload-artifact` uses a version (v4+) which does not include hidden files or directories into the artifact.

```yaml
name: secrets-in-artifacts
on:
  pull_request:
jobs:
  a-job: # NOT VULNERABLE
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: "Upload artifact"
        uses: actions/upload-artifact@v4
        with:
          name: file
          path: .
```
