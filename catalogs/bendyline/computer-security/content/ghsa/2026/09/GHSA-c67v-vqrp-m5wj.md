---
id: "ghsa-c67v-vqrp-m5wj"
title: "GHSA-c67v-vqrp-m5wj: djust: Unsigned client state snapshot is restored as trusted view state (privilege escalation / state injection)"
aliases:
  - "GHSA-c67v-vqrp-m5wj"
  - "CVE-2026-61591"
order: 79739083
ghsa:
  id: "GHSA-c67v-vqrp-m5wj"
  severity: "HIGH"
  published: "2026-09-16T21:56:12Z"
  modified: "2026-09-16T21:56:12Z"
  ecosystems:
    - "PyPI"
  packages:
    - "djust"
  cwes:
    - "CWE-345"
    - "CWE-915"
---

# GHSA-c67v-vqrp-m5wj: djust: Unsigned client state snapshot is restored as trusted view state (privilege escalation / state injection)

| Field | Value |
| --- | --- |
| Advisory | GHSA-c67v-vqrp-m5wj |
| Aliases | CVE-2026-61591 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-345](https://cwe.mitre.org/data/definitions/345.html), [CWE-915](https://cwe.mitre.org/data/definitions/915.html) |
| Published | 2026-09-16T21:56:12Z |
| Modified | 2026-09-16T21:56:12Z |
| Reviewed by GitHub | 2026-09-16T21:56:12Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | djust | introduced 0, fixed 1.0.7 |  |

## Details

##### Impact
For views that opt into state snapshots, the snapshot `state_json` embedded in the client page was restored on reconnect as **trusted** view state with no integrity check. A client could edit the unsigned `state_json` in their page and return it in the reconnect mount frame to **inject arbitrary view attributes** — e.g. flip `is_admin` to `True`, or change `account_id` / `balance` — escalating privilege or tampering with business state held in public view attributes (the normal djust pattern).

##### Patches
Fixed in **djust 1.0.7**. State snapshots are signed; unsigned or forged snapshots are rejected on the back-navigation restore path.

##### Workarounds
Do not enable state snapshots; do not hold authorization/ownership state in public view attributes.

## References

- WEB: <https://github.com/djust-org/djust/security/advisories/GHSA-c67v-vqrp-m5wj>
- PACKAGE: <https://github.com/djust-org/djust>
- WEB: <https://github.com/djust-org/djust/releases/tag/v1.0.7>
