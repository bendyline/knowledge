---
id: "ghsa-package-pypi-bbot"
title: "bbot"
aliases:
  - "PyPI/bbot"
  - "bbot (PyPI)"
  - "pkg:pypi/bbot"
ghsaPackage:
  ecosystem: "PyPI"
  name: "bbot"
  advisories: 12
  low: 5
  moderate: 5
  critical: 2
  latest: "2026-12-02"
---

# bbot

Security advisories reviewed by GitHub for the PyPI package bbot: 12 advisories (2 critical, 5 moderate, 5 low), most recently published 2026-12-02. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=bbot>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-h359-45mw-f872](https://github.com/advisories/GHSA-h359-45mw-f872) (CVE-2026-14967) | LOW | BBOT workflow downloads can write outside of the configured output directory | introduced 1.1.7, fixed 3.0.0 | 3.0.0 | 2026-12-02 |
| [GHSA-h359-45mw-f872](https://github.com/advisories/GHSA-h359-45mw-f872) (CVE-2026-14967) | LOW | BBOT workflow downloads can write outside of the configured output directory | introduced 3.0.0.647rc0, fixed 3.0.0.1407rc0 | 3.0.0.1407rc0 | 2026-12-02 |
| [GHSA-xpf3-p7gm-7756](https://github.com/advisories/GHSA-xpf3-p7gm-7756) (CVE-2026-14966) | LOW | BBOT's Symlink guard bypass in unarchive module allows planting symlinks during extraction | introduced 2.3.1, fixed 3.0.0 | 3.0.0 | 2026-10-14 |
| [GHSA-rvp7-w75q-9fv2](https://github.com/advisories/GHSA-rvp7-w75q-9fv2) (CVE-2026-12567) | LOW | BBOT: Symlink-Following Arbitrary Write via github_workflows Module | introduced 2.0.0, fixed 2.8.5 | 2.8.5 | 2026-06-18 |
| [GHSA-m54h-vhf9-3w3m](https://github.com/advisories/GHSA-m54h-vhf9-3w3m) (CVE-2026-12568) | MODERATE | BBOT: Arbitrary File Write in postman_download Module | introduced 2.1.0, fixed 2.8.6 | 2.8.6 | 2026-06-18 |
| [GHSA-3mp7-vp6j-2mxx](https://github.com/advisories/GHSA-3mp7-vp6j-2mxx) (CVE-2026-12566) | LOW | BBOT: Server-Side Request Forgery (SSRF) in docker_pull module via WWW-Authenticate realm parsing | introduced 2.0.0, fixed 2.8.5 | 2.8.5 | 2026-06-18 |
| [GHSA-3vgw-585j-4m45](https://github.com/advisories/GHSA-3vgw-585j-4m45) (CVE-2026-12565) | MODERATE | BBOT: Path traversal (Zip-Slip) in unarchive module - incomplete fix for CVE-2025-10284 | introduced 2.3.1, fixed 2.8.5 | 2.8.5 | 2026-06-18 |
| [GHSA-p3v4-c93g-cmhw](https://github.com/advisories/GHSA-p3v4-c93g-cmhw) (CVE-2025-10282) | MODERATE | BBOT's gitlab.py exposes globally configured "gitlab" API key | introduced 0, fixed 2.7.2 | 2.7.2 | 2025-10-27 |
| [GHSA-p3v4-c93g-cmhw](https://github.com/advisories/GHSA-p3v4-c93g-cmhw) (CVE-2025-10282) | MODERATE | BBOT's gitlab.py exposes globally configured "gitlab" API key | introduced 2.7.0.6919rc0, fixed 2.7.2 | 2.7.2 | 2025-10-27 |
| [GHSA-h6m2-r6h9-4c44](https://github.com/advisories/GHSA-h6m2-r6h9-4c44) (CVE-2025-10283) | CRITICAL | BBOT's insufficient sanitization issues in gitdumper.py can lead to RCE | introduced 0, fixed 2.7.0 | 2.7.0 | 2025-10-09 |
| [GHSA-63wh-p5fx-h4vc](https://github.com/advisories/GHSA-63wh-p5fx-h4vc) (CVE-2025-10281) | MODERATE | BBOT's git_clone.py can expose users' GitHub API keys to an attacker-controlled webserver | introduced 0, fixed 2.7.0 | 2.7.0 | 2025-10-09 |
| [GHSA-fhw8-8v9p-7jp7](https://github.com/advisories/GHSA-fhw8-8v9p-7jp7) (CVE-2025-10284) | CRITICAL | BBOT's various issues in unarchive.py can cause arbitrary file write and RCE | introduced 0, fixed 2.7.0 | 2.7.0 | 2025-10-09 |
