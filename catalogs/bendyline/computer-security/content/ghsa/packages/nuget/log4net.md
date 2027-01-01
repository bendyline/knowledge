---
id: "ghsa-package-nuget-log4net"
title: "log4net"
aliases:
  - "NuGet/log4net"
  - "log4net (NuGet)"
  - "pkg:nuget/log4net"
ghsaPackage:
  ecosystem: "NuGet"
  name: "log4net"
  advisories: 11
  moderate: 10
  critical: 1
  latest: "2026-11-18"
---

# log4net

Security advisories reviewed by GitHub for the NuGet package log4net: 11 advisories (1 critical, 10 moderate), most recently published 2026-11-18. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=NuGet&q=log4net>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-qwr2-h49j-j5m8](https://github.com/advisories/GHSA-qwr2-h49j-j5m8) (CVE-2026-129512) | MODERATE | Apache log4net: AdoNetAppender loses an event whose text the database cannot store | introduced 1.2.9, fixed 3.6.0 | 3.6.0 | 2026-11-18 |
| [GHSA-jqh7-qm7m-vcgg](https://github.com/advisories/GHSA-jqh7-qm7m-vcgg) (CVE-2026-129511) | MODERATE | Apache log4net: Best-fit encoding in FileAppender lets fullwidth text forge XML log events Jan Friedrich via dev Jan Friedrich via dev | introduced 1.2.9, fixed 3.6.0 | 3.6.0 | 2026-11-18 |
| [GHSA-834f-w75c-wxm6](https://github.com/advisories/GHSA-834f-w75c-wxm6) (CVE-2026-129510) | MODERATE | Apache log4net: Culture-sensitive CDATA end search in XmlLayout hides later log events | introduced 1.2.9, fixed 3.6.0 | 3.6.0 | 2026-11-18 |
| [GHSA-g956-ph29-3vq5](https://github.com/advisories/GHSA-g956-ph29-3vq5) (CVE-2026-105244) | MODERATE | Apache log4net: RemoteSyslogAppender silently deletes non-ASCII content | introduced 2.0.0, fixed 3.5.0 | 3.5.0 | 2026-10-06 |
| [GHSA-j8mm-w573-8v6c](https://github.com/advisories/GHSA-j8mm-w573-8v6c) (CVE-2026-105243) | MODERATE | Apache log4net: Oversize EventLogAppender record silently discarded | introduced 1.2.9, fixed 3.5.0 | 3.5.0 | 2026-10-06 |
| [GHSA-r5vq-477m-wcfc](https://github.com/advisories/GHSA-r5vq-477m-wcfc) (CVE-2026-105241) | MODERATE | Apache log4net: Unencodable content discards a whole SmtpPickupDirAppender batch | introduced 1.2.9, fixed 3.5.0 | 3.5.0 | 2026-10-06 |
| [GHSA-r886-mf8r-26c7](https://github.com/advisories/GHSA-r886-mf8r-26c7) (CVE-2026-105242) | MODERATE | Apache log4net: Request validation failure drops the event in the aspnet-request converter | introduced 1.2.11, fixed 3.5.0 | 3.5.0 | 2026-10-06 |
| [GHSA-wf3f-44xg-jxj3](https://github.com/advisories/GHSA-wf3f-44xg-jxj3) (CVE-2026-105239) | MODERATE | Apache log4net: NUL character truncates EventLogAppender records | introduced 1.2.9, fixed 3.5.0 | 3.5.0 | 2026-10-06 |
| [GHSA-4f7c-pmjv-c25w](https://github.com/advisories/GHSA-4f7c-pmjv-c25w) (CVE-2026-40021) | MODERATE | Apache Log4net: Silent log event loss in XmlLayout and XmlLayoutSchemaLog4J due to unescaped XML 1.0 forbidden characters | introduced 0, fixed 3.3.0 | 3.3.0 | 2026-04-10 |
| [GHSA-f9fr-w54q-772h](https://github.com/advisories/GHSA-f9fr-w54q-772h) (CVE-2006-0743) | MODERATE | Apache log4net format string vulnerability causes DoS | introduced 0, fixed 1.2.10 | 1.2.10 | 2022-05-01 |
| [GHSA-2cwj-8chv-9pp9](https://github.com/advisories/GHSA-2cwj-8chv-9pp9) (CVE-2018-1285) | CRITICAL | XML External Entity attack in log4net | introduced 0, fixed 2.0.10 | 2.0.10 | 2021-01-29 |
