---
id: "misp-9551c163-4be3-4f05-b9a3-660238583644"
title: "SHADOW-VOID-042"
aliases:
  - "SHADOW-VOID-042"
misp:
  cluster: "threat-actor"
  uuid: "9551c163-4be3-4f05-b9a3-660238583644"
---

# SHADOW-VOID-042

SHADOW-VOID-042 is a provisional intrusion set tracked by Trend Micro, active in October-November 2025, conducting spear-phishing campaigns against energy, defense, pharmaceutical, cybersecurity, and other sectors using lures like HR complaints, research surveys, and fake Trend Micro security updates urging browser fixes. Attacks employ multi-stage loaders: shellcode generates machine-specific IDs for C2 "get_module_hello" requests fetching encrypted Stage 2 (SystemProcessHost.exe) with scheduled tasks for persistence, followed by Stage 3 fetching additional payloads via API hashing and retries on hardcoded C2s. Infrastructure overlaps with Void Rabisu (ROMCOM/Storm-0978), but lacks confirmed ROMCOM deployment or Ukraine focus, warranting separate tracking.

| Field | Value |
| --- | --- |
| Name attributed by | SHADOW-VOID-042:3ac8f6fc-9c04-4ebd-bda2-788cc02fe4ed |
| UUID | 9551c163-4be3-4f05-b9a3-660238583644 |
| Galaxy cluster | threat-actor |

## References

- <https://www.trendmicro.com/en_us/research/25/l/SHADOW-VOID-042.html>
