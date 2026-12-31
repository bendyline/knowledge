---
id: "ghsa-package-rubygems-openc3"
title: "openc3"
aliases:
  - "RubyGems/openc3"
  - "openc3 (RubyGems)"
  - "pkg:gem/openc3"
ghsaPackage:
  ecosystem: "RubyGems"
  name: "openc3"
  advisories: 13
  critical: 4
  high: 4
  moderate: 5
  latest: "2026-09-23"
---

# openc3

Security advisories reviewed by GitHub for the RubyGems package openc3: 13 advisories (4 critical, 4 high, 5 moderate), most recently published 2026-09-23. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=RubyGems&q=openc3>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-jjq7-m736-w977](https://github.com/advisories/GHSA-jjq7-m736-w977) (CVE-2026-77602) | CRITICAL | OpenC3 COSMOS: Authenticated remote code execution via the user-writable config overlay (table definitions, cmd/tlm definitions, and script suites) | introduced 5.1.0, fixed 7.3.0 | 7.3.0 | 2026-09-23 |
| [GHSA-vp3w-52v9-q57f](https://github.com/advisories/GHSA-vp3w-52v9-q57f) (CVE-2026-77601) | HIGH | OpenC3 COSMOS: Authenticated OS command injection via the \`pypi_url\` setting | introduced 5.12.0, fixed 7.3.0 | 7.3.0 | 2026-09-23 |
| [GHSA-2wvh-87g2-89hr](https://github.com/advisories/GHSA-2wvh-87g2-89hr) | CRITICAL | OpenC3 COSMOS: Permissions Bypass Provides User Access to Unassigned Administrative Actions via Script Runner Tool | introduced 0, fixed 7.0.0-rc3 | 7.0.0-rc3 | 2026-04-23 |
| [GHSA-v529-vhwc-wfc5](https://github.com/advisories/GHSA-v529-vhwc-wfc5) (CVE-2026-42087) | CRITICAL | OpenC3 COSMOS has SQL Injection in QuestDB Time-Series Database | introduced 6.7.0, fixed 7.0.0-rc3 | 7.0.0-rc3 | 2026-04-23 |
| [GHSA-ffq5-qpvf-xq7x](https://github.com/advisories/GHSA-ffq5-qpvf-xq7x) (CVE-2026-42086) | MODERATE | OpenC3 COSMOS is Vulnerable to Self-XSS Through the Command Sender | introduced 0, fixed 7.0.0 | 7.0.0 | 2026-04-22 |
| [GHSA-4jvx-93h3-f45h](https://github.com/advisories/GHSA-4jvx-93h3-f45h) (CVE-2026-42085) | MODERATE | OpenC3 COSMOS allows arbitrary writes to plugins directory via path-traversed config filenames | introduced 0, fixed 6.10.5 | 6.10.5 | 2026-04-22 |
| [GHSA-4jvx-93h3-f45h](https://github.com/advisories/GHSA-4jvx-93h3-f45h) (CVE-2026-42085) | MODERATE | OpenC3 COSMOS allows arbitrary writes to plugins directory via path-traversed config filenames | introduced 7.0.0.pre.rc1, fixed 7.0.0-rc3 | 7.0.0-rc3 | 2026-04-22 |
| [GHSA-wgx6-g857-jjf7](https://github.com/advisories/GHSA-wgx6-g857-jjf7) (CVE-2026-42084) | HIGH | OpenC3 COSMOS: Hijacked session token can be used to reset password for persistence | introduced 0, fixed 6.10.5 | 6.10.5 | 2026-04-22 |
| [GHSA-wgx6-g857-jjf7](https://github.com/advisories/GHSA-wgx6-g857-jjf7) (CVE-2026-42084) | HIGH | OpenC3 COSMOS: Hijacked session token can be used to reset password for persistence | introduced 7.0.0.pre.rc1, fixed 7.0.0-rc3 | 7.0.0-rc3 | 2026-04-22 |
| [GHSA-w757-4qv9-mghp](https://github.com/advisories/GHSA-w757-4qv9-mghp) (CVE-2025-68271) | CRITICAL | openc3-api Vulnerable to Unauthenticated Remote Code Execution | introduced 5.0.6, fixed 6.10.2 | 6.10.2 | 2026-01-13 |
| [GHSA-4xqv-47rm-37mm](https://github.com/advisories/GHSA-4xqv-47rm-37mm) (CVE-2024-47529) | MODERATE | OpenC3 stores passwords in clear text (\`GHSL-2024-129\`) | introduced 0, fixed 5.19.0 | 5.19.0 | 2024-10-02 |
| [GHSA-8jxr-mccc-mwg8](https://github.com/advisories/GHSA-8jxr-mccc-mwg8) (CVE-2024-46977) | HIGH | OpenC3 Path Traversal via screen controller (\`GHSL-2024-127\`) | introduced 0, fixed 5.19.0 | 5.19.0 | 2024-10-02 |
| [GHSA-vfj8-5pj7-2f9g](https://github.com/advisories/GHSA-vfj8-5pj7-2f9g) (CVE-2024-43795) | MODERATE | OpenC3 Cross-site Scripting in Login functionality (\`GHSL-2024-128\`) | introduced 0, fixed 5.19.0 | 5.19.0 | 2024-10-02 |
