---
id: "codeql-actions-improper-access-control"
title: "Improper Access Control (GitHub Actions)"
aliases:
  - "actions/improper-access-control"
  - "CWE-285"
codeql:
  id: "actions/improper-access-control"
  language: "actions"
  kind: "problem"
  severity: "error"
  securitySeverity: 9.3
  precision: "high"
  cwes:
    - "CWE-285"
---

# Improper Access Control

The access control mechanism is not properly implemented, allowing untrusted code to be executed in a privileged context.

| Field | Value |
| --- | --- |
| Query | `actions/improper-access-control` |
| Language | GitHub Actions |
| Kind | problem |
| Severity | error |
| Security severity (CVSS-style) | 9.3 |
| Precision | high |
| Weaknesses | [CWE-285](https://cwe.mitre.org/data/definitions/285.html) |
| Tags | `actions`, `security` |

## Overview

Sometimes labels are used to approve GitHub Actions. An authorization check may not be properly implemented, allowing an attacker to mutate the code after it has been reviewed and approved by label.

## Recommendation

When using labels, make sure that the code cannot be modified after it has been reviewed and the label has been set.

## Example

### Incorrect Usage

The following example shows a job that requires the label `safe to test` to be set before running untrusted code. There are two problems with the code:

1. The workflow gets triggered on `synchronize` activity type and, therefore, it will get triggered every time there is a change in the Pull Request. An attacker can modify the code of the Pull Request after the code has been reviewed and the label has been set. The workflow will be triggered every time a new change is added to the Pull Request.
2. The workflow uses `ref: ${{ github.event.pull_request.head.ref }}` for checkout, which is a branch name of the Pull Request. There is a window of opportunity for the attacker to modify their branch after the Pull Request is labeled, but before the workflow starts and runs the checkout.

```yaml
on:
  pull_request_target:
    types: [opened, synchronize]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repo for OWNER TEST
        uses: actions/checkout@v3
        if: contains(github.event.pull_request.labels.*.name, 'safe to test')
        with:
          ref: ${{ github.event.pull_request.head.ref }}
      - run: ./cmd
```

### Correct Usage

Make sure that the workflow only gets triggered when the label is set and use an immutable commit (`github.event.pull_request.head.sha`) instead of a mutable reference.

```yaml
on:
  pull_request_target:
    types: [labeled]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repo for OWNER TEST
        uses: actions/checkout@v3
        if: contains(github.event.pull_request.labels.*.name, 'safe to test')
        with:
          ref: ${{ github.event.pull_request.head.sha}}
      - run: ./cmd
```

## References

- GitHub Docs: [Events that trigger workflows](https://docs.github.com/en/actions/writing-workflows/choosing-when-your-workflow-runs/events-that-trigger-workflows#pull_request_target).
