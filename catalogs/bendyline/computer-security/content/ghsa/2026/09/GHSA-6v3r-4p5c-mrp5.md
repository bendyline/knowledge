---
id: "ghsa-6v3r-4p5c-mrp5"
title: "GHSA-6v3r-4p5c-mrp5: Language Servers for AWS vulnerable to arbitrary file write"
aliases:
  - "GHSA-6v3r-4p5c-mrp5"
  - "CVE-2026-12958"
order: 79739075
ghsa:
  id: "GHSA-6v3r-4p5c-mrp5"
  severity: "HIGH"
  published: "2026-09-24T19:15:39Z"
  modified: "2026-09-24T19:15:40Z"
  ecosystems:
    - "npm"
  packages:
    - "@aws/lsp-codewhisperer"
  cwes:
    - "CWE-61"
---

# GHSA-6v3r-4p5c-mrp5: Language Servers for AWS vulnerable to arbitrary file write

| Field | Value |
| --- | --- |
| Advisory | GHSA-6v3r-4p5c-mrp5 |
| Aliases | CVE-2026-12958 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:L/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:L/AC:L/AT:N/PR:N/UI:P/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-61](https://cwe.mitre.org/data/definitions/61.html) |
| Published | 2026-09-24T19:15:39Z |
| Modified | 2026-09-24T19:15:40Z |
| Reviewed by GitHub | 2026-09-24T19:15:39Z |
| Published by NVD | 2026-06-23T17:16:41Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @aws/lsp-codewhisperer | introduced 0, fixed 0.0.117 |  |

## Details

#### Summary
Language Servers for AWS (the aws/language-servers project) provides the Language Server Protocol implementations that power AWS developer tooling, including the Amazon Q Developer agentic chat experience, across IDEs such as VS Code, JetBrains, Visual Studio, and Eclipse.

Missing symlink validation in Language Servers for AWS may allow an arbitrary file write outside of the workspace trust boundary. This may occur when a local user opens a workspace containing a maliciously crafted symlink that resolves to a file path outside the workspace trust boundary.

#### Impact

If a user opens a maliciously crafted workspace containing a symlink that resides within the workspace but resolves to a location outside the workspace trust boundary, the agent may follow that symlink and write to the external location without prompting the user for approval. This can result in the modification of files outside the intended workspace boundary.

This issue is triggered when a user opens a workspace, trusts it, and the agent subsequently writes to a path within that workspace.

Impacted versions: Language Servers for AWS version <1.69.0.

#### Patches
This issue has been addressed in AWS Language Servers version 1.69.0. We recommend upgrading to the latest version and ensuring any forked or derivative code is patched to incorporate the new fixes. 

#### Workarounds
No workarounds are available.

#### References
If you have any questions or comments about this advisory, AWS Security ask that you contact them via their [vulnerability reporting page](https://aws.amazon.com/security/vulnerability-reporting) or directly via email to [aws-security@amazon.com](mailto:aws-security@amazon.com). Please do not create a public GitHub issue.

#### Acknowledgement 

AWS Security would like to thank Wiz and Maor Dokhanian for collaborating on this issue through the coordinated vulnerability disclosure process.

## References

- WEB: <https://github.com/aws/language-servers/security/advisories/GHSA-6v3r-4p5c-mrp5>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-12958>
- WEB: <https://github.com/Amazon-Q-Developer/language-servers/pull/2742>
- WEB: <https://github.com/Amazon-Q-Developer/language-servers/commit/6c279b083cc192aa5df1f38c2c185576fd5234f5>
- WEB: <https://aws.amazon.com/security/security-bulletins/2026-047-aws>
- WEB: <https://github.com/Amazon-Q-Developer/language-servers/releases/tag/agentic-rc-1.69.0>
- WEB: <https://github.com/Amazon-Q-Developer/language-servers/releases/tag/lsp-codewhisperer/v0.0.117>
- PACKAGE: <https://github.com/aws/language-servers>
