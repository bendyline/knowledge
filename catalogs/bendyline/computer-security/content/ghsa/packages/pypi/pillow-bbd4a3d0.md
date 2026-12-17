---
id: "ghsa-package-pypi-pillow-bbd4a3d0"
title: "Pillow"
aliases:
  - "PyPI/Pillow"
  - "Pillow (PyPI)"
  - "pkg:pypi/Pillow"
ghsaPackage:
  ecosystem: "PyPI"
  name: "Pillow"
  advisories: 46
  moderate: 12
  high: 28
  critical: 5
  low: 1
  latest: "2026-11-12"
---

# Pillow

Security advisories reviewed by GitHub for the PyPI package Pillow: 46 advisories (5 critical, 28 high, 12 moderate, 1 low), most recently published 2026-11-12. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=Pillow>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-wqgw-9xfh-qf2g](https://github.com/advisories/GHSA-wqgw-9xfh-qf2g) (CVE-2026-128066) | MODERATE | Pillow: Memory DoS in TIFF and EXIF IFD parsing via overlapping tag data | introduced 0, fixed 13.0.0 | 13.0.0 | 2026-11-12 |
| [GHSA-xcvg-w56q-r89m](../../2026/11/GHSA-xcvg-w56q-r89m.md) (CVE-2026-128067) | HIGH | Pillow: Heap buffer overflow saving TIFF with libtiff when tags override image size | introduced 0, fixed 13.0.0 | 13.0.0 | 2026-11-12 |
| [GHSA-654x-cwwv-5j9c](https://github.com/advisories/GHSA-654x-cwwv-5j9c) (CVE-2026-114501) | MODERATE | Pillow: Arrow export leaks stale heap memory when PILLOW_ALIGNMENT \> 1 | introduced 11.2.1, fixed 13.0.0 | 13.0.0 | 2026-10-23 |
| [GHSA-g7cr-3p24-7wf7](../../2026/10/GHSA-g7cr-3p24-7wf7.md) (CVE-2026-96778) | HIGH | Pillow: Heap buffer overflow writing JPEG comment after ICC profile fills buffer | introduced 9.4.0, fixed 13.0.0 | 13.0.0 | 2026-10-22 |
| [GHSA-9v9v-9qvf-h2hj](../../2026/10/GHSA-9v9v-9qvf-h2hj.md) (CVE-2026-96644) | HIGH | Pillow: Heap over-read in WMF/EMF rendering via 16-bit dimension truncation (Windows builds) | introduced 0, fixed 13.0.0 | 13.0.0 | 2026-10-22 |
| [GHSA-g4qv-2jxx-769h](../../2026/10/GHSA-g4qv-2jxx-769h.md) (CVE-2026-96643) | HIGH | Pillow: PNG eXIf chunk makes EXIF parsing run in quadratic time | introduced 11.0.0, fixed 13.0.0 | 13.0.0 | 2026-10-22 |
| [GHSA-3j72-p6qg-6xp7](../../2026/10/GHSA-3j72-p6qg-6xp7.md) (CVE-2026-96642) | HIGH | Pillow: TarIO negative size field causes infinite CPU-spin loop | introduced 0, fixed 13.0.0 | 13.0.0 | 2026-10-22 |
| [GHSA-mrfp-p49p-3hf2](../../2026/10/GHSA-mrfp-p49p-3hf2.md) (CVE-2026-96640) | HIGH | Pillow PDF append accepts malformed shared page-tree DAG causing resource exhaustion | introduced 5.1.0, fixed 13.0.0 | 13.0.0 | 2026-10-22 |
| [GHSA-v9pv-5gc8-w2m6](../../2026/10/GHSA-v9pv-5gc8-w2m6.md) (CVE-2026-96639) | CRITICAL | Pillow multi-frame loaders can reuse stale native image storage after mode transitions | introduced 11.0.0, fixed 13.0.0 | 13.0.0 | 2026-10-22 |
| [GHSA-p8hx-v2p6-rp84](https://github.com/advisories/GHSA-p8hx-v2p6-rp84) (CVE-2026-96636) | MODERATE | Pillow: Decompression-bomb protection bypass via multi-frame seek() in MPO and DCX (MpoImageFile.seek / DcxImageFile.seek) | introduced 0, fixed 13.0.0 | 13.0.0 | 2026-10-22 |
| [GHSA-xvh5-g6gv-559v](../../2026/10/GHSA-xvh5-g6gv-559v.md) (CVE-2026-112902) | HIGH | Pillow: Memory disclosure and segfault in libtiff encoder via crafted TIFF tags | introduced 5.4.0, fixed 13.0.0 | 13.0.0 | 2026-10-21 |
| [GHSA-332p-7hrc-92wf](../../2026/10/GHSA-332p-7hrc-92wf.md) (CVE-2026-112393) | CRITICAL | Pillow: Heap buffer overflow in \_tiffWriteProc when saving TIFF to BytesIO | introduced 2.0.0, fixed 13.0.0 | 13.0.0 | 2026-10-21 |
| [GHSA-f2g6-542v-9j58](../../2026/10/GHSA-f2g6-542v-9j58.md) (CVE-2026-112406) | HIGH | Pillow: Infinite loop in PdfParser.rewrite_pages on page tree Parent cycle | introduced 5.1.0, fixed 13.0.0 | 13.0.0 | 2026-10-21 |
| [GHSA-5xm2-6676-qcp9](../../2026/10/GHSA-5xm2-6676-qcp9.md) (CVE-2026-112399) | HIGH | Pillow: APNG background disposal allocates full canvas before decompression bomb check | introduced 8.1.0, fixed 13.0.0 | 13.0.0 | 2026-10-21 |
| [GHSA-jg86-v3jv-hrpm](../../2026/10/GHSA-jg86-v3jv-hrpm.md) (CVE-2026-112894) | HIGH | Pillow: Quadratic-time DoS in PDF save_all (PdfParser.next_object_id) | introduced 5.1.0, fixed 13.0.0 | 13.0.0 | 2026-10-21 |
| [GHSA-254f-3936-288h](https://github.com/advisories/GHSA-254f-3936-288h) (CVE-2026-112391) | MODERATE | Pillow: PdfParser can recurse without limit in get_value() and linearize_page_tree() | introduced 5.1.0, fixed 13.0.0 | 13.0.0 | 2026-10-21 |
| [GHSA-xgh8-jp6q-p5x8](https://github.com/advisories/GHSA-xgh8-jp6q-p5x8) (CVE-2026-112901) | MODERATE | Pillow: ReDoS in XbmImagePlugin: 512-byte file stalls Image.open() for minutes | introduced 0, fixed 13.0.0 | 13.0.0 | 2026-10-21 |
| [GHSA-rfgq-q3w2-pmv2](https://github.com/advisories/GHSA-rfgq-q3w2-pmv2) (CVE-2026-112898) | MODERATE | Pillow: Image.quantize() with empty palette leaks uninitialized stack memory | introduced 9.1.0, fixed 13.0.0 | 13.0.0 | 2026-10-21 |
| [GHSA-74r2-7ff9-mjj2](https://github.com/advisories/GHSA-74r2-7ff9-mjj2) (CVE-2026-112401) | MODERATE | Pillow: Quadratic GIF comment concatenation allows DoS in Image.open() | introduced 5.4.0, fixed 13.0.0 | 13.0.0 | 2026-10-21 |
| [GHSA-22hg-r758-rrw9](../../2026/10/GHSA-22hg-r758-rrw9.md) (CVE-2026-112390) | HIGH | Pillow: Infinite loop in MIC n_frames when the embedded TIFF | introduced 7.2.0, fixed 13.0.0 | 13.0.0 | 2026-10-21 |
| [GHSA-27h8-gf7j-v5hc](../../2026/10/GHSA-27h8-gf7j-v5hc.md) (CVE-2026-112392) | HIGH | Pillow: NULL dereference in ImagingExpand via rank filters on zero-size images | introduced 0, fixed 13.0.0 | 13.0.0 | 2026-10-21 |
| [GHSA-7mwm-ghpf-9vrm](../../2026/10/GHSA-7mwm-ghpf-9vrm.md) (CVE-2026-112402) | HIGH | Pillow: Double free in ImagingScaleAffine on calloc failure via Image.transform | introduced 0, fixed 13.0.0 | 13.0.0 | 2026-10-21 |
| [GHSA-4558-3h8r-v8xp](https://github.com/advisories/GHSA-4558-3h8r-v8xp) (CVE-2026-112394) | MODERATE | Pillow: P;2L and P;4L decoders may read 1 to 3 bytes past the passed buffer size | introduced 0, fixed 13.0.0 | 13.0.0 | 2026-10-21 |
| [GHSA-w889-685w-c8fh](../../2026/10/GHSA-w889-685w-c8fh.md) (CVE-2026-112900) | CRITICAL | Pillow: Argument Injection in Ghostscript call, potentially leading into RCE | introduced 2.6.0, fixed 13.0.0 | 13.0.0 | 2026-10-21 |
| [GHSA-58r4-6rv3-gfh8](../../2026/10/GHSA-58r4-6rv3-gfh8.md) (CVE-2026-112397) | HIGH | Pillow: Out-of-bounds access in \_imagingmorph on a zero-width image | introduced 0, fixed 13.0.0 | 13.0.0 | 2026-10-20 |
| [GHSA-65qm-jvmh-6pqg](../../2026/10/GHSA-65qm-jvmh-6pqg.md) (CVE-2026-112400) | HIGH | Pillow: GIF seek keeps rejected size after DecompressionBombError, allowing DoS | introduced 9.2.0, fixed 13.0.0 | 13.0.0 | 2026-10-20 |
| [GHSA-vx6w-vv9f-6gvg](https://github.com/advisories/GHSA-vx6w-vv9f-6gvg) (CVE-2026-112899) | MODERATE | Pillow: EPS load(scale) lets Ghostscript render past the decompression bomb limit | introduced 2.3.0, fixed 13.0.0 | 13.0.0 | 2026-10-20 |
| [GHSA-q45j-58j2-45rg](../../2026/10/GHSA-q45j-58j2-45rg.md) (CVE-2026-112897) | HIGH | Pillow: TiffDecode returns uninitialized memory as pixels for short JPEG strips | introduced 5.3.0, fixed 13.0.0 | 13.0.0 | 2026-10-20 |
| [GHSA-pchr-8j38-3x4p](../../2026/10/GHSA-pchr-8j38-3x4p.md) (CVE-2026-112896) | HIGH | Pillow: TIFF encoder ColorMap plane-size mismatch causes a heap out-of-bounds read | introduced 0, fixed 13.0.0 | 13.0.0 | 2026-10-20 |
| [GHSA-c6hw-5grf-ff96](../../2026/10/GHSA-c6hw-5grf-ff96.md) (CVE-2026-112404) | HIGH | Pillow: OOB read in TiffDecode.c tile and RGBA paths leaks heap memory into pixels | introduced 8.1.0, fixed 13.0.0 | 13.0.0 | 2026-10-20 |
| [GHSA-8g5g-8vmr-9782](../../2026/10/GHSA-8g5g-8vmr-9782.md) (CVE-2026-112403) | CRITICAL | Pillow: Heap buffer overflow in ImagingJpegDecode | introduced 0, fixed 13.0.0 | 13.0.0 | 2026-10-20 |
| [GHSA-jjj6-mw9f-p565](https://github.com/advisories/GHSA-jjj6-mw9f-p565) (CVE-2026-59200) | HIGH | Pillow: Decompression Bomb DoS via PdfParser.PdfStream.decode() | introduced 5.1.0, fixed 12.3.0 | 12.3.0 | 2026-07-20 |
| [GHSA-6r8x-57c9-28j4](https://github.com/advisories/GHSA-6r8x-57c9-28j4) (CVE-2026-59199) | HIGH | Pillow: Heap out-of-bounds write \`Image.paste()\` / \`Image.crop()\` via signed coordinate overflow | introduced 0, fixed 12.3.0 | 12.3.0 | 2026-07-20 |
| [GHSA-fj7v-r99m-22gq](https://github.com/advisories/GHSA-fj7v-r99m-22gq) (CVE-2026-59198) | MODERATE | Pillow TGA RLE encoder can serialize up to \~57 KB of adjacent heap data into generated images | introduced 5.2.0, fixed 12.3.0 | 12.3.0 | 2026-07-20 |
| [GHSA-xj96-63gp-2gmr](https://github.com/advisories/GHSA-xj96-63gp-2gmr) (CVE-2026-59197) | HIGH | Pillow: Heap out-of-bounds write in \`ImageFilter.RankFilter\` via integer overflow in \`ImagingExpand\` | introduced 0, fixed 12.3.0 | 12.3.0 | 2026-07-20 |
| [GHSA-4x4j-2g7c-83w6](https://github.com/advisories/GHSA-4x4j-2g7c-83w6) (CVE-2026-55798) | MODERATE | Pillow: WindowsViewer.get_command() OS command injection via unescaped shell path | introduced 0, fixed 12.3.0 | 12.3.0 | 2026-07-20 |
| [GHSA-3f63-hfp8-52jq](https://github.com/advisories/GHSA-3f63-hfp8-52jq) (CVE-2023-50447) | CRITICAL | Arbitrary Code Execution in Pillow | introduced 0, fixed 10.2.0 | 10.2.0 | 2024-01-19 |
| [GHSA-j7hp-h8jx-5ppr](https://github.com/advisories/GHSA-j7hp-h8jx-5ppr) (CVE-2023-4863) (known exploited: [CVE-2023-4863](../../../kev/2023/CVE-2023-4863.md)) | HIGH | libwebp: OOB write in BuildHuffmanTable | introduced 0, fixed 10.0.1 | 10.0.1 | 2023-09-12 |
| [GHSA-hr8g-f6r6-mr22](https://github.com/advisories/GHSA-hr8g-f6r6-mr22) (CVE-2022-30595) | HIGH | Buffer over-flow in Pillow | introduced 9.1.0, fixed 9.1.1; versions 9.1.0 | 9.1.1 | 2022-05-26 |
| [GHSA-4fx9-vc88-q2xc](https://github.com/advisories/GHSA-4fx9-vc88-q2xc) | LOW | Infinite loop in Pillow | introduced 0, fixed 9.0.0 | 9.0.0 | 2022-03-11 |
| [GHSA-9j59-75qj-795w](https://github.com/advisories/GHSA-9j59-75qj-795w) (CVE-2022-24303) | HIGH | Path traversal in Pillow | introduced 0, fixed 9.0.1 | 9.0.1 | 2022-03-11 |
| [GHSA-hjfx-8p6c-g7gx](https://github.com/advisories/GHSA-hjfx-8p6c-g7gx) (CVE-2021-28678) | MODERATE | Insufficient Verification of Data Authenticity in Pillow | introduced 5.1.0, fixed 8.2.0 | 8.2.0 | 2021-06-08 |
| [GHSA-p43w-g3c5-g5mq](https://github.com/advisories/GHSA-p43w-g3c5-g5mq) (CVE-2021-25293) | HIGH | Out of bounds read in Pillow | introduced 4.3.0, fixed 8.1.1 | 8.1.1 | 2021-03-29 |
| [GHSA-f4w8-cv6p-x6r5](https://github.com/advisories/GHSA-f4w8-cv6p-x6r5) (CVE-2021-27921) | HIGH | Pillow Denial of Service by Uncontrolled Resource Consumption | introduced 0, fixed 8.1.2 | 8.1.2 | 2021-03-18 |
| [GHSA-hj69-c76v-86wr](https://github.com/advisories/GHSA-hj69-c76v-86wr) (CVE-2020-5313) | HIGH | Out-of-bounds Read in Pillow | introduced 0, fixed 6.2.2 | 6.2.2 | 2020-04-01 |
| [GHSA-w4vg-rf63-f3j3](https://github.com/advisories/GHSA-w4vg-rf63-f3j3) (CVE-2016-9190) | HIGH | Arbitrary code using "crafted image file" approach affecting Pillow | introduced 0, fixed 3.3.2 | 3.3.2 | 2018-07-12 |
