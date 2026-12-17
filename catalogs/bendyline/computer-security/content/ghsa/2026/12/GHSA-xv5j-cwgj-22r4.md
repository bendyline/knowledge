---
id: "ghsa-xv5j-cwgj-22r4"
title: "GHSA-xv5j-cwgj-22r4: CircleCI MCP Server: Remote transport serves to unauthenticated non-browser clients when request auth is disabled (Host/Origin bypass)"
aliases:
  - "GHSA-xv5j-cwgj-22r4"
  - "CVE-2026-95858"
order: 79738788
ghsa:
  id: "GHSA-xv5j-cwgj-22r4"
  severity: "CRITICAL"
  published: "2026-12-11T22:26:20Z"
  modified: "2026-12-11T22:26:21Z"
  ecosystems:
    - "npm"
  packages:
    - "@circleci/mcp-server-circleci"
  cwes:
    - "CWE-1327"
    - "CWE-287"
---

# GHSA-xv5j-cwgj-22r4: CircleCI MCP Server: Remote transport serves to unauthenticated non-browser clients when request auth is disabled (Host/Origin bypass)

| Field | Value |
| --- | --- |
| Advisory | GHSA-xv5j-cwgj-22r4 |
| Aliases | CVE-2026-95858 |
| GitHub severity | CRITICAL |
| CVSS_V4 | `CVSS:4.0/AV:A/AC:L/AT:P/PR:N/UI:N/VC:H/VI:H/VA:H/SC:H/SI:H/SA:H/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-1327](https://cwe.mitre.org/data/definitions/1327.html), [CWE-287](https://cwe.mitre.org/data/definitions/287.html) |
| Published | 2026-12-11T22:26:20Z |
| Modified | 2026-12-11T22:26:21Z |
| Reviewed by GitHub | 2026-12-11T22:26:20Z |
| Published by NVD | 2026-12-09T23:17:24Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @circleci/mcp-server-circleci | introduced 0.16.1, fixed 0.19.2 | \<= 0.19.1 |

## Details

##### Summary
@circleci/mcp-server-circleci's remote (Streamable HTTP/SSE) transport supports a shared-token deployment mode (REQUIRE_REQUEST_TOKEN=false) where the org's CircleCI Personal API Token lives on the server and callers don't present a credential. This mode is only safe if the port is reachable only from a trusted network — but nothing enforced that. The transport defaults to binding 0.0.0.0, and the only network-facing control on /mcp, a Host/Origin check introduced in 0.17.0 to mitigate browser-based DNS rebinding, validates headers that a non-browser client fully controls. Sending Host: localhost with no Origin satisfies the check. A network-adjacent, unauthenticated attacker could reach /mcp, pass the check, and invoke tools — including run_pipeline, which accepts arbitrary pipeline YAML — using the server's org PAT, yielding code execution in the org's CI with access to its secrets and OIDC identity.

This is not a new class of bug for this package: it reopens, for non-browser attackers, the same unauthenticated-network-exposure that the 0.17.0 advisory's Host/Origin guard was meant to close. The guard stops browsers (which can't forge Host); it was never capable of stopping direct clients.

##### Impact
Under the documented shared-token remote deployment, an unauthenticated, network-adjacent attacker gets code execution in the org's CI environment with access to that CI's secrets and OIDC identity.

##### Patches
Fixed in 0.19.2 (PR [#185](https://github.com/CircleCI-Public/mcp-server-circleci/pull/185)):

The remote transport now refuses to start when REQUIRE_REQUEST_TOKEN=false and the bind address is non-loopback, before ever calling listen(). The error names the ways to resolve it.
Operators whose port is genuinely restricted to a trusted network can opt back in with MCP_ALLOW_UNAUTHENTICATED_NETWORK_ACCESS=true.
A warning is logged whenever request auth is off, loopback or not.
Loopback detection was hardened to cover all of 127.0.0.0/8, localhost, ::1, and IPv4-mapped forms; wildcard binds (0.0.0.0, ::) and blank bind values are treated as exposed.
Documentation now states explicitly that the Host/Origin check is a DNS-rebinding mitigation, not authentication.

Deliberately not changed:

Origin absence is still allowed — requiring it would break mcp-remote, curl, and other non-browser clients while stopping no attacker, who would simply omit the header.
MCP_BIND_HOST still defaults to 0.0.0.0 — binding loopback inside a container breaks docker run -p forwarding for the primary documented deployment. In per-user-token mode this is safe, since every request must carry a PAT; the new startup gate covers the case that actually mattered.
configContent remains unconstrained — it's not a privilege boundary, since anyone holding a valid PAT can POST the same config to the CircleCI API directly. Tool-call confirmation is the MCP client's responsibility and is already signaled via destructiveHint on run_pipeline/run_rollback_pipeline.

##### Workarounds
Set REQUIRE_REQUEST_TOKEN=true (the default) so every request must present a valid CircleCI token. This alone closes the exploitable path even on vulnerable versions.
If running shared-token mode, set MCP_BIND_HOST=127.0.0.1 (or otherwise ensure the port is not reachable outside a fully trusted network) until upgrading to 0.19.2.

##### Credits
Reported by Omri Dar ([Remedio.io](https://remedio.io/)) via coordinated disclosure to CircleCI Security.

## References

- WEB: <https://github.com/CircleCI-Public/mcp-server-circleci/security/advisories/GHSA-xv5j-cwgj-22r4>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-95858>
- WEB: <https://github.com/CircleCI-Public/mcp-server-circleci/pull/185>
- WEB: <https://github.com/CircleCI-Public/mcp-server-circleci/commit/8353082804d8bac091e1f9dd4e762cd3ec77fa4d>
- PACKAGE: <https://github.com/CircleCI-Public/mcp-server-circleci>
