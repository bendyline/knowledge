---
id: "ghsa-w3rp-4cm2-4wgc"
title: "GHSA-w3rp-4cm2-4wgc: ixo Blockchain x/bonds DID-resolved payer drain + x/entity ICA authorization bypass"
aliases:
  - "GHSA-w3rp-4cm2-4wgc"
  - "CVE-2026-61604"
order: 79739075
ghsa:
  id: "GHSA-w3rp-4cm2-4wgc"
  severity: "CRITICAL"
  published: "2026-09-24T19:22:53Z"
  modified: "2026-09-24T19:22:53Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/ixofoundation/ixo-blockchain/v8"
    - "github.com/ixofoundation/ixo-blockchain/v7"
    - "github.com/ixofoundation/ixo-blockchain/v6"
    - "github.com/ixofoundation/ixo-blockchain/v5"
    - "github.com/ixofoundation/ixo-blockchain/v4"
    - "github.com/ixofoundation/ixo-blockchain/v3"
    - "github.com/ixofoundation/ixo-blockchain"
  cwes:
    - "CWE-285"
    - "CWE-862"
---

# GHSA-w3rp-4cm2-4wgc: ixo Blockchain x/bonds DID-resolved payer drain + x/entity ICA authorization bypass

| Field | Value |
| --- | --- |
| Advisory | GHSA-w3rp-4cm2-4wgc |
| Aliases | CVE-2026-61604 |
| GitHub severity | CRITICAL |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-285](https://cwe.mitre.org/data/definitions/285.html), [CWE-862](https://cwe.mitre.org/data/definitions/862.html) |
| Published | 2026-09-24T19:22:53Z |
| Modified | 2026-09-24T19:22:53Z |
| Reviewed by GitHub | 2026-09-24T19:22:53Z |
| Published by NVD | 2026-09-24T18:17:15Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/ixofoundation/ixo-blockchain/v8 | introduced 0, fixed 8.0.0 |  |
| Go | github.com/ixofoundation/ixo-blockchain/v7 | introduced 0, last_affected 7.0.0 |  |
| Go | github.com/ixofoundation/ixo-blockchain/v6 | introduced 0, last_affected 6.0.1 |  |
| Go | github.com/ixofoundation/ixo-blockchain/v5 | introduced 0, last_affected 5.0.0 |  |
| Go | github.com/ixofoundation/ixo-blockchain/v4 | introduced 0, last_affected 4.0.0 |  |
| Go | github.com/ixofoundation/ixo-blockchain/v3 | introduced 0, last_affected 3.0.0 |  |
| Go | github.com/ixofoundation/ixo-blockchain | introduced 0, last_affected 1.6.0 |  |

## Details

Impact

  Type: Improper authorization leading to unauthorized movement of user funds.

  The x/bonds module moved funds from an address that was resolved from a DID verification method, without verifying that the resolved address belonged to the transaction signer. Affected handlers included MsgMakeOutcomePayment, MsgBuy, MsgSell, MsgSwap, and MsgWithdrawShare, as well as the batch order processor.

  Because any account may list an arbitrary blockchainAccountID as a verification method on a DID it controls (without the consent of that address's owner), an attacker could register victims' addresses as verification methods on their own DID and then move the victims' balances into a bond the attacker controlled — later withdrawing and bridging the proceeds off-chain.

  This was exploited on ixo mainnet (ixo-5) on 2026-06-20. The attack required no victim keys, signatures, or system compromise — any account holding a balance in a token a bond could use was at risk.

  Patches

  Fixed in v8.0.0, delivered via the on-chain v8 software-upgrade. The x/bonds module is disabled: every bonds message is rejected on all routes (top-level, authz, CosmWasm, and ICA), and the bonds batch EndBlocker is a no-op so no further reserve movements can occur.

  All node operators and validators must upgrade to v8.0.0. The flaw is in chain state-machine logic and can only be remediated by running the patched binary.

  Workarounds

  There is no application-level workaround. The vulnerability is in consensus logic; remediation requires the network to run the patched (v8.0.0) binary. The bonds module remains disabled in v8.0.0 and will only be re-enabled in a future release once the signer-authorization model has been corrected.

## References

- WEB: <https://github.com/ixofoundation/ixo-blockchain/security/advisories/GHSA-w3rp-4cm2-4wgc>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-61604>
- WEB: <https://github.com/ixofoundation/ixo-blockchain/pull/534>
- WEB: <https://github.com/ixofoundation/ixo-blockchain/commit/09a51da9a512779d1fb16c9a11e113f760a70921>
- PACKAGE: <https://github.com/ixofoundation/ixo-blockchain>
- WEB: <https://github.com/ixofoundation/ixo-blockchain/releases/tag/v8.0.0>
