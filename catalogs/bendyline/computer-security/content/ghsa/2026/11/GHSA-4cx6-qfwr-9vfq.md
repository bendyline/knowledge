---
id: "ghsa-4cx6-qfwr-9vfq"
title: "GHSA-4cx6-qfwr-9vfq: Gradio run-history endpoints can use the operator's Hugging Face token through a forged Host header"
aliases:
  - "GHSA-4cx6-qfwr-9vfq"
  - "CVE-2026-134825"
order: 79738876
ghsa:
  id: "GHSA-4cx6-qfwr-9vfq"
  severity: "HIGH"
  published: "2026-11-23T00:30:27Z"
  modified: "2026-12-21T23:21:57Z"
  ecosystems:
    - "PyPI"
  packages:
    - "gradio"
  cwes:
    - "CWE-290"
---

# GHSA-4cx6-qfwr-9vfq: Gradio run-history endpoints can use the operator's Hugging Face token through a forged Host header

| Field | Value |
| --- | --- |
| Advisory | GHSA-4cx6-qfwr-9vfq |
| Aliases | CVE-2026-134825 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:L/A:N` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:H/AT:P/PR:N/UI:N/VC:H/VI:L/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-290](https://cwe.mitre.org/data/definitions/290.html) |
| Published | 2026-11-23T00:30:27Z |
| Modified | 2026-12-21T23:21:57Z |
| Reviewed by GitHub | 2026-12-21T23:21:56Z |
| Published by NVD | 2026-11-22T22:17:37Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | gradio | introduced 6.27.0, fixed 6.32.0 |  |

## Details

Gradio 6.27.0 before 6.32.0 contains an authentication bypass vulnerability in gradio/history.py that allows remote unauthenticated attackers to use the operator's locally saved Hugging Face token by sending a forged Host: localhost header. When ssr_mode is enabled, requests proxied through the local Node SSR server pass the loopback check, letting attackers call run history endpoints to list buckets, read records and assets, and write buckets under the operator's account.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-134825>
- WEB: <https://github.com/gradio-app/gradio/pull/14050>
- WEB: <https://github.com/gradio-app/gradio/commit/fda8037b83f316454e96201dfad96e50944f8547>
- PACKAGE: <https://github.com/gradio-app/gradio>
- WEB: <https://github.com/gradio-app/gradio/blob/gradio%406.31.0/gradio/history.py#L521-L559>
- WEB: <https://github.com/gradio-app/gradio/releases/tag/gradio%406.32.0>
- WEB: <https://www.vulncheck.com/advisories/gradio-6.27.0-before-6.32.0-authentication-bypass-via-forged-host-header>
