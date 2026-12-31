---
id: "ghsa-package-pypi-pillow"
title: "pillow"
aliases:
  - "PyPI/pillow"
  - "pillow (PyPI)"
  - "pkg:pypi/pillow"
ghsaPackage:
  ecosystem: "PyPI"
  name: "pillow"
  advisories: 77
  moderate: 18
  critical: 10
  high: 49
  latest: "2026-12-22"
---

# pillow

Security advisories reviewed by GitHub for the PyPI package pillow: 77 advisories (10 critical, 49 high, 18 moderate), most recently published 2026-12-22. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=pillow>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-rr9w-vmjp-9cg9](https://github.com/advisories/GHSA-rr9w-vmjp-9cg9) (CVE-2026-137940) | MODERATE | Pillow: ImageMath integer division and modulo can trigger a hardware exception | introduced 0, last_affected 13.0.0 |  | 2026-12-22 |
| [GHSA-fmhg-jj2c-g77v](https://github.com/advisories/GHSA-fmhg-jj2c-g77v) (withdrawn) | MODERATE | Duplicate Advisory: SIGFPE in ImageMath division and modulo on a mode-I image | introduced 0, last_affected 13.0.0 |  | 2026-11-27 |
| [GHSA-5x8w-8jj5-q52h](../../2026/10/GHSA-5x8w-8jj5-q52h.md) (CVE-2026-112398) | CRITICAL | Pillow: Heap buffer overflow in FlashPix (FPX) JPEG decoding leads to code execution | introduced 0, fixed 13.0.0 | 13.0.0 | 2026-10-23 |
| [GHSA-78g4-xqwv-q3g8](../../2026/10/GHSA-78g4-xqwv-q3g8.md) | HIGH | Pillow: Bundled libopenjp2 2.5.4 in all wheels since 11.1.0 carries OSV-2025-219 heap-buffer-overflow write reachable from Image.open().load() | introduced 11.1.0, fixed 13.0.0 | 13.0.0 | 2026-10-22 |
| [GHSA-4rm8-3hmm-39fg](https://github.com/advisories/GHSA-4rm8-3hmm-39fg) (CVE-2026-96641) | MODERATE | Pillow: Reachable undefined behavior in native integer operations, potentially leading to denial of service or logic integrity compromise | introduced 0, fixed 13.0.0 | 13.0.0 | 2026-10-22 |
| [GHSA-24rc-8hj2-v98c](https://github.com/advisories/GHSA-24rc-8hj2-v98c) (CVE-2026-96638) | MODERATE | Pillow: BMP RLE decoder memory-amplification DoS via unbounded delta escape / absolute mode | introduced 9.1.0, fixed 13.0.0 | 13.0.0 | 2026-10-22 |
| [GHSA-g842-9rc4-69pw](../../2026/10/GHSA-g842-9rc4-69pw.md) (CVE-2026-96637) | HIGH | Pillow: Decompression bomb check bypass in SpiderImagePlugin.seek() leads to unbounded allocation DoS | introduced 0, fixed 13.0.0 | 13.0.0 | 2026-10-22 |
| [GHSA-4rr5-89j8-mwwm](https://github.com/advisories/GHSA-4rr5-89j8-mwwm) (CVE-2026-112396) | MODERATE | Pillow: Heap use-after-free when encoding TIFF to an in-memory buffer | introduced 11.3.0, fixed 13.0.0 | 13.0.0 | 2026-10-21 |
| [GHSA-gg2r-wvfm-q9rx](../../2026/10/GHSA-gg2r-wvfm-q9rx.md) (CVE-2026-112892) | HIGH | Pillow: MSP RLE decoder expands a tiny file into unbounded memory | introduced 4.1.0, fixed 13.0.0 | 13.0.0 | 2026-10-21 |
| [GHSA-fc9g-5qg7-mf45](https://github.com/advisories/GHSA-fc9g-5qg7-mf45) (CVE-2026-112891) | MODERATE | Pillow: Quadratic GIF comment copying during save | introduced 9.2.0, fixed 13.0.0 | 13.0.0 | 2026-10-21 |
| [GHSA-cp9v-662q-vvx9](../../2026/10/GHSA-cp9v-662q-vvx9.md) (CVE-2026-112405) | HIGH | Pillow: NULL pointer dereference in Image.merge via an unvalidated band 0 | introduced 12.0.0, fixed 13.0.0 | 13.0.0 | 2026-10-21 |
| [GHSA-j4m9-6w36-pw47](../../2026/10/GHSA-j4m9-6w36-pw47.md) (CVE-2026-112893) | HIGH | Pillow: Invalid free in FreeType glyph rendering when a stroker is active | introduced 10.0.0, fixed 13.0.0 | 13.0.0 | 2026-10-21 |
| [GHSA-p4wg-p73j-c528](../../2026/10/GHSA-p4wg-p73j-c528.md) (CVE-2026-112895) | HIGH | Pillow: Unbounded recursion parsing a PDF page tree or trailer chain (incomplete fix for CVE-2026-42310) | introduced 5.1.0, fixed 13.0.0 | 13.0.0 | 2026-10-20 |
| [GHSA-462x-pgg6-55fp](https://github.com/advisories/GHSA-462x-pgg6-55fp) (CVE-2026-112395) | MODERATE | Pillow tiled-TIFF decoder reads past tile buffer in copy4 (Unpack.c:1290) | introduced 8.2.0, fixed 13.0.0 | 13.0.0 | 2026-10-20 |
| [GHSA-9hw9-ch79-4vh6](https://github.com/advisories/GHSA-9hw9-ch79-4vh6) (CVE-2026-59205) | HIGH | Pillow: Controlled heap out-of-bounds write in Pillow \`ImageCmsTransform.apply()\` via output mode mismatch | introduced 0, fixed 12.3.0 | 12.3.0 | 2026-07-20 |
| [GHSA-vjc4-5qp5-m44j](https://github.com/advisories/GHSA-vjc4-5qp5-m44j) (CVE-2026-59204) | HIGH | Pillow JPEG2000 tiled decode retains a growing scratch buffer and can be used for denial of service | introduced 8.2.0, fixed 12.3.0 | 12.3.0 | 2026-07-20 |
| [GHSA-pg7v-jwj7-p798](https://github.com/advisories/GHSA-pg7v-jwj7-p798) (CVE-2026-59203) | MODERATE | Pillow EpsImagePlugin negative %%BeginBinary byte count causes infinite loop denial of service | introduced 12.0.0, fixed 12.3.0 | 12.3.0 | 2026-07-20 |
| [GHSA-phj9-mv4w-65pm](https://github.com/advisories/GHSA-phj9-mv4w-65pm) (CVE-2026-55380) | HIGH | Pillow \`GdImageFile.\_open()\`: image dimensions accepted without \`\_decompression_bomb_check()\` | introduced 0, fixed 12.3.0 | 12.3.0 | 2026-07-20 |
| [GHSA-45hq-cxwh-f6vc](https://github.com/advisories/GHSA-45hq-cxwh-f6vc) (CVE-2026-55379) | HIGH | Pillow \`BdfFontFile\`: \`Image.new()\` called without \`\_decompression_bomb_check()\` — bomb protection bypass via font loading | introduced 0, fixed 12.3.0 | 12.3.0 | 2026-07-20 |
| [GHSA-5x94-69rx-g8h2](https://github.com/advisories/GHSA-5x94-69rx-g8h2) (CVE-2026-54060) | HIGH | Pillow: \`FontFile.compile()\`: \`Image.new()\` called without \`\_decompression_bomb_check()\` | introduced 0, fixed 12.3.0 | 12.3.0 | 2026-07-20 |
| [GHSA-8v84-f9pq-wr9x](https://github.com/advisories/GHSA-8v84-f9pq-wr9x) (CVE-2026-54059) | HIGH | Pillow \`PcfFontFile.\_load_bitmaps()\`: \`Image.frombytes()\` called without \`\_decompression_bomb_check()\` — bomb protection bypass via PCF font loading | introduced 0, fixed 12.3.0 | 12.3.0 | 2026-07-20 |
| [GHSA-62p4-gmf7-7g93](https://github.com/advisories/GHSA-62p4-gmf7-7g93) (CVE-2026-54058) | HIGH | Pillow: Out-of-bounds read via attacker-controlled row stride on Pillow's mmap path (McIdas AREA files) | introduced 0, fixed 12.3.0 | 12.3.0 | 2026-07-20 |
| [GHSA-pwv6-vv43-88gr](https://github.com/advisories/GHSA-pwv6-vv43-88gr) (CVE-2026-42311) | HIGH | Pillow has an OOB Write with Invalid PSD Tile Extents (Integer Overflow) | introduced 10.3.0, fixed 12.2.0 | 12.2.0 | 2026-05-04 |
| [GHSA-r73j-pqj5-w3x7](https://github.com/advisories/GHSA-r73j-pqj5-w3x7) (CVE-2026-42310) | MODERATE | Pillow has a PDF Parsing Trailer Infinite Loop (DoS) | introduced 4.2.0, fixed 12.2.0 | 12.2.0 | 2026-05-04 |
| [GHSA-wjx4-4jcj-g98j](https://github.com/advisories/GHSA-wjx4-4jcj-g98j) (CVE-2026-42308) | MODERATE | Pillow has an integer overflow when processing fonts | introduced 0, fixed 12.2.0 | 12.2.0 | 2026-05-04 |
| [GHSA-5xmw-vc9v-4wf2](https://github.com/advisories/GHSA-5xmw-vc9v-4wf2) (CVE-2026-42309) | MODERATE | Pillow has a heap buffer overflow with nested list coordinates | introduced 11.2.1, fixed 12.2.0 | 12.2.0 | 2026-05-04 |
| [GHSA-whj4-6x5x-4v2j](https://github.com/advisories/GHSA-whj4-6x5x-4v2j) (CVE-2026-40192) | HIGH | FITS GZIP decompression bomb in Pillow | introduced 10.3.0, fixed 12.2.0 | 12.2.0 | 2026-04-13 |
| [GHSA-cfh3-3jmp-rvhc](https://github.com/advisories/GHSA-cfh3-3jmp-rvhc) (CVE-2026-25990) | HIGH | Pillow affected by out-of-bounds write when loading PSD images | introduced 10.3.0, fixed 12.1.1 | 12.1.1 | 2026-02-11 |
| [GHSA-xg8h-j46f-w952](https://github.com/advisories/GHSA-xg8h-j46f-w952) (CVE-2025-48379) | HIGH | Pillow vulnerability can cause write buffer overflow on BCn encoding | introduced 11.2.0, fixed 11.3.0 | 11.3.0 | 2025-07-01 |
| [GHSA-44wm-f244-xhp3](https://github.com/advisories/GHSA-44wm-f244-xhp3) (CVE-2024-28219) | HIGH | Pillow buffer overflow vulnerability | introduced 0, fixed 10.3.0 | 10.3.0 | 2024-04-03 |
| [GHSA-8ghj-p4vj-mr35](https://github.com/advisories/GHSA-8ghj-p4vj-mr35) (CVE-2023-44271) | HIGH | Pillow Denial of Service vulnerability | introduced 0, fixed 10.0.0 | 10.0.0 | 2023-11-03 |
| [GHSA-56pw-mpj4-fxww](https://github.com/advisories/GHSA-56pw-mpj4-fxww) (withdrawn) | HIGH | Duplicate Advisory: Bundled libwebp in Pillow vulnerable | introduced 0, fixed 10.0.1 | 10.0.1 | 2023-10-05 |
| [GHSA-m2vv-5vj5-2hm7](https://github.com/advisories/GHSA-m2vv-5vj5-2hm7) (CVE-2022-45198) | HIGH | Pillow vulnerable to Data Amplification attack. | introduced 0, fixed 9.2.0 | 9.2.0 | 2022-11-14 |
| [GHSA-q4mp-jvh2-76fj](https://github.com/advisories/GHSA-q4mp-jvh2-76fj) (CVE-2022-45199) | HIGH | Pillow subject to DoS via SAMPLESPERPIXEL tag | introduced 9.2.0, fixed 9.3.0 | 9.3.0 | 2022-11-14 |
| [GHSA-r7rm-8j6h-r933](https://github.com/advisories/GHSA-r7rm-8j6h-r933) (CVE-2020-5311) | CRITICAL | Buffer Copy without Checking Size of Input in Pillow | introduced 0, fixed 6.2.2 | 6.2.2 | 2022-05-24 |
| [GHSA-8m9x-pxwq-j236](https://github.com/advisories/GHSA-8m9x-pxwq-j236) (CVE-2014-3007) | CRITICAL | Pillow command injection | introduced 0, fixed 2.5.0 | 2.5.0 | 2022-05-17 |
| [GHSA-v9pc-9mvp-x87g](https://github.com/advisories/GHSA-v9pc-9mvp-x87g) (CVE-2016-3076) | HIGH | Pillow Buffer overflow in Jpeg2KEncode.c | introduced 2.5.0, fixed 3.1.2 | 3.1.2 | 2022-05-17 |
| [GHSA-x895-2wrm-hvp7](https://github.com/advisories/GHSA-x895-2wrm-hvp7) (CVE-2014-1932) | HIGH | PIL and Pillow Vulnerable to Symlink Attack on Tmpfiles | introduced 0, fixed 2.3.1 | 2.3.1 | 2022-05-17 |
| [GHSA-h5rf-vgqx-wjv2](https://github.com/advisories/GHSA-h5rf-vgqx-wjv2) (CVE-2014-9601) | HIGH | Pillow denial of service via PNG bomb | introduced 0, fixed 2.7.0 | 2.7.0 | 2022-05-14 |
| [GHSA-cfmr-38g9-f2h7](https://github.com/advisories/GHSA-cfmr-38g9-f2h7) (CVE-2014-3589) | HIGH | Pillow denial of service via Crafted Block Size | introduced 0, fixed 2.3.2 | 2.3.2 | 2022-05-14 |
| [GHSA-cfmr-38g9-f2h7](https://github.com/advisories/GHSA-cfmr-38g9-f2h7) (CVE-2014-3589) | HIGH | Pillow denial of service via Crafted Block Size | introduced 2.5, fixed 2.5.2 | 2.5.2 | 2022-05-14 |
| [GHSA-j6f7-g425-4gmx](https://github.com/advisories/GHSA-j6f7-g425-4gmx) (CVE-2014-3598) | HIGH | Pillow is vulnerable to Denial of Service (DOS) in the Jpeg2KImagePlugin | introduced 0, fixed 2.5.3 | 2.5.3 | 2022-05-14 |
| [GHSA-pw3c-h7wp-cvhx](https://github.com/advisories/GHSA-pw3c-h7wp-cvhx) (CVE-2022-22815) | MODERATE | Improper Initialization in Pillow | introduced 0, fixed 9.0.0 | 9.0.0 | 2022-01-12 |
| [GHSA-xrcv-f9gm-v42c](https://github.com/advisories/GHSA-xrcv-f9gm-v42c) (CVE-2022-22816) | MODERATE | Out-of-bounds Read in Pillow | introduced 0, fixed 9.0.0 | 9.0.0 | 2022-01-12 |
| [GHSA-8vj2-vxx3-667w](https://github.com/advisories/GHSA-8vj2-vxx3-667w) (CVE-2022-22817) | CRITICAL | Arbitrary expression injection in Pillow | introduced 0, fixed 9.0.1 | 9.0.1 | 2022-01-12 |
| [GHSA-p49h-hjvm-jg3h](https://github.com/advisories/GHSA-p49h-hjvm-jg3h) (CVE-2020-5312) | CRITICAL | PCX P mode buffer overflow in Pillow | introduced 0, fixed 6.2.2 | 6.2.2 | 2021-11-03 |
| [GHSA-3xv8-3j54-hgrp](https://github.com/advisories/GHSA-3xv8-3j54-hgrp) (CVE-2020-10378) | HIGH | Out-of-bounds read in Pillow | introduced 0, fixed 7.1.0 | 7.1.0 | 2021-11-03 |
| [GHSA-vcqg-3p29-xw73](https://github.com/advisories/GHSA-vcqg-3p29-xw73) (CVE-2020-5310) | CRITICAL | Integer overflow in Pillow | introduced 0, fixed 6.2.2 | 6.2.2 | 2021-11-03 |
| [GHSA-7534-mm45-c74v](https://github.com/advisories/GHSA-7534-mm45-c74v) (CVE-2021-34552) | CRITICAL | Buffer Overflow in Pillow | introduced 0, fixed 8.3.0 | 8.3.0 | 2021-10-05 |
| [GHSA-98vv-pw6r-q6q4](https://github.com/advisories/GHSA-98vv-pw6r-q6q4) (CVE-2021-23437) | HIGH | Uncontrolled Resource Consumption in pillow | introduced 5.2.0, fixed 8.3.2 | 8.3.2 | 2021-09-07 |
| [GHSA-q5hq-fp76-qmrc](https://github.com/advisories/GHSA-q5hq-fp76-qmrc) (CVE-2021-28677) | HIGH | Uncontrolled Resource Consumption in Pillow | introduced 0, fixed 8.2.0 | 8.2.0 | 2021-06-08 |
| [GHSA-rwv7-3v45-hg29](https://github.com/advisories/GHSA-rwv7-3v45-hg29) (CVE-2021-25288) | HIGH | Pillow Out-of-bounds Read vulnerability | introduced 2.4.0, fixed 8.2.0 | 8.2.0 | 2021-06-08 |
| [GHSA-g6rj-rv7j-xwp4](https://github.com/advisories/GHSA-g6rj-rv7j-xwp4) (CVE-2021-28675) | HIGH | Pillow denial of service | introduced 0, fixed 8.2.0 | 8.2.0 | 2021-06-08 |
| [GHSA-77gc-v2xv-rvvh](https://github.com/advisories/GHSA-77gc-v2xv-rvvh) (CVE-2021-25287) | HIGH | Out-of-bounds Read in Pillow | introduced 2.4.0, fixed 8.2.0 | 8.2.0 | 2021-06-08 |
| [GHSA-7r7m-5h27-29hp](https://github.com/advisories/GHSA-7r7m-5h27-29hp) (CVE-2021-28676) | HIGH | Potential infinite loop in Pillow | introduced 0, fixed 8.2.0 | 8.2.0 | 2021-06-08 |
| [GHSA-jgpv-4h4c-xhw3](https://github.com/advisories/GHSA-jgpv-4h4c-xhw3) (withdrawn) | HIGH | Duplicate Advisory: Uncontrolled Resource Consumption in pillow | introduced 0, fixed 8.1.2 | 8.1.2 | 2021-04-23 |
| [GHSA-mvg9-xffr-p774](https://github.com/advisories/GHSA-mvg9-xffr-p774) (CVE-2021-25291) | HIGH | Out of bounds read in Pillow | introduced 0, fixed 8.2.0 | 8.2.0 | 2021-03-29 |
| [GHSA-9hx2-hgq2-2g4f](https://github.com/advisories/GHSA-9hx2-hgq2-2g4f) (CVE-2021-25292) | MODERATE | Regular Expression Denial of Service (ReDoS) in Pillow | introduced 5.1.0, fixed 8.1.1 | 8.1.1 | 2021-03-29 |
| [GHSA-8xjq-8fcg-g5hw](https://github.com/advisories/GHSA-8xjq-8fcg-g5hw) (CVE-2021-25290) | HIGH | Out-of-bounds Write in Pillow | introduced 0, fixed 8.1.1 | 8.1.1 | 2021-03-29 |
| [GHSA-57h3-9rgr-c24m](https://github.com/advisories/GHSA-57h3-9rgr-c24m) (CVE-2021-25289) | CRITICAL | Out of bounds write in Pillow | introduced 0, fixed 8.1.1 | 8.1.1 | 2021-03-29 |
| [GHSA-f5g8-5qq7-938w](https://github.com/advisories/GHSA-f5g8-5qq7-938w) (CVE-2020-35653) | HIGH | Pillow Out-of-bounds Read | introduced 0, fixed 8.1.0 | 8.1.0 | 2021-03-18 |
| [GHSA-hf64-x4gq-p99h](https://github.com/advisories/GHSA-hf64-x4gq-p99h) (CVE-2020-35655) | MODERATE | Pillow Out-of-bounds Read | introduced 4.3.0, fixed 8.1.0 | 8.1.0 | 2021-03-18 |
| [GHSA-vqcj-wrf2-7v73](https://github.com/advisories/GHSA-vqcj-wrf2-7v73) (CVE-2020-35654) | HIGH | Pillow Out-of-bounds Write | introduced 0, fixed 8.1.0 | 8.1.0 | 2021-03-18 |
| [GHSA-3wvg-mj6g-m9cv](https://github.com/advisories/GHSA-3wvg-mj6g-m9cv) (CVE-2021-27922) | HIGH | Pillow Uncontrolled Resource Consumption | introduced 0, fixed 8.1.2 | 8.1.2 | 2021-03-18 |
| [GHSA-95q3-8gr9-gm8w](https://github.com/advisories/GHSA-95q3-8gr9-gm8w) (CVE-2021-27923) | HIGH | Pillow Denial of Service by Uncontrolled Resource Consumption | introduced 0, fixed 8.1.2 | 8.1.2 | 2021-03-18 |
| [GHSA-cqhg-xjhh-p8hf](https://github.com/advisories/GHSA-cqhg-xjhh-p8hf) (CVE-2020-10177) | HIGH | Out-of-bounds reads in Pillow | introduced 0, fixed 7.1.0 | 7.1.0 | 2020-07-27 |
| [GHSA-8843-m7mw-mxqm](https://github.com/advisories/GHSA-8843-m7mw-mxqm) (CVE-2020-10379) | HIGH | Buffer overflow in Pillow | introduced 0, fixed 7.1.0 | 7.1.0 | 2020-07-27 |
| [GHSA-vj42-xq3r-hr3r](https://github.com/advisories/GHSA-vj42-xq3r-hr3r) (CVE-2020-10994) | HIGH | Out-of-bounds reads in Pillow | introduced 0, fixed 7.1.0 | 7.1.0 | 2020-07-27 |
| [GHSA-43fq-w8qq-v88h](https://github.com/advisories/GHSA-43fq-w8qq-v88h) (CVE-2020-11538) | CRITICAL | Out-of-bounds read in Pillow | introduced 0, fixed 7.1.0 | 7.1.0 | 2020-07-27 |
| [GHSA-r854-96gq-rfg3](https://github.com/advisories/GHSA-r854-96gq-rfg3) (CVE-2014-1933) | MODERATE | Pillow Temporary file name leakage | introduced 0, fixed 2.3.1 | 2.3.1 | 2020-05-18 |
| [GHSA-5gm3-px64-rw72](https://github.com/advisories/GHSA-5gm3-px64-rw72) (CVE-2019-19911) | HIGH | Uncontrolled Resource Consumption in Pillow | introduced 0, fixed 6.2.2 | 6.2.2 | 2020-04-01 |
| [GHSA-j7mj-748x-7p78](https://github.com/advisories/GHSA-j7mj-748x-7p78) (CVE-2019-16865) | HIGH | DOS attack in Pillow when processing specially crafted image files | introduced 0, fixed 6.2.0 | 6.2.0 | 2019-10-22 |
| [GHSA-hvr8-466p-75rh](https://github.com/advisories/GHSA-hvr8-466p-75rh) (CVE-2016-4009) | CRITICAL | Pillow Integer overflow in ImagingResampleHorizontal | introduced 0, fixed 3.1.1 | 3.1.1 | 2018-07-24 |
| [GHSA-8xjv-v9xq-m5h9](https://github.com/advisories/GHSA-8xjv-v9xq-m5h9) (CVE-2016-0775) | HIGH | Pillow Buffer overflow in ImagingFliDecode | introduced 0, fixed 3.1.1 | 3.1.1 | 2018-07-24 |
| [GHSA-3c5c-7235-994j](https://github.com/advisories/GHSA-3c5c-7235-994j) (CVE-2016-2533) | HIGH | Pillow buffer overflow in ImagingPcdDecode | introduced 0, fixed 3.1.1 | 3.1.1 | 2018-07-24 |
| [GHSA-rwr3-c2q8-gm56](https://github.com/advisories/GHSA-rwr3-c2q8-gm56) (CVE-2016-9189) | MODERATE | Pillow Integer overflow in Map.c | introduced 0, fixed 3.3.2 | 3.3.2 | 2018-07-24 |
| [GHSA-hggx-3h72-49ww](https://github.com/advisories/GHSA-hggx-3h72-49ww) (CVE-2016-0740) | MODERATE | Pillow Buffer overflow in ImagingLibTiffDecode | introduced 0, fixed 3.1.1 | 3.1.1 | 2018-07-24 |
