---
id: "ghsa-2c7x-4vwq-c58v"
title: "GHSA-2c7x-4vwq-c58v: secon-tool: Signature Verification Bypass via Unsigned CMS Message"
aliases:
  - "GHSA-2c7x-4vwq-c58v"
  - "CVE-2026-62358"
order: 79738788
ghsa:
  id: "GHSA-2c7x-4vwq-c58v"
  severity: "HIGH"
  published: "2026-12-11T00:22:27Z"
  modified: "2026-12-11T00:22:28Z"
  ecosystems:
    - "Maven"
  packages:
    - "de.tk.opensource:secon-tool"
  cwes:
    - "CWE-347"
---

# GHSA-2c7x-4vwq-c58v: secon-tool: Signature Verification Bypass via Unsigned CMS Message

| Field | Value |
| --- | --- |
| Advisory | GHSA-2c7x-4vwq-c58v |
| Aliases | CVE-2026-62358 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:H/A:N` |
| Weaknesses | [CWE-347](https://cwe.mitre.org/data/definitions/347.html) |
| Published | 2026-12-11T00:22:27Z |
| Modified | 2026-12-11T00:22:28Z |
| Reviewed by GitHub | 2026-12-11T00:22:27Z |
| Published by NVD | 2026-12-09T21:41:48Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `de.tk.opensource:secon-tool` | introduced 0, fixed 1.2.2 |  |

## Details

##### Impact
A signature‑verification bypass accepts unsigned CMS messages as genuine.

Who is impacted?
– Any client that uses secon‑tool ≤ v1.2.1 to process inbound messages signed and encrypted using the GKV SECON security interface (Anlage 16)
– Deployments that gate submission at the transport layer (enrolled-sender certificate) are less exposed; the library-level defect remains, but the unauthenticated-outsider path is closed at the transport gate.

Consequence
– An attacker who knows the recipient’s public encryption certificate can inject arbitrary, unauthenticated payloads. The recipient treats the payload as if it were signed by a trusted sender.

##### Patches
Fixed versions: >= 1.2.2

What the fix does
– _DefaultSubscriber_ now validates that the _SignerInfo_ collection is non‑empty and throws an exception when it is not. This restores the mandatory “at least one signer” requirement stipulated by Anlage 16 §3.1.

##### Workarounds
1. **Transport-level sender authentication** – where the submission channel (e.g. an enrollment-gated GKV transport) gates delivery behind a sender certificate, an unauthenticated outsider cannot reach the verification path.

2. **Pre‑validation** – Reject any inbound CMS `SignedData` whose `signerInfos` set is empty **before** invoking `secon‑tool`.


##### Related
[GKV - Anlage 16 -SECON Security Schnittstelle](https://www.gkv-datenaustausch.de/media/dokumente/standards_und_normen/technische_spezifikationen/Anlage_16_-_Security_Schnittstelle.pdf)

Machine Spirits Advisory MS-SECON-d8f902 https://machinespirits.com/advisory/d8f902/

## References

- WEB: <https://github.com/DieTechniker/secon-tool/security/advisories/GHSA-2c7x-4vwq-c58v>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-62358>
- WEB: <https://github.com/DieTechniker/secon-tool/pull/60>
- WEB: <https://github.com/DieTechniker/secon-tool/commit/d969689080ec3fe087b903e02792dddb1522b034>
- PACKAGE: <https://github.com/DieTechniker/secon-tool>
- WEB: <https://github.com/DieTechniker/secon-tool/releases/tag/1.2.2>
- WEB: <https://www.machinespirits.com/advisory/d8f902>
