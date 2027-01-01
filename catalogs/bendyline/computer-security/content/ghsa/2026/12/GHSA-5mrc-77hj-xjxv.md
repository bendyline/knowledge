---
id: "ghsa-5mrc-77hj-xjxv"
title: "GHSA-5mrc-77hj-xjxv: OpenClaw: Workspace Cloud SDK arguments could execute code during Gmail setup"
aliases:
  - "GHSA-5mrc-77hj-xjxv"
  - "CVE-2026-100570"
order: 79738777
ghsa:
  id: "GHSA-5mrc-77hj-xjxv"
  severity: "HIGH"
  published: "2026-12-22T22:43:47Z"
  modified: "2026-12-22T22:43:48Z"
  ecosystems:
    - "npm"
  packages:
    - "openclaw"
  cwes:
    - "CWE-88"
    - "CWE-94"
---

# GHSA-5mrc-77hj-xjxv: OpenClaw: Workspace Cloud SDK arguments could execute code during Gmail setup

| Field | Value |
| --- | --- |
| Advisory | GHSA-5mrc-77hj-xjxv |
| Aliases | CVE-2026-100570 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:L/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-88](https://cwe.mitre.org/data/definitions/88.html), [CWE-94](https://cwe.mitre.org/data/definitions/94.html) |
| Published | 2026-12-22T22:43:47Z |
| Modified | 2026-12-22T22:43:48Z |
| Reviewed by GitHub | 2026-12-22T22:43:47Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | openclaw | introduced 2026.3.28, fixed 2026.8.1 |  |

## Details

##### Summary

Workspace Cloud SDK arguments could execute code during Gmail setup. In affected versions, an untrusted workspace `.env` could set `CLOUDSDK_PYTHON_ARGS`. Gmail setup inherited that value when starting `gcloud`, whose launcher passed it as arguments to Python.

This advisory is scoped to operators who started OpenClaw in attacker-controlled workspace content and then invoked the Gmail setup flow.

##### Impact

A crafted `CLOUDSDK_PYTHON_ARGS` value could make the trusted Python interpreter execute attacker-supplied code when Gmail setup ran `gcloud`. The code ran with the OpenClaw host user's permissions and could read credentials, modify files, or start other processes.

##### Patched Versions

The first stable patched version is `2026.8.1`.

##### Mitigations

Upgrade to `openclaw@2026.8.1` or later. Before upgrading, run Gmail setup only from trusted workspaces and clear inherited `CLOUDSDK_*` variables before invoking it.

## References

- WEB: <https://github.com/openclaw/openclaw/security/advisories/GHSA-5mrc-77hj-xjxv>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-100570>
- WEB: <https://github.com/openclaw/openclaw/pull/103918>
- WEB: <https://github.com/openclaw/openclaw/commit/99ca3599d61d403bda604d6bd4b40b4777fda33c>
- PACKAGE: <https://github.com/openclaw/openclaw>
- WEB: <https://github.com/openclaw/openclaw/releases/tag/v2026.8.1>
- WEB: <https://www.vulncheck.com/advisories/openclaw-before-2026.8.1-remote-code-execution-via-cloudsdk-python-args>
