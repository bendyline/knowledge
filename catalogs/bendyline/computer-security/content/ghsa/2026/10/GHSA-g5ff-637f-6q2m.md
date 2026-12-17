---
id: "ghsa-g5ff-637f-6q2m"
title: "GHSA-g5ff-637f-6q2m: LiteLLM: internal_user_viewer arbitrary local file read via `vertex_ai_credentials`"
aliases:
  - "GHSA-g5ff-637f-6q2m"
order: 79738972
ghsa:
  id: "GHSA-g5ff-637f-6q2m"
  severity: "HIGH"
  published: "2026-10-27T15:32:36Z"
  modified: "2026-10-27T15:32:36Z"
  ecosystems:
    - "PyPI"
  packages:
    - "litellm"
  cwes:
    - "CWE-20"
    - "CWE-22"
---

# GHSA-g5ff-637f-6q2m: LiteLLM: internal_user_viewer arbitrary local file read via \`vertex_ai_credentials\`

| Field | Value |
| --- | --- |
| Advisory | GHSA-g5ff-637f-6q2m |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-20](https://cwe.mitre.org/data/definitions/20.html), [CWE-22](https://cwe.mitre.org/data/definitions/22.html) |
| Published | 2026-10-27T15:32:36Z |
| Modified | 2026-10-27T15:32:36Z |
| Reviewed by GitHub | 2026-10-27T15:32:36Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | litellm | introduced 0, fixed 1.95.0 |  |

## Details

#### Summary

An authenticated LiteLLM proxy user could read arbitrary local files from the proxy runtime by sending a crafted `vertex_ai_credentials` value to `/utils/transform_request`. The request-body safety blocklist rejected `vertex_credentials` but missed its alias `vertex_ai_credentials`, which let the value reach the Vertex AI credential loader and trigger a file read that is sent to an attacker-controlled URL.

#### Impact

A low-privilege authenticated user (only `internal_user_viewer`, obtainable through SSO login on many deployments) could read any file readable by the LiteLLM process. Reading files such as `/proc/self/environ` can disclose `LITELLM_MASTER_KEY` and provider API keys, so the impact can escalate to full proxy-admin control.

#### Remediation

Upgrade to `1.95.0` or later. The fix adds the missing alias to the request-body blocklist, so no configuration change is needed once you upgrade. There is no reliable configuration workaround on affected versions.

## References

- WEB: <https://github.com/BerriAI/litellm/security/advisories/GHSA-g5ff-637f-6q2m>
- WEB: <https://github.com/BerriAI/litellm/pull/34189>
- WEB: <https://github.com/BerriAI/litellm/commit/065faf6e695be64a1a367601271839914e4a6621>
- PACKAGE: <https://github.com/BerriAI/litellm>
- WEB: <https://github.com/BerriAI/litellm/releases/tag/v1.95.0>

## Additional data

- **aliases**: (none)
