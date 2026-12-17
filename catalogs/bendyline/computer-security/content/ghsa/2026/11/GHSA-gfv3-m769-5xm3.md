---
id: "ghsa-gfv3-m769-5xm3"
title: "GHSA-gfv3-m769-5xm3: Phoenix: Format String Injection in applyChatTemplate"
aliases:
  - "GHSA-gfv3-m769-5xm3"
  - "CVE-2026-53998"
order: 79738882
ghsa:
  id: "GHSA-gfv3-m769-5xm3"
  severity: "CRITICAL"
  published: "2026-11-17T20:02:29Z"
  modified: "2026-11-17T20:02:29Z"
  ecosystems:
    - "PyPI"
  packages:
    - "arize-phoenix"
  cwes:
    - "CWE-134"
    - "CWE-200"
---

# GHSA-gfv3-m769-5xm3: Phoenix: Format String Injection in applyChatTemplate

| Field | Value |
| --- | --- |
| Advisory | GHSA-gfv3-m769-5xm3 |
| Aliases | CVE-2026-53998 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:L` |
| Weaknesses | [CWE-134](https://cwe.mitre.org/data/definitions/134.html), [CWE-200](https://cwe.mitre.org/data/definitions/200.html) |
| Published | 2026-11-17T20:02:29Z |
| Modified | 2026-11-17T20:02:29Z |
| Reviewed by GitHub | 2026-11-17T20:02:29Z |
| Published by NVD | 2026-11-16T20:19:06Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | arize-phoenix | introduced 13.0.0, fixed 15.7.0 |  |

## Details

- Summary

A format string injection vulnerability in the applyChatTemplate GraphQL endpoint allows an attacker to read server-side environment variables, cryptographic secrets, and internal module attributes directly from the API response. On default Phoenix installations where authentication is disabled the endpoint is reachable with no credentials. On auth-enabled deployments, any account regardless of privilege level is sufficient to exploit it.

- Impact
Server filesystem paths, loaded Python module names, and internal configuration constants are fully disclosed, an attacker with network access can read the full server `os.environ` including the admin credentials hardcoded in `phoenix.auth`.

Successful exploitation allows an attacker to extract PHOENIX_SECRET, the master key used to sign all JWTs and derive the Fernet encryption key protecting stored credentials (LLM API keys, OAuth tokens). With this key, an attacker can forge admin-level session tokens and decrypt all secrets stored in the database.

- Affected Versions

First vulnerable release: arize-phoenix-v13.0.0 (2026-02-13)
Latest confirmed vulnerable release: arize-phoenix-v14.8.0 (2026-04-17)

- Affected Component
 `applyChatTemplate` GraphQL query endpoint (`src/phoenix/server/api/queries.py:1638`)
 `FStringTemplateFormatter._format()` template rendering function (`src/phoenix/utilities/template_formatters.py:272`)
 `DotDict.__getattr__()` ineffective attribute access control (`src/phoenix/utilities/template_formatters.py:90`)

- Proof of Concept
payload as txt with an image performing the exploit below.
PoC-Phoenix
- Payload:

```
{
  "query": "query($t: PromptChatTemplateInput!, $o: PromptTemplateOptions!) { applyChatTemplate(template: $t, templateOptions: $o) { messages { content { ... on TextContentPart { text { text } } } } } }",
  "variables": {
    "t": { "messages": [{ "role": "USER", "content": [{ "text": { "text": "{u.__class__.__bases__[0].__init__.__globals__[_os].environ}" } }] }] },
    "o": { "format": "F_STRING", "variables": { "u": { "x": 1 } } }
  }
}
```


- Suggested Fix

Three mitigations are recommended in combination: restrict attribute traversal at the Formatter.get_field() level (not the wrapper class), add IsAuthenticated permission to the applyChatTemplate resolver, and limit F_STRING format to trusted system-defined templates only.

Best Regards,
Omar

## References

- WEB: <https://github.com/Arize-ai/phoenix/security/advisories/GHSA-gfv3-m769-5xm3>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-53998>
- WEB: <https://github.com/Arize-ai/phoenix/pull/13197>
- WEB: <https://github.com/Arize-ai/phoenix/commit/e7224a685589f2ffae1fefcc68ff210bd6ad28b8>
- PACKAGE: <https://github.com/Arize-ai/phoenix>
- WEB: <https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-v15.7.0>
