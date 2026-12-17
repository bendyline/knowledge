---
id: "ghsa-29h2-jr22-frmh"
title: "GHSA-29h2-jr22-frmh: OpenZeppelin Confidential Contracts `VestingWalletConfidential`: a malicious ERC-7984 token is able to extract private data from the vesting wallet"
aliases:
  - "GHSA-29h2-jr22-frmh"
order: 79739074
ghsa:
  id: "GHSA-29h2-jr22-frmh"
  severity: "HIGH"
  published: "2026-09-25T19:31:08Z"
  modified: "2026-09-25T19:31:08Z"
  ecosystems:
    - "npm"
  packages:
    - "@openzeppelin/confidential-contracts"
  cwes:
    - "CWE-284"
---

# GHSA-29h2-jr22-frmh: OpenZeppelin Confidential Contracts \`VestingWalletConfidential\`: a malicious ERC-7984 token is able to extract private data from the vesting wallet

| Field | Value |
| --- | --- |
| Advisory | GHSA-29h2-jr22-frmh |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-284](https://cwe.mitre.org/data/definitions/284.html) |
| Published | 2026-09-25T19:31:08Z |
| Modified | 2026-09-25T19:31:08Z |
| Reviewed by GitHub | 2026-09-25T19:31:08Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @openzeppelin/confidential-contracts | introduced 0, fixed 0.3.2 |  |
| npm | @openzeppelin/confidential-contracts | introduced 0.4.0-rc.0, fixed 0.4.2 |  |
| npm | @openzeppelin/confidential-contracts | introduced 0.5.0-rc.0, fixed 0.5.2 |  |

## Details

##### Impact

Two locations consume an encrypted handle returned by an untrusted external party and use it without verifying that the party is ACL-authorized on it.

###### `VestingWalletConfidential`

Malicious users can call `release` with a malicious token. This token could return an alternative handle on `confidentialBalanceOf`, which represents the balance of the vesting wallet on an alternative ERC-7984 token (or any other handle that the vesting wallet has access to). The vesting wallet does not check that the token has ACL access and grants access to a new handle derived from the returned handle.

Effectively, this bug allows a malicious user to gain information about any private `euint64` handle that the vesting wallet has access to via a malicious ERC-7984 token. There is no loss of funds.

###### ERC7984

On a transfer with callback, `ERC7984` uses the `ebool` returned by the
recipient's `IERC7984Receiver.onConfidentialTransferReceived` to drive the refund
logic, without checking that the recipient has ACL access to it. A malicious recipient
can return any `ebool` the token has access to and recover its plaintext from the
refund result, which the token grants the caller access to. The leak is limited
to `ebool` handles (the value is only used as an `FHE.select` condition), and
there is no loss of funds.

##### Patches

Both issues were fixed in the same patch releases: v0.5.2, v0.4.2, v0.3.2

- `VestingWalletConfidential`: 93e75ceed2b9648f53f9d133f431064353456805 (#423).
- `ERC7984` transfer callback: fe0863af2c9dce7614acce98720a913bf6a767a5 (#428), with follow-up ee47edf189ab681cebdad18bfb53dee541987be2 (#431) permitting an uninitialized returned handle.

## References

- WEB: <https://github.com/OpenZeppelin/openzeppelin-confidential-contracts/security/advisories/GHSA-29h2-jr22-frmh>
- WEB: <https://github.com/OpenZeppelin/openzeppelin-confidential-contracts/pull/423>
- WEB: <https://github.com/OpenZeppelin/openzeppelin-confidential-contracts/pull/428>
- WEB: <https://github.com/OpenZeppelin/openzeppelin-confidential-contracts/pull/431>
- WEB: <https://github.com/OpenZeppelin/openzeppelin-confidential-contracts/commit/93e75ceed2b9648f53f9d133f431064353456805>
- WEB: <https://github.com/OpenZeppelin/openzeppelin-confidential-contracts/commit/ee47edf189ab681cebdad18bfb53dee541987be2>
- WEB: <https://github.com/OpenZeppelin/openzeppelin-confidential-contracts/commit/fe0863af2c9dce7614acce98720a913bf6a767a5>
- PACKAGE: <https://github.com/OpenZeppelin/openzeppelin-confidential-contracts>
- WEB: <https://github.com/OpenZeppelin/openzeppelin-confidential-contracts/releases/tag/v0.3.2>
- WEB: <https://github.com/OpenZeppelin/openzeppelin-confidential-contracts/releases/tag/v0.4.2>
- WEB: <https://github.com/OpenZeppelin/openzeppelin-confidential-contracts/releases/tag/v0.5.2>

## Additional data

- **aliases**: (none)
