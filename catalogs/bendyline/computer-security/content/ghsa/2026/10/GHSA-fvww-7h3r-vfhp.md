---
id: "ghsa-fvww-7h3r-vfhp"
title: "GHSA-fvww-7h3r-vfhp: LangGraph SDK custom auth silently ignores actions= on resource decorators"
aliases:
  - "GHSA-fvww-7h3r-vfhp"
  - "CVE-2026-104873"
order: 79738994
ghsa:
  id: "GHSA-fvww-7h3r-vfhp"
  severity: "HIGH"
  published: "2026-10-05T22:49:35Z"
  modified: "2026-10-05T22:49:35Z"
  ecosystems:
    - "PyPI"
  packages:
    - "langgraph-sdk"
  cwes:
    - "CWE-863"
---

# GHSA-fvww-7h3r-vfhp: LangGraph SDK custom auth silently ignores actions= on resource decorators

| Field | Value |
| --- | --- |
| Advisory | GHSA-fvww-7h3r-vfhp |
| Aliases | CVE-2026-104873 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:L/UI:N/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-863](https://cwe.mitre.org/data/definitions/863.html) |
| Published | 2026-10-05T22:49:35Z |
| Modified | 2026-10-05T22:49:35Z |
| Reviewed by GitHub | 2026-10-05T22:49:35Z |
| Published by NVD | 2026-10-02T20:17:01Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | langgraph-sdk | introduced 0.1.45, fixed 0.4.4 | \<= 0.4.3 |

## Details

##### Impact
_What kind of vulnerability is it? Who is impacted?_
`langgraph-sdk` incorrectly applies the `actions=` argument on resource-scoped authorization decorators, including `@auth.on.threads`, `@auth.on.assistants`, and `@auth.on.crons`.

In affected versions, a decorator such as:

```python
@auth.on.threads(actions=["create"])
async def allow_thread_create(ctx, value):
    return None
```
intended to register a handler for selected actions instead registers that handler for every action on the resource. Because the resource-wide handler is selected before broader fallback handlers, authorization checks implemented in those fallback handlers may not run.

An authenticated user may therefore be able to perform actions the application intended to deny, such as reading, updating, or deleting another user's resource. Exploitability and impact depend on the affected handler's behavior: deployments remain protected if that handler independently enforces the necessary action, ownership, or permission checks for every request it receives.

Only Python deployments using `actions=` on the affected resource-scoped decorators are affected.

##### Patches

0.4.4

##### Workarounds

No.

##### References

N/A

## References

- WEB: <https://github.com/langchain-ai/langgraph/security/advisories/GHSA-fvww-7h3r-vfhp>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-104873>
- WEB: <https://github.com/langchain-ai/langgraph/commit/5a77be5e8bec1600ad0a865638d88c1368497559>
- PACKAGE: <https://github.com/langchain-ai/langgraph>
- WEB: <https://github.com/langchain-ai/langgraph/releases/tag/sdk==0.4.4>
