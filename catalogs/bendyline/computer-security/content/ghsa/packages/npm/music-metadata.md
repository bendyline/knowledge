---
id: "ghsa-package-npm-music-metadata"
title: "music-metadata"
aliases:
  - "npm/music-metadata"
  - "music-metadata (npm)"
  - "pkg:npm/music-metadata"
ghsaPackage:
  ecosystem: "npm"
  name: "music-metadata"
  advisories: 6
  moderate: 5
  high: 1
  latest: "2026-10-08"
---

# music-metadata

Security advisories reviewed by GitHub for the npm package music-metadata: 6 advisories (1 high, 5 moderate), most recently published 2026-10-08. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=music-metadata>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-f94x-6692-553q](https://github.com/advisories/GHSA-f94x-6692-553q) (CVE-2026-107391) | MODERATE | music-metadata: MP4 stsd sample-entry size==0 causes a synchronous infinite loop (DoS) — unreleased regression on master | introduced 0, fixed 11.16.0 | 11.16.0 | 2026-10-08 |
| [GHSA-53v6-4h7p-p4gj](https://github.com/advisories/GHSA-53v6-4h7p-p4gj) (CVE-2026-107387) | MODERATE | music-metadata: Uncontrolled memory allocation in APEv2 parser | introduced 0, fixed 11.16.0 | 11.16.0 | 2026-10-08 |
| [GHSA-jjpr-9cvf-cq55](https://github.com/advisories/GHSA-jjpr-9cvf-cq55) (CVE-2026-107388) | MODERATE | music-metadata: ID3v2 tag size not validated before allocation, causing memory exhaustion DoS | introduced 0, fixed 11.16.0 | 11.16.0 | 2026-10-08 |
| [GHSA-5gfj-9q3v-qfp3](https://github.com/advisories/GHSA-5gfj-9q3v-qfp3) (CVE-2026-107389) | MODERATE | music-metadata: EBML parser trusts element lengths, allowing memory exhaustion or process abort | introduced 0, fixed 11.16.0 | 11.16.0 | 2026-10-08 |
| [GHSA-8j4c-6x6g-rq3j](https://github.com/advisories/GHSA-8j4c-6x6g-rq3j) (CVE-2026-107392) | MODERATE | music-metadata: uncatchable process crash parsing a crafted \`.dsf\` (residual of GHSA-v6c2-xwv6-8xf7) | introduced 0, fixed 11.15.0 | 11.15.0 | 2026-10-08 |
| [GHSA-v6c2-xwv6-8xf7](https://github.com/advisories/GHSA-v6c2-xwv6-8xf7) (CVE-2026-32256) | HIGH | music-metadata has an infinite loop vulnerability in ASF parser | introduced 0, fixed 11.12.3 | 11.12.3 | 2026-03-17 |
