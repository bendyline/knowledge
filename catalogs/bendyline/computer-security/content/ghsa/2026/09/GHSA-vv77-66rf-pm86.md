---
id: "ghsa-vv77-66rf-pm86"
title: "GHSA-vv77-66rf-pm86: mpp vulnerable to Gas Draining with no limit"
aliases:
  - "GHSA-vv77-66rf-pm86"
order: 79739074
ghsa:
  id: "GHSA-vv77-66rf-pm86"
  severity: "HIGH"
  published: "2026-09-25T21:44:12Z"
  modified: "2026-09-25T21:44:12Z"
  ecosystems:
    - "Hex"
  packages:
    - "mpp"
  cwes:
    - "CWE-20"
---

# GHSA-vv77-66rf-pm86: mpp vulnerable to Gas Draining with no limit

| Field | Value |
| --- | --- |
| Advisory | GHSA-vv77-66rf-pm86 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-20](https://cwe.mitre.org/data/definitions/20.html) |
| Published | 2026-09-25T21:44:12Z |
| Modified | 2026-09-25T21:44:12Z |
| Reviewed by GitHub | 2026-09-25T21:44:12Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Hex | mpp | introduced 0.2.0, fixed 0.6.0 |  |

## Details

##### Details
When the server acts as the fee_payer, the `mpp` Elixir 0.4.0 does not validate `gas_limit`, `max_fee_per_gas` and `max_priority_fee_per_gas` before cosigning the client's fee-payer transaction. A malicious client embeds arbitrarily large `max_fee_per_gas` and `max_priority_fee_per_gas` values in the signed envelope. The server cosigns and broadcasts — paying those inflated gas costs from its own wallet based on the `effective_gas_price` calculated from the high `max_fee_per_gas` and `max_priority_fee_per_gas` set by the client.

**Vulnerable function:** `cosign_fee_payer/3` in [`transaction.ex`](https://hex.pm/packages/mpp/0.4.0) around lines 229–262.

##### PoC
The PoC is provided below. It is configured to reproduce the attack on Tempo Moderate testnet within a Docker environment. Download the PoC and run:
```bash
unzip mpp_elixir_PoC.zip
cd mpp_elixir
docker build -t mpp-elixir-gasdrain .
docker run --rm mpp-elixir-gasdrain
``` 
There are more details in `mpp_elixir/README.md`

##### Impact
By draining the server's wallet, an attacker causes direct financial loss to the organization. Furthermore, if the server's funds are drained completely, legitimate clients will have their requests fail, as the server can no longer fund future transactions, effectively creating a Denial of Service (DoS) attack.

## References

- WEB: <https://github.com/ZenHive/mpp/security/advisories/GHSA-vv77-66rf-pm86>
- WEB: <https://github.com/ZenHive/mpp/commit/5d6338e2334084c5f2a78cfcca474830733ed7e8>
- PACKAGE: <https://github.com/ZenHive/mpp>
- WEB: <https://github.com/ZenHive/mpp/releases/tag/v0.6.0>

## Additional data

- **aliases**: (none)
