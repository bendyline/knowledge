---
id: "codeql-actions-vulnerable-action"
title: "Use of a known vulnerable action (GitHub Actions)"
aliases:
  - "actions/vulnerable-action"
  - "CWE-1395"
codeql:
  id: "actions/vulnerable-action"
  language: "actions"
  kind: "problem"
  severity: "error"
  securitySeverity: 7.5
  precision: "high"
  cwes:
    - "CWE-1395"
---

# Use of a known vulnerable action

The workflow is using an action with known vulnerabilities.

| Field | Value |
| --- | --- |
| Query | `actions/vulnerable-action` |
| Language | GitHub Actions |
| Kind | problem |
| Severity | error |
| Security severity (CVSS-style) | 7.5 |
| Precision | high |
| Weaknesses | [CWE-1395](https://cwe.mitre.org/data/definitions/1395.html) |
| Tags | `actions`, `security` |

## Overview

The security of the workflow and the repository could be compromised by GitHub Actions workflows that utilize GitHub Actions with known vulnerabilities.

## Recommendation

Either remove the component from the workflow or upgrade it to a version that is not vulnerable.

## References

- GitHub Docs: [Keeping your actions up to date with Dependabot](https://docs.github.com/en/code-security/dependabot/working-with-dependabot/keeping-your-actions-up-to-date-with-dependabot).
