---
id: "ghsa-jg6q-3qfh-r9f8"
title: "GHSA-jg6q-3qfh-r9f8: mppx-condition-gate: Free-access path grants on a self-declared wallet without proving control"
aliases:
  - "GHSA-jg6q-3qfh-r9f8"
  - "CVE-2026-104891"
order: 79738992
ghsa:
  id: "GHSA-jg6q-3qfh-r9f8"
  severity: "HIGH"
  published: "2026-10-07T18:03:42Z"
  modified: "2026-10-07T18:03:42Z"
  ecosystems:
    - "npm"
  packages:
    - "@insumermodel/mppx-condition-gate"
    - "@insumermodel/mppx-token-gate"
  cwes:
    - "CWE-290"
    - "CWE-863"
---

# GHSA-jg6q-3qfh-r9f8: mppx-condition-gate: Free-access path grants on a self-declared wallet without proving control

| Field | Value |
| --- | --- |
| Advisory | GHSA-jg6q-3qfh-r9f8 |
| Aliases | CVE-2026-104891 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N` |
| Weaknesses | [CWE-290](https://cwe.mitre.org/data/definitions/290.html), [CWE-863](https://cwe.mitre.org/data/definitions/863.html) |
| Published | 2026-10-07T18:03:42Z |
| Modified | 2026-10-07T18:03:42Z |
| Reviewed by GitHub | 2026-10-07T18:03:42Z |
| Published by NVD | 2026-10-05T16:17:06Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @insumermodel/mppx-condition-gate | introduced 0, fixed 3.0.0 | \<= 2.0.3 |
| npm | @insumermodel/mppx-token-gate | introduced 0, fixed 1.0.4 | \<= 1.0.3 |

## Details

##### Impact

Both packages wrap an `mppx` payment method so that a wallet meeting on-chain conditions is granted free access instead of being charged.

The free-access path reads the payer address from `credential.source` — a client-supplied DID in the payment credential — asks InsumerAPI whether that address satisfies the configured conditions, and on a pass returns a successful receipt **without ever calling the wrapped payment verifier**. Nothing in that path establishes that the caller controls the wallet it named.

Because qualifying wallets are public chain state, an attacker does not need to guess one. Naming any qualifying address in `credential.source` is sufficient to obtain free access to a route that should have been paid for. An in-process cache (default TTL 300s, keyed on wallet and conditions) then re-serves the grant without re-evaluating.

mppx documents this requirement explicitly. Its type definitions describe `source` as "an asserted identity, not independent proof of control", and state that methods relying on it "must validate the relationship to the credential payload". These packages did not.

**This is a defect in these wrapper packages, not in the attestation they consume.** The attestation answers one question — does this wallet satisfy these conditions — and answered it honestly about the address it was given. Binding that address to the caller was the wrapper's responsibility.

##### Affected versions

Every published version of both packages is affected. The vulnerable control flow is present from the first release of each.

##### Patches

Fixed releases will not grant free access unless the payer has been proven, and fall through to the paid path wherever no proven payer is available.

##### Workarounds

Remove the condition gate from the payment method until a fixed version is installed, so all requests take the normal paid path. Alternatively, ensure the wrapped payment method has already bound the credential to the payer before the gate is consulted.

##### Credit

Reported by @chenshj73, who identified the issue, traced the exact code path, and proposed correct remediations.

## References

- WEB: <https://github.com/douglasborthwick-crypto/mppx-condition-gate/security/advisories/GHSA-jg6q-3qfh-r9f8>
- WEB: <https://github.com/insumerapi/mppx-condition-gate/security/advisories/GHSA-jg6q-3qfh-r9f8>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-104891>
- WEB: <https://github.com/insumerapi/mppx-condition-gate/commit/b1d9935a57ba6d32da49eead1bfb459ad0cd55ab>
- WEB: <https://github.com/insumerapi/mppx-condition-gate/commit/ec43a2fcd443a0fa102b6d4203abed2b785bd954>
- PACKAGE: <https://github.com/douglasborthwick-crypto/mppx-condition-gate>
