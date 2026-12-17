---
id: "ghsa-g28h-2cmm-rj9x"
title: "GHSA-g28h-2cmm-rj9x: langchain-nvidia-ai-endpoints has local file disclosure through VLM image inputs"
aliases:
  - "GHSA-g28h-2cmm-rj9x"
order: 79739075
ghsa:
  id: "GHSA-g28h-2cmm-rj9x"
  severity: "HIGH"
  published: "2026-09-24T19:25:36Z"
  modified: "2026-09-24T19:25:36Z"
  ecosystems:
    - "PyPI"
  packages:
    - "langchain-nvidia-ai-endpoints"
  cwes:
    - "CWE-22"
---

# GHSA-g28h-2cmm-rj9x: langchain-nvidia-ai-endpoints has local file disclosure through VLM image inputs

| Field | Value |
| --- | --- |
| Advisory | GHSA-g28h-2cmm-rj9x |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N` |
| Weaknesses | [CWE-22](https://cwe.mitre.org/data/definitions/22.html) |
| Published | 2026-09-24T19:25:36Z |
| Modified | 2026-09-24T19:25:36Z |
| Reviewed by GitHub | 2026-09-24T19:25:36Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | langchain-nvidia-ai-endpoints | introduced 0, fixed 1.4.2 | \<= 1.4.1 |

## Details

#### Summary

`langchain-nvidia-ai-endpoints` versions before 1.4.2 accepted local filesystem paths as image inputs for Vision Language Model (VLM) requests. If an application passed attacker-controlled image input to `ChatNVIDIA` or VLM reranking APIs, an attacker could cause files readable by the application process to be read and included in the outbound request to the configured NVIDIA/NIM model endpoint.

#### Impact

Applications are affected if they use VLM image inputs with `ChatNVIDIA` or `NVIDIARerank` and allow untrusted users to control image URLs or document image metadata.

An attacker who can control those inputs may be able to read local files accessible to the application process. Applications that do not use VLM image inputs, or that only pass trusted image references, are not affected.

#### Patched Version

Upgrade to `langchain-nvidia-ai-endpoints >= 1.4.2`.

The patched version rejects raw local filesystem paths for VLM image inputs. Supported inputs are remote URLs, `data:image/...;base64,...` URIs, and supported asset/file IDs.

#### Workarounds

If upgrading is not immediately possible, applications should reject local filesystem paths in user-controlled VLM image inputs and only allow trusted remote URLs, data URIs, or known safe asset/file IDs.

Applications should also run with least-privilege filesystem access so that the application process cannot read files it does not need.

## References

- WEB: <https://github.com/langchain-ai/langchain-nvidia/security/advisories/GHSA-g28h-2cmm-rj9x>
- WEB: <https://github.com/langchain-ai/langchain-nvidia/commit/b483c7cad07dd9d5fd0fee2668238c4a08825d86>
- PACKAGE: <https://github.com/langchain-ai/langchain-nvidia>
- WEB: <https://github.com/langchain-ai/langchain-nvidia/releases/tag/libs%2Fai-endpoints%2Fv1.4.2>

## Additional data

- **aliases**: (none)
