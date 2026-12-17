---
id: "ghsa-h4xc-3qfq-jf93"
title: "GHSA-h4xc-3qfq-jf93: Pydantic AI Web chat UI (`Agent.to_web()`, `clai web`): a website visited by the developer can trigger agent runs and server-side tool execution on the local chat endpoint"
aliases:
  - "GHSA-h4xc-3qfq-jf93"
  - "CVE-2026-107295"
order: 79738991
ghsa:
  id: "GHSA-h4xc-3qfq-jf93"
  severity: "HIGH"
  published: "2026-10-08T17:16:36Z"
  modified: "2026-10-08T17:16:36Z"
  ecosystems:
    - "PyPI"
  packages:
    - "pydantic-ai"
    - "pydantic-ai-slim"
  cwes:
    - "CWE-346"
    - "CWE-352"
---

# GHSA-h4xc-3qfq-jf93: Pydantic AI Web chat UI (\`Agent.to_web()\`, \`clai web\`): a website visited by the developer can trigger agent runs and server-side tool execution on the local chat endpoint

| Field | Value |
| --- | --- |
| Advisory | GHSA-h4xc-3qfq-jf93 |
| Aliases | CVE-2026-107295 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:L/I:H/A:L` |
| Weaknesses | [CWE-346](https://cwe.mitre.org/data/definitions/346.html), [CWE-352](https://cwe.mitre.org/data/definitions/352.html) |
| Published | 2026-10-08T17:16:36Z |
| Modified | 2026-10-08T17:16:36Z |
| Reviewed by GitHub | 2026-10-08T17:16:36Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | pydantic-ai | introduced 1.34.0, fixed 1.107.4 |  |
| PyPI | pydantic-ai | introduced 2.0.0b1, fixed 2.28.0 |  |
| PyPI | pydantic-ai-slim | introduced 1.34.0, fixed 1.107.4 |  |
| PyPI | pydantic-ai-slim | introduced 2.0.0b1, fixed 2.28.0 |  |

## Details

##### Summary

The Pydantic AI development web chat UI (`Agent.to_web()`, `clai web`) did not check the content type of requests to its chat endpoint. This allowed a website visited by a developer to submit a request to a chat UI running on that developer's machine, causing the served agent to run and to execute its tools with the privileges and credentials of the local process.

Binding the web UI to localhost — the default — does not prevent this, because a page open in the developer's browser can reach the loopback address.

##### Impact

Applications and developers serving an agent through `Agent.to_web()` or `clai web`. The consequences depend on the tools the served agent exposes, and can include data disclosure as well as unwanted tool side effects. Tools marked `requires_approval=True` were not protected either, because the endpoint trusts approval decisions relayed by the client.

##### Mitigation

Upgrade to a patched version. The chat endpoint now requires `Content-Type: application/json` and rejects other requests before the request body is parsed and before the agent runs. The bundled chat UI already sends this header; scripts and other non-browser clients that call the endpoint directly may need to be updated to send it.

If you cannot upgrade, don't run the web UI while browsing untrusted sites, stop it when you aren't using it, and don't serve an agent with side-effecting tools through it.

##### Credits
- Thai Son Dinh from VinSOC Labs (R&D)

## References

- WEB: <https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-h4xc-3qfq-jf93>
- WEB: <https://github.com/pydantic/pydantic-ai/pull/7382>
- WEB: <https://github.com/pydantic/pydantic-ai/pull/7383>
- WEB: <https://github.com/pydantic/pydantic-ai/commit/d2690201a1834005d382dbf5c47e0ed94ef8bf46>
- WEB: <https://github.com/pydantic/pydantic-ai/commit/dd2abbdfa029c9ad138e7cc0edd2eaeaf9ed69c0>
- PACKAGE: <https://github.com/pydantic/pydantic-ai>
- WEB: <https://github.com/pydantic/pydantic-ai/releases/tag/v1.107.4>
- WEB: <https://github.com/pydantic/pydantic-ai/releases/tag/v2.28.0>
