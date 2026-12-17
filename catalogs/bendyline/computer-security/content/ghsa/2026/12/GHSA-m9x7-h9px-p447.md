---
id: "ghsa-m9x7-h9px-p447"
title: "GHSA-m9x7-h9px-p447: CircleCI MCP Server: Unauthenticated command injection in run_evaluation_tests leads to RCE in the CircleCI runner"
aliases:
  - "GHSA-m9x7-h9px-p447"
  - "CVE-2026-95856"
order: 79738790
ghsa:
  id: "GHSA-m9x7-h9px-p447"
  severity: "CRITICAL"
  published: "2026-12-09T22:41:41Z"
  modified: "2026-12-09T22:41:42Z"
  ecosystems:
    - "npm"
  packages:
    - "@circleci/mcp-server-circleci"
  cwes:
    - "CWE-78"
---

# GHSA-m9x7-h9px-p447: CircleCI MCP Server: Unauthenticated command injection in run_evaluation_tests leads to RCE in the CircleCI runner

| Field | Value |
| --- | --- |
| Advisory | GHSA-m9x7-h9px-p447 |
| Aliases | CVE-2026-95856 |
| GitHub severity | CRITICAL |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:H/VA:H/SC:H/SI:H/SA:H` |
| Weaknesses | [CWE-78](https://cwe.mitre.org/data/definitions/78.html) |
| Published | 2026-12-09T22:41:41Z |
| Modified | 2026-12-09T22:41:42Z |
| Reviewed by GitHub | 2026-12-09T22:41:41Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @circleci/mcp-server-circleci | introduced 0, fixed 0.16.1 |  |

## Details

##### Summary
The run_evaluation_tests tool builds a CircleCI pipeline configuration from caller-supplied input and submits it to the CircleCI API for execution. The promptFiles[].fileName parameter is declared as an unconstrained string and is interpolated, unquoted, into shell commands inside that configuration. A caller who controls fileName can inject arbitrary shell that runs in the CircleCI job, under the server's CircleCI token. In the documented "Shared token (interim)" remote deployment mode, the server requires no authentication, so the caller can be an unauthenticated network client.

##### Impact
Remote command execution in the CircleCI runner of the configured account, reachable over the network with no credentials in the documented shared-token deployment. The injected shell runs with the server's CircleCI token ($CIRCLE_TOKEN) and every context/environment secret bound to the pipeline. Leaking that token hands an attacker the project's full CI/CD control surface (trigger pipelines, rerun workflows, roll back production). The same sink is reachable by any caller of the tool under stdio transport or per-user-token remote mode.

##### Patches
Fixed in [PR #169](https://github.com/CircleCI-Public/mcp-server-circleci/pull/169), merged commit [a06e26c](https://github.com/CircleCI-Public/mcp-server-circleci/commit/a06e26c09f1c77a72f38f3a97aeaa20fa26ef8c3):

- Schema allowlist (inputSchema.ts): fileName must now match /^[A-Za-z0-9._-]+$/, rejecting shell metacharacters and path traversal before the handler runs.
- Defense-in-depth quoting (handler.ts): fileName is single-quoted at both interpolation sites in the generated config.
- Secure-by-default auth (extractToken.ts): isRequestTokenRequired() now returns true unless REQUIRE_REQUEST_TOKEN=false is set explicitly. Only affects the remote HTTP transport; stdio is unchanged.
- README updated to document the REQUIRE_REQUEST_TOKEN=false opt-out for shared-token mode, with a security note.

**Breaking change**: existing shared-token remote deployments that relied on no-auth must now explicitly set REQUIRE_REQUEST_TOKEN=false, or they will start returning 401. This is intentional (fail-closed).

##### Workarounds
For users unable to upgrade immediately: set REQUIRE_REQUEST_TOKEN=true (or, on patched versions, avoid setting REQUIRE_REQUEST_TOKEN=false) in remote deployments. TLS termination at an ingress provides encryption, not authentication, and does not mitigate this issue on its own.

##### Credits
Reported by Avishai Gonen, Pluto Security

## References

- WEB: <https://github.com/CircleCI-Public/mcp-server-circleci/security/advisories/GHSA-m9x7-h9px-p447>
- WEB: <https://github.com/CircleCI-Public/mcp-server-circleci/pull/169>
- WEB: <https://github.com/CircleCI-Public/mcp-server-circleci/commit/a06e26c09f1c77a72f38f3a97aeaa20fa26ef8c3>
- PACKAGE: <https://github.com/CircleCI-Public/mcp-server-circleci>
