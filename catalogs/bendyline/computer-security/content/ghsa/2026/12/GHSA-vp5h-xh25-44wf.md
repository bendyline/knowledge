---
id: "ghsa-vp5h-xh25-44wf"
title: "GHSA-vp5h-xh25-44wf: MPP EVM payment proofs can be replayed across challenges"
aliases:
  - "GHSA-vp5h-xh25-44wf"
order: 79738784
ghsa:
  id: "GHSA-vp5h-xh25-44wf"
  severity: "HIGH"
  published: "2026-12-15T16:57:31Z"
  modified: "2026-12-15T16:57:32Z"
  ecosystems:
    - "Hex"
  packages:
    - "mpp"
  cwes:
    - "CWE-294"
---

# GHSA-vp5h-xh25-44wf: MPP EVM payment proofs can be replayed across challenges

| Field | Value |
| --- | --- |
| Advisory | GHSA-vp5h-xh25-44wf |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-294](https://cwe.mitre.org/data/definitions/294.html) |
| Published | 2026-12-15T16:57:31Z |
| Modified | 2026-12-15T16:57:32Z |
| Reviewed by GitHub | 2026-12-15T16:57:31Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Hex | mpp | introduced 0.3.0, fixed 0.6.3 |  |

## Details

#### Impact

`MPP.Methods.EVM.verify/2` (up to and including v0.6.2) verified an already-broadcast on-chain payment by fetching the transaction receipt and matching a transfer purely on `token`/`to`/`amount` (ERC-20) or `to`/`value` (native). It performed **no single-use binding** of the transaction-hash proof to a challenge or to prior use.

The generic `MPP.Plug` dedup store keys on `challenge.id`, which is freshly generated per 402 response, so it did **not** prevent reuse of the same settled transaction hash. On a static-price route, one historical transfer matching the charge's `token`/`to`/`amount` could therefore satisfy an unbounded number of future charges (payment-proof replay). Unlike the Tempo method — which enforces single-use via an attribution-memo binding plus an optional tx-hash dedup store — the EVM method had neither guard.

#### Patch

The EVM method now supports an optional `"store"` config (a module implementing `MPP.Tempo.Store`, or `{MPP.Tempo.ConCacheStore, opts}`) that makes each on-chain transaction hash single-use: the canonical (lowercased) hash is checked before verification and atomically committed (`check_and_mark/2`, with a non-atomic `put/2` fallback) after successful verification — keyed on the tx hash, not the per-402 challenge id. Store misconfiguration is rejected at init via `validate_config!`.

#### Residual limitation

With a store configured each transaction is single-use, but the hash-pointer credential carries no on-chain binding to a specific challenge, so on its first presentation any unrelated transfer matching `token`/`to`/`amount` is accepted. Per-challenge on-chain attribution is provided by the EIP-3009 authorization path (nonce = keccak256(challengeId ‖ realm)), tracked as a separate roadmap item.

#### Workarounds

Use per-challenge/single-use pricing, a short challenge expiry, or the Tempo method for on-chain payments until upgraded; after upgrading, configure a dedup `"store"` with a TTL >= the challenge expiry.

## References

- WEB: <https://github.com/ZenHive/mpp/security/advisories/GHSA-vp5h-xh25-44wf>
- WEB: <https://github.com/ZenHive/mpp/commit/ecc038088b1cda09ad8a84acc6cc112addb4a68f>
- PACKAGE: <https://github.com/ZenHive/mpp>
- WEB: <https://github.com/ZenHive/mpp/tree/v0.6.3>

## Additional data

- **aliases**: (none)
