---
id: "ghsa-package-crates-io-mise"
title: "mise"
aliases:
  - "crates.io/mise"
  - "mise (crates.io)"
  - "pkg:cargo/mise"
ghsaPackage:
  ecosystem: "crates.io"
  name: "mise"
  advisories: 6
  high: 3
  moderate: 2
  critical: 1
  latest: "2026-10-15"
---

# mise

Security advisories reviewed by GitHub for the crates.io package mise: 6 advisories (1 critical, 3 high, 2 moderate), most recently published 2026-10-15. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=crates.io&q=mise>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-g74g-rg72-j2p3](../../2026/10/GHSA-g74g-rg72-j2p3.md) (CVE-2026-103929) | HIGH | mise permits untrusted local configuration to override default shell arguments | introduced 0, fixed 2026.7.14 | 2026.7.14 | 2026-10-15 |
| [GHSA-29hf-rm4x-xxph](https://github.com/advisories/GHSA-29hf-rm4x-xxph) (CVE-2026-55448) | MODERATE | Mise's local credential_command executes untrusted config | introduced 2026.3.15, fixed 2026.6.4 | 2026.6.4 | 2026-06-23 |
| [GHSA-77g9-363w-rccq](https://github.com/advisories/GHSA-77g9-363w-rccq) (CVE-2026-55441) | HIGH | Mise vulnerable to arbitrary command execution via task-include files in an untrusted, config-less repository | introduced 0, fixed 2026.6.4 | 2026.6.4 | 2026-06-23 |
| [GHSA-f94h-j2qg-fxw3](https://github.com/advisories/GHSA-f94h-j2qg-fxw3) (CVE-2026-54557) | MODERATE | mise HTTP backend uses raw version path for install symlink destination | introduced 0, fixed 2026.6.1 | 2026.6.1 | 2026-06-23 |
| [GHSA-fjj5-v948-whjj](https://github.com/advisories/GHSA-fjj5-v948-whjj) (CVE-2026-33646) | CRITICAL | Mise Vulnerable to Arbitrary Code Execution via Tera Templates in .tool-versions Files (Trust Bypass) | introduced 0, fixed 2026.3.10 | 2026.3.10 | 2026-06-22 |
| [GHSA-436v-8fw5-4mj8](https://github.com/advisories/GHSA-436v-8fw5-4mj8) (CVE-2026-35533) | HIGH | Local settings bypass config trust checks | introduced 2026.2.18, fixed 2026.6.4 | 2026.6.4 | 2026-04-07 |
