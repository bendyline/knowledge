---
id: "codeql-actions-unmasked-secret-exposure"
title: "Unmasked Secret Exposure (GitHub Actions)"
aliases:
  - "actions/unmasked-secret-exposure"
  - "CWE-312"
codeql:
  id: "actions/unmasked-secret-exposure"
  language: "actions"
  kind: "problem"
  severity: "error"
  securitySeverity: 9
  precision: "high"
  cwes:
    - "CWE-312"
---

# Unmasked Secret Exposure

Secrets derived from other secrets are not masked by the workflow runner.

| Field | Value |
| --- | --- |
| Query | `actions/unmasked-secret-exposure` |
| Language | GitHub Actions |
| Kind | problem |
| Severity | error |
| Security severity (CVSS-style) | 9.0 |
| Precision | high |
| Weaknesses | [CWE-312](https://cwe.mitre.org/data/definitions/312.html) |
| Tags | `actions`, `security` |

## Overview

Secrets derived from other secrets are not known to the workflow runner, and therefore are not masked unless explicitly registered.

## Recommendation

Avoid defining non-plain secrets. For example, do not define a new secret containing a JSON object and then read properties out of it from the workflow, since these read values will not be masked by the workflow runner.

## Example

### Incorrect Usage

```yaml
- env:
    username: ${{ fromJson(secrets.AZURE_CREDENTIALS).clientId }}
    password: ${{ fromJson(secrets.AZURE_CREDENTIALS).clientSecret }}
  run: |
    echo "$username"
    echo "$password"
```

### Correct Usage

```yaml
- env:
    username: ${{ secrets.AZURE_CREDENTIALS_CLIENT_ID }}
    password: ${{ secrets.AZURE_CREDENTIALS_CLIENT_SECRET }}
  run: |
    echo "$username"
    echo "$password"
```

## References

- GitHub Docs: [Using secrets in GitHub Actions](https://docs.github.com/en/actions/security-for-github-actions/security-guides/using-secrets-in-github-actions#using-encrypted-secrets-in-a-workflow).
