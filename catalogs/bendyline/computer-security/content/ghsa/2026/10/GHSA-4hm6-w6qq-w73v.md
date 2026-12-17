---
id: "ghsa-4hm6-w6qq-w73v"
title: "GHSA-4hm6-w6qq-w73v: LangGraph JavaScript custom authentication may permit cross-user Store access"
aliases:
  - "GHSA-4hm6-w6qq-w73v"
  - "CVE-2026-118668"
order: 79738971
ghsa:
  id: "GHSA-4hm6-w6qq-w73v"
  severity: "HIGH"
  published: "2026-10-28T21:09:42Z"
  modified: "2026-10-28T21:09:42Z"
  ecosystems:
    - "PyPI"
  packages:
    - "langgraph-api"
  cwes:
    - "CWE-639"
    - "CWE-863"
---

# GHSA-4hm6-w6qq-w73v: LangGraph JavaScript custom authentication may permit cross-user Store access

| Field | Value |
| --- | --- |
| Advisory | GHSA-4hm6-w6qq-w73v |
| Aliases | CVE-2026-118668 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-639](https://cwe.mitre.org/data/definitions/639.html), [CWE-863](https://cwe.mitre.org/data/definitions/863.html) |
| Published | 2026-10-28T21:09:42Z |
| Modified | 2026-10-28T21:09:42Z |
| Reviewed by GitHub | 2026-10-28T21:09:42Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | langgraph-api | introduced 0.1.2, fixed 0.15.0 |  |

## Details

#### Summary

LangGraph deployments using JavaScript or TypeScript custom authentication may fail to apply Store authorization changes returned by an authorization handler. In affected deployments, an authenticated user may be able to access Store data outside their authorized namespace.

#### Required conditions

A deployment is affected only when all of the following conditions apply:

- It uses an affected `langgraph-api` version.
- It runs JavaScript or TypeScript custom authentication.
- Its Store authorization handler relies on rewriting the requested namespace to restrict each user to their own data.
- The attacker can authenticate as an ordinary user.
- Multiple users' data is stored through the affected authorization path.

Python custom authentication handlers are not affected. JavaScript or TypeScript handlers that reject unauthorized namespace requests instead of rewriting them are also not affected.

The attack does not require administrator privileges, user interaction, a race condition, or the bypass of another mitigation.

#### Impact

An authenticated user may be able to read, overwrite, search, or delete Store data belonging to another user.

#### Patches

The issue is fixed in `langgraph-api` version `0.15.0`. The server now carries changes made by a JavaScript or TypeScript authorization handler across the runtime boundary and applies them before performing the Store operation. It validates the resulting namespace after authorization and rejects the request if an authorization change is malformed or cannot be applied safely.

Users should upgrade to `langgraph-api>=0.15.0`.

#### Workarounds

Deployments that cannot upgrade immediately should change JavaScript or TypeScript Store authorization handlers to reject requests for unauthorized namespaces rather than relying on namespace rewriting.

This workaround must be applied to every Store action exposed by the deployment.

## References

- WEB: <https://github.com/langchain-ai/langgraph/security/advisories/GHSA-4hm6-w6qq-w73v>
- PACKAGE: <https://github.com/langchain-ai/langgraph>
