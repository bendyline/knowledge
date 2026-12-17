---
id: "ghsa-jgh3-fggc-mcpm"
title: "GHSA-jgh3-fggc-mcpm: Obot: Server-Side Request Forgery via remote MCP server URL"
aliases:
  - "GHSA-jgh3-fggc-mcpm"
order: 79739081
ghsa:
  id: "GHSA-jgh3-fggc-mcpm"
  severity: "HIGH"
  published: "2026-09-18T17:59:46Z"
  modified: "2026-09-18T17:59:46Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/obot-platform/obot"
  cwes:
    - "CWE-1188"
    - "CWE-918"
---

# GHSA-jgh3-fggc-mcpm: Obot: Server-Side Request Forgery via remote MCP server URL

| Field | Value |
| --- | --- |
| Advisory | GHSA-jgh3-fggc-mcpm |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:H/UI:N/S:C/C:H/I:L/A:N` |
| Weaknesses | [CWE-1188](https://cwe.mitre.org/data/definitions/1188.html), [CWE-918](https://cwe.mitre.org/data/definitions/918.html) |
| Published | 2026-09-18T17:59:46Z |
| Modified | 2026-09-18T17:59:46Z |
| Reviewed by GitHub | 2026-09-18T17:59:46Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/obot-platform/obot | introduced 0, fixed 0.23.0 |  |

## Details

#### Summary

In affected versions, the URL of a remote MCP server is attacker-controlled at registration and is fetched server-side with no validation of the destination. There is no guard against loopback, link-local, RFC1918 private ranges, or the cloud metadata endpoint (`169.254.169.254`), so a use with the Power User, Power User Plus, or Admin role can coerce Obot into making requests to internal services and to the cloud instance metadata service, and read the responses.

#### Am I affected?

You are affected if you run Obot `<= v0.22.1` with authentication enabled and allow privileged users (with the Power User or higher privileges) to register remote MCP servers . The metadata-sync code path that triggers the fetch runs automatically during reconciliation, so no user interaction beyond registration is required.

#### Details

A remote server's URL (`RemoteRuntimeConfig.URL`) is accepted at registration after only checking that it is parseable and uses an `http`/`https` scheme — the destination is never constrained. Obot then connects to that URL when the server is launched or its OAuth state is checked, and the controller automatically fetches OAuth discovery metadata from it during reconcile. The one egress guard that exists (`DisallowLocalhostMCP`) is disabled by default, only blocks loopback when enabled, and is absent from the automatic metadata-fetch path. Because the fetched response body is reflected back in Obot's error messages, this is a non-blind SSRF.

#### Impact

An attacker can reach internal-only services and the cloud metadata service if they have the Power User, Power User Plus, or Admin role. Against `169.254.169.254` this can disclose the host's cloud IAM credentials, enabling a pivot into the cloud account.

#### Mitigation

Upgrade to **v0.23.0** or later, which applies a single outbound egress chokepoint — rejecting loopback, link-local (including `169.254.169.254`), RFC1918, and IPv6 ULA on the resolved IP at dial time — uniformly across the remote-MCP client and the OAuth-metadata client.

#### Severity

CVSS v3.1 Score: **7.6/10 (High)** — `CVSS:3.1/AV:N/AC:L/PR:H/UI:N/S:C/C:H/I:L/A:N`

#### Credits

The Obot team would like to thank HE WEI（ギカク）(https://www.linkedin.com/in/gikaku, [@hewei-gikaku](https://github.com/hewei-gikaku)) for responsibly disclosing this issue in accordance with our [security policy](https://github.com/obot-platform/obot/?tab=security-ov-file).

## References

- WEB: <https://github.com/obot-platform/obot/security/advisories/GHSA-jgh3-fggc-mcpm>
- PACKAGE: <https://github.com/obot-platform/obot>
- WEB: <https://github.com/obot-platform/obot/releases/tag/v0.23.0>

## Additional data

- **aliases**: (none)
