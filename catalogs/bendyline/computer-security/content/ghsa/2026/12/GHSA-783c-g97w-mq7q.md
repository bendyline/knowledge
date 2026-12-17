---
id: "ghsa-783c-g97w-mq7q"
title: "GHSA-783c-g97w-mq7q: d9 webhook flow error responses can expose sensitive data"
aliases:
  - "GHSA-783c-g97w-mq7q"
order: 79738791
ghsa:
  id: "GHSA-783c-g97w-mq7q"
  severity: "HIGH"
  published: "2026-12-08T23:16:34Z"
  modified: "2026-12-08T23:16:35Z"
  ecosystems:
    - "npm"
  packages:
    - "@wbce-d9/api"
  cwes:
    - "CWE-200"
    - "CWE-209"
---

# GHSA-783c-g97w-mq7q: d9 webhook flow error responses can expose sensitive data

| Field | Value |
| --- | --- |
| Advisory | GHSA-783c-g97w-mq7q |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:N/A:N` |
| Weaknesses | [CWE-200](https://cwe.mitre.org/data/definitions/200.html), [CWE-209](https://cwe.mitre.org/data/definitions/209.html) |
| Published | 2026-12-08T23:16:34Z |
| Modified | 2026-12-08T23:16:35Z |
| Reviewed by GitHub | 2026-12-08T23:16:34Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @wbce-d9/api | introduced 0, fixed 12.5.11 |  |

## Details

> Port of upstream [GHSA-fm3h-p9wm-h74h](https://github.com/advisories/GHSA-fm3h-p9wm-h74h) (CVE-2025-30353). d9 inherits the vulnerable code from Directus 9. Fixed in d9 by #400, released in `@wbce-d9/api` 12.5.11.

##### Describe the Bug

In Directus, when a **Flow** with the "_Webhook_" trigger and the "_Data of Last Operation_" response body encounters a ValidationError thrown by a failed condition operation, the API response includes sensitive data. This includes environment variables, sensitive API keys, user accountability information, and operational data.

This issue poses a significant security risk, as any unintended exposure of this data could lead to potential misuse.

Image
Image
Image


##### To Reproduce

**Steps to Reproduce:**
1. Create a Flow in Directus with:
   - Trigger: Webhook
   - Response Body: Data of Last Operation
2. Add a condition that is likely to fail.
3. Trigger the Flow with any input data that will fail the condition.
4. Observe the API response, which includes sensitive information like:
   - Environmental variables (`$env`)
   - Authorization headers
   - User details under `$accountability`
   - Previous operational data.

**Expected Behavior:**
In the event of a ValidationError, the API response should only contain relevant error messages and details, avoiding the exposure of sensitive data.

**Actual Behavior:**
The API response includes sensitive information such as:
- Environment keys (`FLOWS_ENV_ALLOW_LIST`)
- User accountability (`role`, `user`, etc.)
- Operational logs (`current_payments`, `$last`), which might contain private details.

## References

- WEB: <https://github.com/LaWebcapsule/d9/security/advisories/GHSA-783c-g97w-mq7q>
- WEB: <https://github.com/LaWebcapsule/d9/pull/400>
- WEB: <https://github.com/LaWebcapsule/d9/commit/9ba2f5e287bc36e6d94dbf1c916e6f2daa066f03>
- PACKAGE: <https://github.com/LaWebcapsule/d9>
- WEB: <https://github.com/LaWebcapsule/d9/releases/tag/v12.0.19>
- ADVISORY: <https://github.com/advisories/GHSA-fm3h-p9wm-h74h>

## Additional data

- **aliases**: (none)
