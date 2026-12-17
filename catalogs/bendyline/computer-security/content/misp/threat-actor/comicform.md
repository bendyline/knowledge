---
id: "misp-84fbc654-6d8d-46ad-bc07-9d5a96118a05"
title: "ComicForm"
aliases:
  - "ComicForm"
misp:
  cluster: "threat-actor"
  uuid: "84fbc654-6d8d-46ad-bc07-9d5a96118a05"
---

# ComicForm

ComicForm is an emerging cyber threat actor tracked since at least April 2025, specializing in targeted phishing campaigns against organizations in Eurasian countries including Belarus, Kazakhstan, and Russia, often in sectors like banking, production, and critical infrastructure. The group deploys FormBook infostealer malware via sophisticated loaders: an obfuscated .NET executable unpacks MechMatrix Pro.dll, which decrypts and executes Montero.dll dropper in memory to deliver FormBook, establishing persistence through scheduled tasks and antivirus exclusions while evading detection. Malware binaries uniquely embed Tumblr links to innocuous comic superhero GIFs (e.g., Batman), from which the actor derives its name, alongside phishing lures themed around recruitment, quotes, or production facilities using Russian free email services like Rivet_kz. Active through at least September 2025 with no confirmed overlaps to other actors like pro-Russian SectorJ149 despite concurrent Eurasian operations, ComicForm demonstrates proficiency in commodity malware customization and regional targeting.

| Field | Value |
| --- | --- |
| UUID | 84fbc654-6d8d-46ad-bc07-9d5a96118a05 |
| Galaxy cluster | threat-actor |

## References

- <https://ics-cert.kaspersky.com/publications/reports/2025/12/01/apt-and-financial-attacks-on-industrial-organizations-in-q3-2025/>
