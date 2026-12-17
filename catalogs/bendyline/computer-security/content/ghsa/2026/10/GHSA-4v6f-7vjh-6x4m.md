---
id: "ghsa-4v6f-7vjh-6x4m"
title: "GHSA-4v6f-7vjh-6x4m: Strands Agents SDK: Exposure of data element to wrong session in the A2A Server"
aliases:
  - "GHSA-4v6f-7vjh-6x4m"
  - "CVE-2026-115419"
order: 79738976
ghsa:
  id: "GHSA-4v6f-7vjh-6x4m"
  severity: "HIGH"
  published: "2026-10-23T20:48:29Z"
  modified: "2026-10-23T20:48:29Z"
  ecosystems:
    - "PyPI"
    - "npm"
  packages:
    - "strands-agents"
    - "@strands-agents/sdk"
  cwes:
    - "CWE-488"
---

# GHSA-4v6f-7vjh-6x4m: Strands Agents SDK: Exposure of data element to wrong session in the A2A Server

| Field | Value |
| --- | --- |
| Advisory | GHSA-4v6f-7vjh-6x4m |
| Aliases | CVE-2026-115419 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:N` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-488](https://cwe.mitre.org/data/definitions/488.html) |
| Published | 2026-10-23T20:48:29Z |
| Modified | 2026-10-23T20:48:29Z |
| Reviewed by GitHub | 2026-10-23T20:48:29Z |
| Published by NVD | 2026-10-22T21:17:17Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | strands-agents | introduced 0, fixed 1.43.0 |  |
| npm | @strands-agents/sdk | introduced 0, fixed 1.5.0 |  |

## Details

**Summary**  
Strands Agents SDK is an open-source SDK, available for Python (strands-agents) and TypeScript (@strands-agents/sdk), for building and running AI agents. An issue exists where, under certain circumstances, the Agent2Agent (A2A) server shares conversation history across callers with different context\_id values, allowing one caller to read and influence another caller's session.  
  
**Impact**  
The A2A server did not properly isolate conversation state between callers. In multi-tenant deployments, an authenticated remote user could access another caller's conversation history or influence model behavior for other callers (CWE-488: Unintended Disclosure of Data Element to Wrong Session). This affects any deployment where an A2A server is reachable by more than one user or tenant.  
  
**Impacted versions:**  
strands-agents (Python): all versions containing the multiagent.a2a module, < 1.43.0  
@strands-agents/sdk (TypeScript): < 1.5.0  
  
**Patches**  
This issue has been addressed in strands-agents version 1.43.0 and @strands-agents/sdk version 1.5.0. The A2A server now uses an agent factory so conversation state is isolated per A2A context\_id. We recommend upgrading to the latest version and ensuring any forked or derivative code is patched to incorporate the new fixes.  
  
**Workarounds**  
There is no workaround that fully addresses this issue in affected versions. Until you upgrade, do not expose an A2A server to more than one user or tenant. If multiple callers need access, run a separate A2A server instance for each user or tenant.  
  
**References**  
If you have any questions or comments about this advisory, we ask that you contact AWS Security via our [vulnerability reporting page](https://aws.amazon.com/security/vulnerability-reporting) or directly via email to [aws-security@amazon.com](mailto:aws-security@amazon.com). Please do not create a public GitHub issue.

## References

- WEB: <https://github.com/strands-agents/harness-sdk/security/advisories/GHSA-4v6f-7vjh-6x4m>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-115419>
- WEB: <https://github.com/strands-agents/harness-sdk/pull/2628>
- WEB: <https://github.com/strands-agents/harness-sdk/pull/2696>
- WEB: <https://github.com/strands-agents/harness-sdk/commit/398343faad0e485f2e441dab70355c9a52382537>
- WEB: <https://github.com/strands-agents/harness-sdk/commit/403d87847e738e1c73909858d989cedcb67f0afa>
- WEB: <https://github.com/strands-agents/harness-sdk/commit/f8ba9376fe4b8330d526b6480b47c4440150e0cd>
- WEB: <https://aws.amazon.com/security/security-bulletins/2026-146-aws>
- PACKAGE: <https://github.com/strands-agents/harness-sdk>
- WEB: <https://github.com/strands-agents/harness-sdk/releases/tag/python/v1.43.0>
- WEB: <https://github.com/strands-agents/harness-sdk/releases/tag/typescript/v1.5.0>
- WEB: <https://pypi.org/project/strands-agents/1.43.0>
- WEB: <https://www.npmjs.com/package/@strands-agents/sdk/v/1.5.0>
