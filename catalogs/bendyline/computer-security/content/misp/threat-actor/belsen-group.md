---
id: "misp-3ef31ccd-60a9-4abc-a1a3-713ce625cbb7"
title: "Belsen Group"
aliases:
  - "Belsen Group"
misp:
  cluster: "threat-actor"
  uuid: "3ef31ccd-60a9-4abc-a1a3-713ce625cbb7"
---

# Belsen Group

The Belsen Group has exploited the CVE-2022-40684 vulnerability in Fortinet devices to compromise over 15,000 FortiGate firewalls, releasing detailed configurations and plaintext VPN credentials. Their leaked data, organized by country and IP address, primarily consists of configurations from FortiOS 7.0.6 and 7.2.1, which were the last vulnerable versions before patches were issued. Security researcher Kevin Beaumont confirmed that the group leveraged this vulnerability to gain unauthorized access and warned of potential exploitation of CVE-2024-55591 by similar threat actors. Fortinet has stated that the leaked data originates from older campaigns and not from any recent incidents.

| Field | Value |
| --- | --- |
| ransomlook-reference | <https://www.ransomlook.io/group/belsen%20group> |
| UUID | 3ef31ccd-60a9-4abc-a1a3-713ce625cbb7 |
| Galaxy cluster | threat-actor |

## Related

- related-to: 4e9af451-72a5-5d12-8dde-75cffe4a9627 (not in this catalog) — `ransomlook:relationship="threat-actor"`

## References

- <https://www.fortinet.com/blog/psirt-blogs/analysis-of-threat-actor-data-posting>
- <https://socradar.io/fortigate-firewall-configs-cve-2022-40684-exploitation/>
