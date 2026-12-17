---
id: "ghsa-xhcr-j4j9-3gh7"
title: "GHSA-xhcr-j4j9-3gh7: Language Servers for AWS Vulnerable to Arbitrary Code Execution"
aliases:
  - "GHSA-xhcr-j4j9-3gh7"
  - "CVE-2026-12957"
order: 79739075
ghsa:
  id: "GHSA-xhcr-j4j9-3gh7"
  severity: "HIGH"
  published: "2026-09-24T19:13:53Z"
  modified: "2026-09-24T19:13:53Z"
  ecosystems:
    - "npm"
  packages:
    - "@aws/lsp-codewhisperer"
  cwes:
    - "CWE-732"
---

# GHSA-xhcr-j4j9-3gh7: Language Servers for AWS Vulnerable to Arbitrary Code Execution

| Field | Value |
| --- | --- |
| Advisory | GHSA-xhcr-j4j9-3gh7 |
| Aliases | CVE-2026-12957 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:L/AC:L/AT:N/PR:N/UI:P/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-732](https://cwe.mitre.org/data/definitions/732.html) |
| Published | 2026-09-24T19:13:53Z |
| Modified | 2026-09-24T19:13:53Z |
| Reviewed by GitHub | 2026-09-24T19:13:53Z |
| Published by NVD | 2026-06-23T17:16:40Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @aws/lsp-codewhisperer | introduced 0, fixed 0.0.113 |  |

## Details

##### Summary
Language Servers for AWS (the aws/language-servers project) provide the underlying language-server runtime that powers Amazon Q Developer's AI coding assistance across its IDE plugins (Visual Studio Code, JetBrains, Eclipse, and
Visual Studio).

Improper trust boundary enforcement in Language Servers for AWS may allow for arbitrary code execution. If a local user opens a maliciously crafted workspace, any commands within the project configuration files may be automatically
executed.

##### Impact

When a local user opens a maliciously crafted workspace and trusts it when prompted, commands defined in the workspace's project-level configuration files may be executed automatically, resulting in arbitrary code execution on the
user's host.

This issue is triggered when a user opens a workspace, trusts it, and the agent subsequently executes commands defined in the project-level configuration files.


Impacted versions: Language Servers for AWS version <1.65.0.

##### Patches
This issue has been addressed in Language Servers for AWS version 1.65.0. We recommend upgrading to the latest version and ensuring any forked or derivative code is patched to incorporate the new fixes. 

##### Workarounds
No workarounds are available.

##### References
If you have any questions or comments about this advisory, AWS Security asks that you contact them via their [vulnerability reporting page](https://aws.amazon.com/security/vulnerability-reporting) or directly via email to [aws-security@amazon.com](mailto:aws-security@amazon.com). Please do not create a public GitHub issue.

##### Acknowledgement 

AWS Security would like to thank Wiz and Maor Dokhanian for collaborating on this issue through the coordinated vulnerability disclosure process.

## References

- WEB: <https://github.com/aws/language-servers/security/advisories/GHSA-xhcr-j4j9-3gh7>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-12957>
- WEB: <https://github.com/Amazon-Q-Developer/language-servers/pull/2708>
- WEB: <https://github.com/Amazon-Q-Developer/language-servers/pull/2711>
- WEB: <https://github.com/Amazon-Q-Developer/language-servers/commit/7b8595a4e638562f79d5f71dcf22b0c700490458>
- WEB: <https://github.com/Amazon-Q-Developer/language-servers/commit/f5aa1a3b25aa38bfe8dd0e830b5839e1cea1d410>
- WEB: <https://aws.amazon.com/security/security-bulletins/2026-047-aws>
- WEB: <https://github.com/Amazon-Q-Developer/language-servers/releases/tag/agentic-rc-1.65.0>
- PACKAGE: <https://github.com/aws/language-servers>
