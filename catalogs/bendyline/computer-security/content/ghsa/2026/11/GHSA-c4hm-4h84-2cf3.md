---
id: "ghsa-c4hm-4h84-2cf3"
title: "GHSA-c4hm-4h84-2cf3: ruflo MCP bridge allows unauthenticated remote code execution in default Docker Compose deployments"
aliases:
  - "GHSA-c4hm-4h84-2cf3"
  - "CVE-2026-59726"
order: 79738875
ghsa:
  id: "GHSA-c4hm-4h84-2cf3"
  severity: "CRITICAL"
  published: "2026-11-24T21:01:10Z"
  modified: "2026-11-24T21:01:10Z"
  ecosystems:
    - "npm"
  packages:
    - "ruflo"
  cwes:
    - "CWE-306"
    - "CWE-78"
    - "CWE-942"
---

# GHSA-c4hm-4h84-2cf3: ruflo MCP bridge allows unauthenticated remote code execution in default Docker Compose deployments

| Field | Value |
| --- | --- |
| Advisory | GHSA-c4hm-4h84-2cf3 |
| Aliases | CVE-2026-59726 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H` |
| Weaknesses | [CWE-306](https://cwe.mitre.org/data/definitions/306.html), [CWE-78](https://cwe.mitre.org/data/definitions/78.html), [CWE-942](https://cwe.mitre.org/data/definitions/942.html) |
| Published | 2026-11-24T21:01:10Z |
| Modified | 2026-11-24T21:01:10Z |
| Reviewed by GitHub | 2026-11-24T21:01:10Z |
| Published by NVD | 2026-07-09T18:16:57Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | ruflo | introduced 0, fixed 3.16.3 |  |

## Details

The MCP bridge shipping in ruflo/docker-compose.yml exposed POST /mcp with no authentication. The docker-compose defaults bound the bridge and MongoDB to all interfaces. Combined, an unauthenticated network attacker could invoke tools/call → terminal_execute inside the bridge container, obtain a shell as node (uid 1000), read every provider API key from the container env, spawn attacker-controlled swarms on the victim's keys, and persist a poisoned pattern into the AgentDB learning store that steers future AI outputs for all users of the instance.

The tool blocklist that mentions terminal_execute was enforced only in the autopilot flow. POST /mcp and POST /mcp/\:group bypassed it.

Fixed in ADR-166 Phase 1-3 (branch security/adr-166-mcp-bridge-rce, PR #2521):
- Bind loopback by default; fail-closed on public-bind opt-in without MCP_AUTH_TOKEN
- Bearer auth middleware (timingSafeEqual constant-time compare)
- Server-side executeTool gate for terminal_execute (MCP_ENABLE_TERMINAL=true opt-in)
- MongoDB --auth on by default; MONGO_INITDB_ROOT_PASSWORD required to boot
- read_only container + tmpfs
- CORS allowlist wiring
- CI regression locks (static + runtime + compose defaults)

Operators of any exposed instance MUST:
1. Firewall :3001 and :27017 immediately
2. Rotate OPENAI / GOOGLE / OPENROUTER / ANTHROPIC keys
3. Audit the AgentDB pattern store for injected agentdb_pattern-store entries; purge poisoned patterns. A patched redeploy alone does NOT undo poisoning.
4. Audit MongoDB for tampering

Credit: [Eli Ainhorn](https://www.linkedin.com/in/eli-ainhorn), Senior AI Vulnerability Researcher @ [Noma Security](https://noma.security) 

Reviewed by Dragan Spiridonov (ADR-166 co-author).

## References

- WEB: <https://github.com/ruvnet/ruflo/security/advisories/GHSA-c4hm-4h84-2cf3>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-59726>
- WEB: <https://github.com/ruvnet/ruflo/pull/2521>
- WEB: <https://github.com/ruvnet/ruflo/commit/d00a0a40cd8bdbca877ac7f675f416bdc69accd1>
- PACKAGE: <https://github.com/ruvnet/ruflo>
- WEB: <https://github.com/ruvnet/ruflo/blob/main/v3/docs/adr/ADR-166-mcp-bridge-unauthenticated-rce-remediation.md>
- WEB: <https://github.com/ruvnet/ruflo/releases/tag/v3.16.3>
