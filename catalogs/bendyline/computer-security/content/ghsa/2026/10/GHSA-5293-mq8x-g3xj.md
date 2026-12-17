---
id: "ghsa-5293-mq8x-g3xj"
title: "GHSA-5293-mq8x-g3xj: openapi-python-client: Malicious OpenAPI Documents can cause Arbitrary Code Generation"
aliases:
  - "GHSA-5293-mq8x-g3xj"
  - "CVE-2026-105801"
order: 79738993
ghsa:
  id: "GHSA-5293-mq8x-g3xj"
  severity: "HIGH"
  published: "2026-10-06T15:32:53Z"
  modified: "2026-10-06T15:32:53Z"
  ecosystems:
    - "PyPI"
  packages:
    - "openapi-python-client"
  cwes:
    - "CWE-116"
    - "CWE-150"
    - "CWE-94"
---

# GHSA-5293-mq8x-g3xj: openapi-python-client: Malicious OpenAPI Documents can cause Arbitrary Code Generation

| Field | Value |
| --- | --- |
| Advisory | GHSA-5293-mq8x-g3xj |
| Aliases | CVE-2026-105801 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:L/AC:L/AT:N/PR:N/UI:P/VC:N/VI:H/VA:N/SC:H/SI:H/SA:H` |
| Weaknesses | [CWE-116](https://cwe.mitre.org/data/definitions/116.html), [CWE-150](https://cwe.mitre.org/data/definitions/150.html), [CWE-94](https://cwe.mitre.org/data/definitions/94.html) |
| Published | 2026-10-06T15:32:53Z |
| Modified | 2026-10-06T15:32:53Z |
| Reviewed by GitHub | 2026-10-06T15:32:53Z |
| Published by NVD | 2026-10-06T15:17:17Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | openapi-python-client | introduced 0, fixed 0.29.1 |  |

## Details

##### Impact
A malicious OpenAPI document processed by any `openapi-python-client` prior to 0.29.1 can generate arbitrary Python code. When anyone imports the malicious client, that arbitrary Python code will execute.

##### Patches
Versions starting with 0.29.1 have updated with guardrails to prevent arbitrary code generation. Upgrade to this version immediately and audit any code previously generated from untrusted documents.

##### Workarounds
Do not generate clients for documents you don't completely trust. Carefully verify any existing generated code from untrusted documents.

## References

- WEB: <https://github.com/openapi-generators/openapi-python-client/security/advisories/GHSA-5293-mq8x-g3xj>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-105801>
- WEB: <https://github.com/openapi-generators/openapi-python-client/pull/1483>
- WEB: <https://github.com/openapi-generators/openapi-python-client/commit/1c99af478892e5bbe6583b92acba431c9dec9186>
- PACKAGE: <https://github.com/openapi-generators/openapi-python-client>
- WEB: <https://github.com/openapi-generators/openapi-python-client/releases/tag/v0.29.1>
