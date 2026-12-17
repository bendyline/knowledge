---
id: "ghsa-mf4q-589h-8gwx"
title: "GHSA-mf4q-589h-8gwx: PowerShell MCP: WinRM credentials exposed in spawned PowerShell command line"
aliases:
  - "GHSA-mf4q-589h-8gwx"
  - "CVE-2026-137184"
order: 79738869
ghsa:
  id: "GHSA-mf4q-589h-8gwx"
  severity: "HIGH"
  published: "2026-11-30T20:47:44Z"
  modified: "2026-11-30T20:47:44Z"
  ecosystems:
    - "npm"
  packages:
    - "@imrrd/powershell-mcp"
    - "powershell-mcp"
  cwes:
    - "CWE-214"
---

# GHSA-mf4q-589h-8gwx: PowerShell MCP: WinRM credentials exposed in spawned PowerShell command line

| Field | Value |
| --- | --- |
| Advisory | GHSA-mf4q-589h-8gwx |
| Aliases | CVE-2026-137184 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:L/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-214](https://cwe.mitre.org/data/definitions/214.html) |
| Published | 2026-11-30T20:47:44Z |
| Modified | 2026-11-30T20:47:44Z |
| Reviewed by GitHub | 2026-11-30T20:47:44Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @imrrd/powershell-mcp | introduced 0, fixed 0.5.3 | \<= 0.5.2 |
| npm | powershell-mcp | introduced 0, last_affected 0.3.2 |  |

## Details

The winrm_exec tool constructed a PowerShell script containing the caller-supplied WinRM username and plaintext password, then passed that full script as the literal value of the PowerShell -Command process argument. Local users, privileged monitoring agents, process-creation audit logs, EDR, or SIEM tooling with access to process command lines could recover the credential while the child ran or from retained telemetry. Exploitation requires use of explicit WinRM credentials plus local process-command-line or log visibility on the MCP host. ssh_exec is not affected because it uses ssh2 in-process.

The issue is fixed in @imrrd/powershell-mcp 0.5.3 by keeping a fixed non-sensitive PowerShell bootstrap in argv and transporting all caller-controlled WinRM data through child stdin. The deprecated unscoped powershell-mcp package will not receive a patched legacy release; remove it and install @imrrd/powershell-mcp@0.5.3 or later.

Reported responsibly by Syed Anas Mohiuddin, Independent Researcher, Maintainer of mcp-safeguard (@SyedAnas01).

## References

- WEB: <https://github.com/IMRRD/powershell-mcp/security/advisories/GHSA-mf4q-589h-8gwx>
- WEB: <https://github.com/IMRRD/powershell-mcp/commit/8ca5bb2d4cbd7acbb94da2a7a46cfb4078c938ff>
- PACKAGE: <https://github.com/IMRRD/powershell-mcp>
- WEB: <https://github.com/IMRRD/powershell-mcp/releases/tag/v0.5.3>
