---
id: "ghsa-qqw9-2vj9-hx7r"
title: "GHSA-qqw9-2vj9-hx7r: Duplicate Advisory: Title Authenticated Remote Code Execution in validate_code via Malicious Decorators Description"
aliases:
  - "GHSA-qqw9-2vj9-hx7r"
order: 79738997
ghsa:
  id: "GHSA-qqw9-2vj9-hx7r"
  severity: "HIGH"
  published: "2026-10-02T00:31:30Z"
  modified: "2026-10-05T22:30:52Z"
  withdrawn: "2026-10-05T22:30:52Z"
  ecosystems:
    - "PyPI"
  packages:
    - "langflow"
---

# GHSA-qqw9-2vj9-hx7r: Duplicate Advisory: Title Authenticated Remote Code Execution in validate_code via Malicious Decorators Description

> This advisory was withdrawn on 2026-10-05T22:30:52Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-qqw9-2vj9-hx7r |
| GitHub severity | HIGH |
| Published | 2026-10-02T00:31:30Z |
| Modified | 2026-10-05T22:30:52Z |
| Withdrawn | 2026-10-05T22:30:52Z |
| Reviewed by GitHub | 2026-10-05T22:30:52Z |
| Published by NVD | 2026-10-01T22:17:03Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | langflow | introduced 1.7.2 | \< 1.10.1 |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-w584-2h2r-2hvf. This link is maintained to preserve external references.

#### Original Description
langflow-ai langflow v1.9.3 is affected by: Code Injection. The impact is: execute arbitrary code (remote). The component is: src/backend/base/langflow/api/v1/validate.py\:validate-post_validate_code-a-real-authenticated-http-post-to-api-v1. The attack vector is: Attack surface: HTTP or browser-backed service path. A public-facing route accepts raw Python source and forwards it into a server-side compile/exec validation path without any visible entitlement guard. ¶¶ A weakness has been identified in langflow-ai langflow up to 1.9.3. langflow contains a code injection vulnerability in validate-post_validate_code-a-real-authenticated-http-post-to-api-v1 (src/backend/base/langflow/api/v1/validate.py:13). An authenticated attacker can execute arbitrary Python code on the server by submitting malicious code to the /api/v1/validate/code endpoint, which directly executes user-supplied code without sandboxing or security controls.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-51886>
- WEB: <https://github.com/langflow-ai/langflow/issues/13336>
- WEB: <https://gist.github.com/Ro1ME/c11b1e63e4e8fca6b25275144f25ec2a>

## Additional data

- **aliases**: (none)
- **severity**: (none)

### Database specific

- cwe_ids: (none)
