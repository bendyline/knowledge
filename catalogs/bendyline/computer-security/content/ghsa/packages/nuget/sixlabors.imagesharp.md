---
id: "ghsa-package-nuget-sixlabors.imagesharp"
title: "SixLabors.ImageSharp"
aliases:
  - "NuGet/SixLabors.ImageSharp"
  - "SixLabors.ImageSharp (NuGet)"
  - "pkg:nuget/SixLabors.ImageSharp"
ghsaPackage:
  ecosystem: "NuGet"
  name: "SixLabors.ImageSharp"
  advisories: 28
  high: 15
  moderate: 13
  latest: "2026-10-07"
---

# SixLabors.ImageSharp

Security advisories reviewed by GitHub for the NuGet package SixLabors.ImageSharp: 28 advisories (15 high, 13 moderate), most recently published 2026-10-07. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=NuGet&q=SixLabors.ImageSharp>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-jjfr-hcj7-qf5w](../../2026/10/GHSA-jjfr-hcj7-qf5w.md) (CVE-2026-106115) | HIGH | ImageSharp: TIFF CCITT T6 encoder writes beyond an undersized output buffer | introduced 2.1.0, fixed 3.2.0 | 3.2.0 | 2026-10-07 |
| [GHSA-jjfr-hcj7-qf5w](../../2026/10/GHSA-jjfr-hcj7-qf5w.md) (CVE-2026-106115) | HIGH | ImageSharp: TIFF CCITT T6 encoder writes beyond an undersized output buffer | introduced 4.0.0, fixed 4.1.2 | 4.1.2 | 2026-10-07 |
| [GHSA-4q3p-rj5x-xv7p](https://github.com/advisories/GHSA-4q3p-rj5x-xv7p) (CVE-2026-106111) | MODERATE | ImageSharp: EXR ZIP decoder can expose stale allocator data after a short inflate | introduced 4.0.0, fixed 4.1.2 | 4.1.2 | 2026-10-07 |
| [GHSA-ffp7-56pq-64mr](../../2026/10/GHSA-ffp7-56pq-64mr.md) (CVE-2026-106112) | HIGH | ImageSharp: ICC LUT16 output channel count can write beyond Vector4 | introduced 4.0.0, fixed 4.1.2 | 4.1.2 | 2026-10-07 |
| [GHSA-wmxv-xphr-5c9g](https://github.com/advisories/GHSA-wmxv-xphr-5c9g) (CVE-2026-106116) | MODERATE | ImageSharp: BigTIFF IFD count can keep a decoder thread in a non-progressing loop | introduced 2.0.0, fixed 3.2.0 | 3.2.0 | 2026-10-07 |
| [GHSA-wmxv-xphr-5c9g](https://github.com/advisories/GHSA-wmxv-xphr-5c9g) (CVE-2026-106116) | MODERATE | ImageSharp: BigTIFF IFD count can keep a decoder thread in a non-progressing loop | introduced 4.0.0, fixed 4.1.2 | 4.1.2 | 2026-10-07 |
| [GHSA-j9gm-c75j-xc9q](../../2026/10/GHSA-j9gm-c75j-xc9q.md) (CVE-2026-106110) | HIGH | ImageSharp: TIFF CCITT T4 encoder can write past its compressed output buffer | introduced 2.0.0, fixed 3.2.0 | 3.2.0 | 2026-10-07 |
| [GHSA-j9gm-c75j-xc9q](../../2026/10/GHSA-j9gm-c75j-xc9q.md) (CVE-2026-106110) | HIGH | ImageSharp: TIFF CCITT T4 encoder can write past its compressed output buffer | introduced 4.0.0, fixed 4.1.2 | 4.1.2 | 2026-10-07 |
| [GHSA-j3p4-wp97-rph4](../../2026/10/GHSA-j3p4-wp97-rph4.md) (CVE-2026-106113) | HIGH | ImageSharp: HistogramEqualization uses an unvalidated luminance as an unchecked histogram index | introduced 2.0.0, fixed 3.2.0 | 3.2.0 | 2026-10-07 |
| [GHSA-j3p4-wp97-rph4](../../2026/10/GHSA-j3p4-wp97-rph4.md) (CVE-2026-106113) | HIGH | ImageSharp: HistogramEqualization uses an unvalidated luminance as an unchecked histogram index | introduced 4.0.0, fixed 4.1.2 | 4.1.2 | 2026-10-07 |
| [GHSA-gwg2-r3hj-4w44](https://github.com/advisories/GHSA-gwg2-r3hj-4w44) (CVE-2026-106114) | MODERATE | ImageSharp: ICC CLUT parsing allocates from unvalidated channel and grid dimensions | introduced 4.0.0, fixed 4.1.2 | 4.1.2 | 2026-10-07 |
| [GHSA-gwg2-r3hj-4w44](https://github.com/advisories/GHSA-gwg2-r3hj-4w44) (CVE-2026-106114) | MODERATE | ImageSharp: ICC CLUT parsing allocates from unvalidated channel and grid dimensions | introduced 1.0.0-beta0001, fixed 3.2.0 | 3.2.0 | 2026-10-07 |
| [GHSA-v76p-62qx-wwq2](../../2026/10/GHSA-v76p-62qx-wwq2.md) (CVE-2026-106118) | HIGH | ImageSharp: Tiled fax TIFF: tile buffer sized by TileWidth but fax decompressor writes scanlines of ImageWidth — heap OOB write | introduced 3.0.0, fixed 3.2.0 | 3.2.0 | 2026-10-07 |
| [GHSA-v76p-62qx-wwq2](../../2026/10/GHSA-v76p-62qx-wwq2.md) (CVE-2026-106118) | HIGH | ImageSharp: Tiled fax TIFF: tile buffer sized by TileWidth but fax decompressor writes scanlines of ImageWidth — heap OOB write | introduced 4.0.0, fixed 4.1.1 | 4.1.1 | 2026-10-07 |
| [GHSA-rxmq-m78w-7wmc](https://github.com/advisories/GHSA-rxmq-m78w-7wmc) (CVE-2025-54575) | MODERATE | SixLabors ImageSharp Has Infinite Loop in GIF Decoder When Skipping Malformed Comment Extension Blocks | introduced 0, fixed 2.1.11 | 2.1.11 | 2025-07-30 |
| [GHSA-rxmq-m78w-7wmc](https://github.com/advisories/GHSA-rxmq-m78w-7wmc) (CVE-2025-54575) | MODERATE | SixLabors ImageSharp Has Infinite Loop in GIF Decoder When Skipping Malformed Comment Extension Blocks | introduced 3.0.0, fixed 3.1.11 | 3.1.11 | 2025-07-30 |
| [GHSA-2cmq-823j-5qj8](https://github.com/advisories/GHSA-2cmq-823j-5qj8) (CVE-2025-27598) | HIGH | Out-of-bounds Write in SixLabors ImageSharp | introduced 3.0.0, fixed 3.1.7 | 3.1.7 | 2025-03-06 |
| [GHSA-2cmq-823j-5qj8](https://github.com/advisories/GHSA-2cmq-823j-5qj8) (CVE-2025-27598) | HIGH | Out-of-bounds Write in SixLabors ImageSharp | introduced 0, fixed 2.1.10 | 2.1.10 | 2025-03-06 |
| [GHSA-qxrv-gp6x-rc23](https://github.com/advisories/GHSA-qxrv-gp6x-rc23) (CVE-2024-41132) | MODERATE | SixLabors ImageSharp has Excessive Memory Allocation in Gif Decoder | introduced 0, fixed 2.1.9 | 2.1.9 | 2024-07-22 |
| [GHSA-qxrv-gp6x-rc23](https://github.com/advisories/GHSA-qxrv-gp6x-rc23) (CVE-2024-41132) | MODERATE | SixLabors ImageSharp has Excessive Memory Allocation in Gif Decoder | introduced 3.0.0, fixed 3.1.5 | 3.1.5 | 2024-07-22 |
| [GHSA-63p8-c4ww-9cg7](https://github.com/advisories/GHSA-63p8-c4ww-9cg7) (CVE-2024-41131) | HIGH | SixLabors ImageSharp Out-of-bounds Write | introduced 0, fixed 2.1.9 | 2.1.9 | 2024-07-22 |
| [GHSA-63p8-c4ww-9cg7](https://github.com/advisories/GHSA-63p8-c4ww-9cg7) (CVE-2024-41131) | HIGH | SixLabors ImageSharp Out-of-bounds Write | introduced 3.0.0, fixed 3.1.5 | 3.1.5 | 2024-07-22 |
| [GHSA-5x7m-6737-26cr](https://github.com/advisories/GHSA-5x7m-6737-26cr) (CVE-2024-32036) | MODERATE | SixLabors.ImageSharp vulnerable to data leakage | introduced 0, fixed 2.1.8 | 2.1.8 | 2024-04-15 |
| [GHSA-5x7m-6737-26cr](https://github.com/advisories/GHSA-5x7m-6737-26cr) (CVE-2024-32036) | MODERATE | SixLabors.ImageSharp vulnerable to data leakage | introduced 3.0.0, fixed 3.1.4 | 3.1.4 | 2024-04-15 |
| [GHSA-g85r-6x2q-45w7](https://github.com/advisories/GHSA-g85r-6x2q-45w7) (CVE-2024-32035) | MODERATE | SixLabors.ImageSharp vulnerable to Memory Allocation with Excessive Size Value | introduced 0, fixed 2.1.8 | 2.1.8 | 2024-04-15 |
| [GHSA-g85r-6x2q-45w7](https://github.com/advisories/GHSA-g85r-6x2q-45w7) (CVE-2024-32035) | MODERATE | SixLabors.ImageSharp vulnerable to Memory Allocation with Excessive Size Value | introduced 3.0.0, fixed 3.1.4 | 3.1.4 | 2024-04-15 |
| [GHSA-65x7-c272-7g7r](https://github.com/advisories/GHSA-65x7-c272-7g7r) (CVE-2024-27929) | HIGH | Use After Free in SixLabors.ImageSharp | introduced 3.0.0, fixed 3.1.3 | 3.1.3 | 2024-03-05 |
| [GHSA-65x7-c272-7g7r](https://github.com/advisories/GHSA-65x7-c272-7g7r) (CVE-2024-27929) | HIGH | Use After Free in SixLabors.ImageSharp | introduced 0, fixed 2.1.7 | 2.1.7 | 2024-03-05 |
