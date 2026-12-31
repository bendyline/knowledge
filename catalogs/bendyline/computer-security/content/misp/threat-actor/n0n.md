---
id: "misp-944c3e9d-003d-43f9-bffd-f098bec755d7"
title: "n0n"
aliases:
  - "n0n"
misp:
  cluster: "threat-actor"
  uuid: "944c3e9d-003d-43f9-bffd-f098bec755d7"
---

# n0n

n0n is a financially motivated data-theft and destructive-extortion group active since September 2026. It gains access through compromised credentials, including FortiGate SSL-VPN credential stuffing, and exfiltrates data before threatening publication. Its documented TTPs include deploying an AES-256-CBC locker that appends \`.n0n\`, deleting shadow copies and backups, and wiping free space; key reuse across builds may enable decryption. By October 19, 2026, n0n had listed 93 alleged victims, while researchers tied its exposed operator workspace to at least 23 organizations and cautioned that some claims may be inflated.

| Field | Value |
| --- | --- |
| ransomlook-reference | <https://www.ransomlook.io/group/n0n> |
| UUID | 944c3e9d-003d-43f9-bffd-f098bec755d7 |
| Galaxy cluster | threat-actor |

## Related

- related-to: 0fba34bb-dafe-55f5-814c-dd27982c921e (not in this catalog) — `ransomlook:relationship="threat-actor"`

## References

- <https://socradar.io/blog/dark-web-profile-n0n-ransomware/>
- <https://socradar.io/blog/n0n-ransomware-ai-assisted-extortion/#indicators-of-compromise-iocs#new_tab>
- <https://socradar.io/blog/n0n-group-global-ports-shipping-leak/>
