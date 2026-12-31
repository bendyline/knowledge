---
id: "ghsa-p9cj-vqc4-6qf6"
title: "GHSA-p9cj-vqc4-6qf6: Transformers: serve model-pin bypass allows arbitrary model loading and conditional code execution"
aliases:
  - "GHSA-p9cj-vqc4-6qf6"
  - "CVE-2026-145808"
order: 79738793
ghsa:
  id: "GHSA-p9cj-vqc4-6qf6"
  severity: "HIGH"
  published: "2026-12-06T21:30:27Z"
  modified: "2026-12-22T00:20:55Z"
  ecosystems:
    - "PyPI"
  packages:
    - "transformers"
  cwes:
    - "CWE-863"
---

# GHSA-p9cj-vqc4-6qf6: Transformers: serve model-pin bypass allows arbitrary model loading and conditional code execution

| Field | Value |
| --- | --- |
| Advisory | GHSA-p9cj-vqc4-6qf6 |
| Aliases | CVE-2026-145808 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-863](https://cwe.mitre.org/data/definitions/863.html) |
| Published | 2026-12-06T21:30:27Z |
| Modified | 2026-12-22T00:20:55Z |
| Reviewed by GitHub | 2026-12-22T00:20:55Z |
| Published by NVD | 2026-12-06T19:16:56Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | transformers | introduced 0, fixed 5.25.0 |  |

## Details

Hugging Face Transformers before 5.25.0 fails to enforce the force_model pin in the serve command's /load_model and /v1/audio/transcriptions handlers, allowing unauthenticated clients to load arbitrary models. Attackers can load arbitrary local directories or Hub repositories that are never unloaded, exhausting host or GPU memory and, with trust_remote_code enabled, executing chosen repository code.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-145808>
- WEB: <https://github.com/huggingface/transformers/pull/50927>
- WEB: <https://github.com/huggingface/transformers/commit/f6b7cbef762d0b5997a2dcab0a6ea33f28f68753>
- PACKAGE: <https://github.com/huggingface/transformers>
- WEB: <https://github.com/huggingface/transformers/blob/v5.24.1/src/transformers/cli/serving/server.py#L126-L137>
- WEB: <https://github.com/huggingface/transformers/blob/v5.24.1/src/transformers/cli/serving/transcription.py#L113-L115>
- WEB: <https://github.com/huggingface/transformers/releases/tag/v5.25.0>
- WEB: <https://www.vulncheck.com/advisories/hugging-face-transformers-before-5.25.0-model-pin-bypass-via-load-model>
