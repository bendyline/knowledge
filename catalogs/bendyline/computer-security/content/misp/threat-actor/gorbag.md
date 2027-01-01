---
id: "misp-f07ba380-bd12-4c44-a4b2-238db4249465"
title: "Gorbag"
aliases:
  - "Gorbag"
misp:
  cluster: "threat-actor"
  uuid: "f07ba380-bd12-4c44-a4b2-238db4249465"
  country: "RU"
---

# Gorbag

Russia-aligned cyberespionage group named and reported by ESET, active since at least February 2025 and focused exclusively on Ukrainian targets: law enforcement and justice entities (about a quarter of victims), local administrations near the front line (another quarter), the defense sector, and a major transportation hub for foreign military aid. Initial access relies on spearphishing with government-themed lures (administrative fines, taxes), sometimes sent from compromised Ukrainian government mailboxes: macro-enabled Excel attachments in 2025, then from early 2026 RAR archives exploiting the WinRAR path traversal CVE-2025-8088, which drop a decoy PDF, a PowerShell loader and a Startup-folder LNK for persistence. The toolset is small and built for one-pass collection rather than long-term access: Prime ReverseShell, a PowerShell reverse shell, and BeautyStealer, a C++ browser-data and file stealer that exfiltrates to Telegram or a FastAPI C2 and then deletes itself. The group collects credentials, VPN configurations, documents and .zs2 electronic signature keys, including from mapped drives and removable media. ESET assesses that Gorbag may act as an initial access broker, passing stolen credentials to other Russia-aligned actors. ESET notes that CERT-UA attributes GIFTEDCROOK to UAC-0226. The Hacker News reports overlaps with UAC-0226 and Trend Micro's SHADOW-EARTH-066. These overlaps do not establish that the three labels identify the same group.

| Field | Value |
| --- | --- |
| Country | RU |
| date | October 2026. |
| UUID | f07ba380-bd12-4c44-a4b2-238db4249465 |
| Galaxy cluster | threat-actor |

## Related

- similar: [UAC-0226](uac-0226.md) (41522eb4-1e34-42d2-be13-69baf0574e09) — `estimative-language:likelihood-probability="likely"`

## References

- <https://www.welivesecurity.com/en/eset-research/gorbag-orcs-border-harvesting-intelligence-ukraine/>
- <https://thehackernews.com/2026/11/russia-aligned-gorbag-hackers-exploit.html>
- <https://therecord.media/russia-linked-cyber-spies-target-ukraine-war-support>
