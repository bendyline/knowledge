---
id: "ghsa-package-pypi-yt-dlp"
title: "yt-dlp"
aliases:
  - "PyPI/yt-dlp"
  - "yt-dlp (PyPI)"
  - "pkg:pypi/yt-dlp"
ghsaPackage:
  ecosystem: "PyPI"
  name: "yt-dlp"
  advisories: 12
  high: 8
  moderate: 3
  low: 1
  latest: "2026-07-24"
---

# yt-dlp

Security advisories reviewed by GitHub for the PyPI package yt-dlp: 12 advisories (8 high, 3 moderate, 1 low), most recently published 2026-07-24. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=yt-dlp>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-6v4j-43gg-vj32](https://github.com/advisories/GHSA-6v4j-43gg-vj32) (CVE-2026-55404) | HIGH | yt-dlp: Downstream command injection via improper sanitization of yt-dlp --write-link output | introduced 0, fixed 2026.7.4 | 2026.7.4 | 2026-07-24 |
| [GHSA-69qj-pvh9-c5wg](https://github.com/advisories/GHSA-69qj-pvh9-c5wg) | HIGH | yt-dlp: Arbitrary command injection possible if --exec option used with yt-dlp | introduced 2021.4.11, fixed 2026.6.9 | 2026.6.9 | 2026-06-16 |
| [GHSA-vx4q-3cr2-7cg2](https://github.com/advisories/GHSA-vx4q-3cr2-7cg2) (CVE-2026-50574) | HIGH | yt-dlp: Arbitrary code execution via manifest downloads with aria2c | introduced 0, fixed 2026.6.9 | 2026.6.9 | 2026-06-16 |
| [GHSA-c6mh-fpjc-4pr3](https://github.com/advisories/GHSA-c6mh-fpjc-4pr3) (CVE-2026-50023) | HIGH | yt-dlp: Dangerous file type creation via insufficient filename sanitization (Bypass of CVE-2024-38519) | introduced 0, fixed 2026.6.9 | 2026.6.9 | 2026-06-16 |
| [GHSA-f7j3-774f-rfhj](https://github.com/advisories/GHSA-f7j3-774f-rfhj) (CVE-2026-50019) | MODERATE | yt-dlp: File Downloader cookie leak with curl | introduced 2023.9.24, fixed 2026.6.9 | 2026.6.9 | 2026-06-16 |
| [GHSA-g3gw-q23r-pgqm](https://github.com/advisories/GHSA-g3gw-q23r-pgqm) (CVE-2026-26331) | HIGH | yt-dlp: Arbitrary Command Injection when using the \`--netrc-cmd\` option | introduced 2023.06.21, fixed 2026.02.21 | 2026.02.21 | 2026-02-23 |
| [GHSA-3v33-3wmw-3785](https://github.com/advisories/GHSA-3v33-3wmw-3785) | LOW | yt-dlp has dependency on potentially malicious third-party code in Douyu extractors | introduced 2023.09.24, fixed 2024.07.07 | 2024.07.07 | 2024-07-08 |
| [GHSA-79w7-vh3h-8g4j](https://github.com/advisories/GHSA-79w7-vh3h-8g4j) (CVE-2024-38519) | HIGH | yt-dlp File system modification and RCE through improper file-extension sanitization | introduced 0, fixed 2024.07.01 | 2024.07.01 | 2024-07-02 |
| [GHSA-hjq6-52gw-2g7p](https://github.com/advisories/GHSA-hjq6-52gw-2g7p) (CVE-2024-22423) | HIGH | yt-dlp: \`--exec\` command injection when using \`%q\` in yt-dlp on Windows (Bypass of CVE-2023-40581) | introduced 2021.04.11, fixed 2024.04.09 | 2024.04.09 | 2024-04-10 |
| [GHSA-3ch3-jhc6-5r8x](https://github.com/advisories/GHSA-3ch3-jhc6-5r8x) (CVE-2023-46121) | MODERATE | yt-dlp Generic Extractor MITM Vulnerability via Arbitrary Proxy Injection | introduced 2022.10.04, fixed 2023.11.14 | 2023.11.14 | 2023-11-15 |
| [GHSA-42h4-v29r-42qg](https://github.com/advisories/GHSA-42h4-v29r-42qg) (CVE-2023-40581) | HIGH | yt-dlp on Windows vulnerable to \`--exec\` command injection when using \`%q\` | introduced 2021.04.11, fixed 2023.09.24 | 2023.09.24 | 2023-09-25 |
| [GHSA-v8mc-9377-rwjj](https://github.com/advisories/GHSA-v8mc-9377-rwjj) (CVE-2023-35934) | MODERATE | yt-dlp File Downloader cookie leak | introduced 0, fixed 2023.7.06 | 2023.7.06 | 2023-07-06 |
