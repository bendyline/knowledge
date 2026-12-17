---
id: "ghsa-8ffr-xgwf-xj56"
title: "GHSA-8ffr-xgwf-xj56: aws-smithy-json: Uncontrolled recursion in the aws-smithy-json unknown-key skip path allows unauthenticated remote denial of service in smithy-rs generated servers"
aliases:
  - "GHSA-8ffr-xgwf-xj56"
  - "CVE-2026-18140"
order: 79738997
ghsa:
  id: "GHSA-8ffr-xgwf-xj56"
  severity: "HIGH"
  published: "2026-10-02T22:44:52Z"
  modified: "2026-10-02T22:44:52Z"
  ecosystems:
    - "crates.io"
  packages:
    - "aws-smithy-json"
  cwes:
    - "CWE-674"
---

# GHSA-8ffr-xgwf-xj56: aws-smithy-json: Uncontrolled recursion in the aws-smithy-json unknown-key skip path allows unauthenticated remote denial of service in smithy-rs generated servers

| Field | Value |
| --- | --- |
| Advisory | GHSA-8ffr-xgwf-xj56 |
| Aliases | CVE-2026-18140 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-674](https://cwe.mitre.org/data/definitions/674.html) |
| Published | 2026-10-02T22:44:52Z |
| Modified | 2026-10-02T22:44:52Z |
| Reviewed by GitHub | 2026-10-02T22:44:52Z |
| Published by NVD | 2026-07-30T19:17:26Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| crates.io | aws-smithy-json | introduced 0, fixed 0.62.7 | \<= 0.62.6 |

## Details

##### Summary
Smithy-RS is a Rust code generation and runtime framework that generates HTTP clients and servers from Smithy interface definitions, powering the AWS SDK for Rust and custom service implementations. An issue exists which allows uncontrolled recursion in the unknown-key skip path of the Amazon aws-smithy-json runtime crate in versions 0.62.6 and earlier.

##### Impact
Uncontrolled recursion in the unknown-key skip path of the aws-smithy-json runtime crate before 0.62.7, which the smithy-rs code generator invokes from every generated struct deserializer, might allow remote unauthenticated users to cause a denial of service (process abort via stack exhaustion) via a single small HTTP request containing deeply nested JSON to a smithy-rs generated server.

Impacted versions: aws-smithy-json <= 0.62.6

##### Patches
This issue has been addressed in aws-smithy-json version 0.62.7. We recommend upgrading to the latest version and ensuring any forked or derivative code is patched to incorporate the new fixes.

##### Workarounds
There are no workarounds besides updating to the patched version.

##### References
If you have any questions or comments about this advisory, AWS asks that you contact [AWS/Amazon] Security via their [vulnerability reporting page](https://aws.amazon.com/security/vulnerability-reporting) or directly via email to [aws-security@amazon.com](mailto:aws-security@amazon.com). Please do not create a public GitHub issue.

## References

- WEB: <https://github.com/smithy-lang/smithy-rs/security/advisories/GHSA-8ffr-xgwf-xj56>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-18140>
- WEB: <https://github.com/smithy-lang/smithy-rs/pull/4685>
- WEB: <https://github.com/smithy-lang/smithy-rs/commit/8f0882046c467981ba5b4fd91a10befa96bd262f>
- WEB: <https://aws.amazon.com/security/security-bulletins/2026-067-aws>
- WEB: <https://crates.io/crates/aws-smithy-json/0.62.7>
- PACKAGE: <https://github.com/smithy-lang/smithy-rs>
