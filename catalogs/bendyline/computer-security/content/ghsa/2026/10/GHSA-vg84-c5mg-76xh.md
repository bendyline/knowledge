---
id: "ghsa-vg84-c5mg-76xh"
title: "GHSA-vg84-c5mg-76xh: CTFer.io's CTFd Terraform Provider allows a local or remote attacker to read team passwords in state as non sensitive values"
aliases:
  - "GHSA-vg84-c5mg-76xh"
  - "CVE-2026-116683"
order: 79738972
ghsa:
  id: "GHSA-vg84-c5mg-76xh"
  severity: "HIGH"
  published: "2026-10-27T19:00:50Z"
  modified: "2026-10-27T19:00:51Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/ctfer-io/terraform-provider-ctfd"
    - "github.com/ctfer-io/terraform-provider-ctfd/v2"
  cwes:
    - "CWE-522"
---

# GHSA-vg84-c5mg-76xh: CTFer.io's CTFd Terraform Provider allows a local or remote attacker to read team passwords in state as non sensitive values

| Field | Value |
| --- | --- |
| Advisory | GHSA-vg84-c5mg-76xh |
| Aliases | CVE-2026-116683 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:N/VA:N/SC:N/SI:L/SA:N` |
| Weaknesses | [CWE-522](https://cwe.mitre.org/data/definitions/522.html) |
| Published | 2026-10-27T19:00:50Z |
| Modified | 2026-10-27T19:00:51Z |
| Reviewed by GitHub | 2026-10-27T19:00:50Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/ctfer-io/terraform-provider-ctfd | introduced 0.1.5, last_affected 1.1.0 |  |
| Go | github.com/ctfer-io/terraform-provider-ctfd/v2 | introduced 0, fixed 2.8.2 |  |

## Details

##### Impact

CTFer.io's CTFd Terraform Provider stores `ctfd_team.password` as non-sensitive values (CWE-522). A local or remote attacker, who can have access to the Terraform state, can read team passwords without the need for the state password for decryption.

##### Patches

Patched in v2.8.2.

##### Workarounds

No workaround exist, yet CTFer.io recommends you keep your state in safe environments with a limited set of users who can access it as a good practice to avoid exploitation of this vulnerability.

## References

- WEB: <https://github.com/ctfer-io/terraform-provider-ctfd/security/advisories/GHSA-vg84-c5mg-76xh>
- WEB: <https://github.com/ctfer-io/terraform-provider-ctfd/pull/376>
- WEB: <https://github.com/ctfer-io/terraform-provider-ctfd/commit/b4acaef1df23ea3ca36936fc2d8ef8d157a58e04>
- PACKAGE: <https://github.com/ctfer-io/terraform-provider-ctfd>
- WEB: <https://github.com/ctfer-io/terraform-provider-ctfd/releases/tag/v2.8.2>
