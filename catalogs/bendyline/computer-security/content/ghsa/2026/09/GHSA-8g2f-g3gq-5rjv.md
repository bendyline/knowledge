---
id: "ghsa-8g2f-g3gq-5rjv"
title: "GHSA-8g2f-g3gq-5rjv: djust's observability endpoints are network-exposed: the localhost gate is an opt-in middleware the docs omit, and the views enforce only DEBUG"
aliases:
  - "GHSA-8g2f-g3gq-5rjv"
  - "CVE-2026-61590"
order: 79739083
ghsa:
  id: "GHSA-8g2f-g3gq-5rjv"
  severity: "HIGH"
  published: "2026-09-16T13:49:19Z"
  modified: "2026-09-16T13:49:19Z"
  ecosystems:
    - "PyPI"
  packages:
    - "djust"
  cwes:
    - "CWE-306"
    - "CWE-668"
---

# GHSA-8g2f-g3gq-5rjv: djust's observability endpoints are network-exposed: the localhost gate is an opt-in middleware the docs omit, and the views enforce only DEBUG

| Field | Value |
| --- | --- |
| Advisory | GHSA-8g2f-g3gq-5rjv |
| Aliases | CVE-2026-61590 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-306](https://cwe.mitre.org/data/definitions/306.html), [CWE-668](https://cwe.mitre.org/data/definitions/668.html) |
| Published | 2026-09-16T13:49:19Z |
| Modified | 2026-09-16T13:49:19Z |
| Reviewed by GitHub | 2026-09-16T13:49:19Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | djust | introduced 0, fixed 1.0.7 |  |

## Details

##### Impact
djust's observability endpoints expose live view/session state and a remote method-invocation surface (`eval_handler`). The localhost restriction was an **opt-in middleware that the documented setup omits**; the views themselves enforced only `DEBUG`. In the misconfigured-but-documented scenario (DEBUG on, middleware not installed) a non-localhost client could read live application state and invoke handlers remotely.

##### Patches
Fixed in **djust 1.0.7**. The localhost restriction is enforced **in-view** on every observability endpoint (no longer dependent on a separately-installed middleware), and `eval_handler` is restricted; gated requests receive a non-disclosing response.

##### Workarounds
Ensure `DEBUG=False` in production, and do not expose the observability endpoints to untrusted networks.

## References

- WEB: <https://github.com/djust-org/djust/security/advisories/GHSA-8g2f-g3gq-5rjv>
- PACKAGE: <https://github.com/djust-org/djust>
- WEB: <https://github.com/djust-org/djust/releases/tag/v1.0.7>
