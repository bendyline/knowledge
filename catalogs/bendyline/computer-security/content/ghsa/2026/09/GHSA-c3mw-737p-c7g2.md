---
id: "ghsa-c3mw-737p-c7g2"
title: "GHSA-c3mw-737p-c7g2: Jupyter Server: 5xx request logging leaks token-bearing Referer header values"
aliases:
  - "GHSA-c3mw-737p-c7g2"
  - "CVE-2026-86049"
order: 79739082
ghsa:
  id: "GHSA-c3mw-737p-c7g2"
  severity: "HIGH"
  published: "2026-09-17T20:28:55Z"
  modified: "2026-09-17T20:28:55Z"
  ecosystems:
    - "PyPI"
  packages:
    - "jupyter_server"
  cwes:
    - "CWE-532"
---

# GHSA-c3mw-737p-c7g2: Jupyter Server: 5xx request logging leaks token-bearing Referer header values

| Field | Value |
| --- | --- |
| Advisory | GHSA-c3mw-737p-c7g2 |
| Aliases | CVE-2026-86049 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:L/UI:R/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-532](https://cwe.mitre.org/data/definitions/532.html) |
| Published | 2026-09-17T20:28:55Z |
| Modified | 2026-09-17T20:28:55Z |
| Reviewed by GitHub | 2026-09-17T20:28:55Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | jupyter_server | introduced 0, fixed 2.21.0 | \<= 2.20.0 |

## Details

##### Summary

When a request returns a 500, `jupyter_server/log.py` logs a small JSON block of request headers. 

The Referer header was copied into it as-is, so a token in the Referer URL ended up in the logs in plain text.

##### Impact

Anyone who can read the server logs can pick tokens out of these 500 entries. Tokens end up in the Referer during normal token-based login and launch flows.

Affected: all versions before 2.21.0.

##### PoC

Any malformed request that returns a 500 works:

```bash
curl -i -X POST \
  -H 'Content-Type: application/json' \
  -H 'Referer: http://127.0.0.1:8899/tree?token=REFERTOKEN' \
  --data '{"name":123}' \
  'http://127.0.0.1:8899/api/kernels?token=VALIDTOKEN'
```

The log shows the token twice, once raw and once redacted:

```
"Referer": "http://127.0.0.1:8899/tree?token=REFERTOKEN",
[E ... ServerApp] 500 POST /api/kernels?token=[secret] (...) referer=http://127.0.0.1:8899/tree?token=[secret]
```

##### Patches

Fixed in 2.21.0 by 5251352. Header values are now scrubbed before the block is logged. Upgrade to 2.21.0 or later.

##### Workarounds

Limit who can read the server logs. If you can, avoid flows that put the token in the URL.

## References

- WEB: <https://github.com/jupyter-server/jupyter_server/security/advisories/GHSA-c3mw-737p-c7g2>
- WEB: <https://github.com/jupyter-server/jupyter_server/pull/1681>
- WEB: <https://github.com/jupyter-server/jupyter_server/commit/52513529af7096e622c00911b17627b266294717>
- PACKAGE: <https://github.com/jupyter-server/jupyter_server>
- WEB: <https://github.com/jupyter-server/jupyter_server/releases/tag/v2.21.0>
