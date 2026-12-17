---
id: "ghsa-36f9-7rg5-cpf8"
title: "GHSA-36f9-7rg5-cpf8: `@bsv/wallet-toolbox` / `-client` / `-mobile` don't verify storage-supplied recipient output scripts against caller-requested outputs in createAction"
aliases:
  - "GHSA-36f9-7rg5-cpf8"
  - "CVE-2026-56744"
order: 79739075
ghsa:
  id: "GHSA-36f9-7rg5-cpf8"
  severity: "HIGH"
  published: "2026-09-24T19:32:00Z"
  modified: "2026-09-24T19:32:00Z"
  ecosystems:
    - "npm"
  packages:
    - "@bsv/wallet-toolbox"
    - "@bsv/wallet-toolbox-client"
    - "@bsv/wallet-toolbox-mobile"
  cwes:
    - "CWE-1288"
---

# GHSA-36f9-7rg5-cpf8: \`@bsv/wallet-toolbox\` / \`-client\` / \`-mobile\` don't verify storage-supplied recipient output scripts against caller-requested outputs in createAction

| Field | Value |
| --- | --- |
| Advisory | GHSA-36f9-7rg5-cpf8 |
| Aliases | CVE-2026-56744 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-1288](https://cwe.mitre.org/data/definitions/1288.html) |
| Published | 2026-09-24T19:32:00Z |
| Modified | 2026-09-24T19:32:00Z |
| Reviewed by GitHub | 2026-09-24T19:32:00Z |
| Published by NVD | 2026-09-24T17:17:05Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @bsv/wallet-toolbox | introduced 1.1.47, fixed 2.4.0 |  |
| npm | @bsv/wallet-toolbox-client | introduced 1.1.47, fixed 2.4.0 |  |
| npm | @bsv/wallet-toolbox-mobile | introduced 1.3.21, fixed 2.4.0 |  |

## Details

Reported by @echennells (Eric Chennells). Migrated from public issue #191 to a private advisory.

**Affected:** `@bsv/wallet-toolbox` / `-client` / `-mobile`. Verified in `2.1.21` and `2.1.21-parity-fix.2`; the relevant code is the same at current HEAD

**Summary:**
When `createAction` runs against a remote `StorageClient`, the storage server returns the outputs to build. `buildSignableTransaction` takes each non-change output's `lockingScript` from the storage response and signs it, without comparing it to the `lockingScript` the caller supplied in `args.outputs`. `WalletPermissionsManager.createAction` parses the built transaction and has `args.outputs` available, but uses the tx only for `inputs` and `getFee()`; it does not inspect `tx.outputs`. A storage provider that returns a different recipient script than requested will therefore have that script signed and broadcast, while the calling app and UI still show the originally requested recipient.

**Relevant code:**
 - `signer/methods/buildSignableTransaction.js` — non-change output `lockingScript = asBsvSdkScript(out.lockingScript)`, sourced from the storage response; `args.outputs` is not consulted.
 - `WalletPermissionsManager.js` `createAction` — parses the built tx, derives spend from `args.outputs` satoshis + `tx.getFee()`, reads `tx.inputs`; does not read `tx.outputs`.
 - `signer/methods/signAction.js`, `completeSignedTransaction.js` — sign the as-built tx; no output comparison.

**Context:**
Remote storage is a supported, default configuration (`StorageClient` over BRC-103 `AuthFetch`, default endpoint `storage.babbage.systems`, optional payment middleware). The mutual auth establishes the storage server's identity and protects the channel, but the contents it returns are not validated against the request. The attacker is the storage operator, or anyone who compromises it — not a passive network MITM. (`StorageServer.processAction` does compare the signed rawTx outputs to what storage stored, so a response-only MITM is rejected; an operator stores the substituted script from the start.)

**Proof of concept:**
We ran a storage server that returns a substituted recipient output, and pointed a current yours-wallet build at it as its active storage provider. With the wallet otherwise unmodified, a payment requested to one address was built, signed, and broadcast paying a different address, the substitution was not surfaced anywhere in the wallet.

## References

- WEB: <https://github.com/bsv-blockchain/ts-stack/security/advisories/GHSA-36f9-7rg5-cpf8>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-56744>
- WEB: <https://github.com/bsv-blockchain/ts-stack/commit/3a11f6111919245a3090e9f3895cfc4f21a80d28>
- WEB: <https://github.com/bsv-blockchain/ts-stack/commit/5492cabbef4ddc7f60cc49cdf5d8c74ed2e5d949>
- WEB: <https://github.com/bsv-blockchain/ts-stack/commit/5ee60395e78e8b822d9a78efeacc6039c249819b>
- WEB: <https://github.com/bsv-blockchain/wallet-toolbox/commit/ca651b067c0238cd8b1ddd3af225daa503857a07>
- PACKAGE: <https://github.com/bsv-blockchain/ts-stack>
