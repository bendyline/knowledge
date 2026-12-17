---
id: "misp-3ef79614-adde-4b87-af8f-e0c71c1ca201"
title: "StingyBasilisk"
aliases:
  - "StingyBasilisk"
misp:
  cluster: "threat-actor"
  uuid: "3ef79614-adde-4b87-af8f-e0c71c1ca201"
---

# StingyBasilisk

StingyBasilisk is an unattributed espionage actor with active infrastructure since at least April 2022; its initial access vector is unknown. In February 2026, it expanded laterally using SMB and a modified Impacket atexec tool to execute commands through scheduled tasks. It maintains persistence through COM hijacking and abuse of the Windows Time service. Its custom agents relay C2 traffic through named pipes over SMB, while the Go-based HenMapCaCon.dll backdoor supports file access and exfiltration.

| Field | Value |
| --- | --- |
| UUID | 3ef79614-adde-4b87-af8f-e0c71c1ca201 |
| Galaxy cluster | threat-actor |

## References

- <https://socfortress.medium.com/malware-spreads-across-isolated-government-networks-via-smb-and-pipes-a4f782e35046?source=rss-36613248f635------2>
