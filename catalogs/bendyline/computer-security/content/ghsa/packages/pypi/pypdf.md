---
id: "ghsa-package-pypi-pypdf"
title: "pypdf"
aliases:
  - "PyPI/pypdf"
  - "pypdf (PyPI)"
  - "pkg:pypi/pypdf"
ghsaPackage:
  ecosystem: "PyPI"
  name: "pypdf"
  advisories: 71
  high: 22
  moderate: 45
  low: 4
  latest: "2026-12-22"
---

# pypdf

Security advisories reviewed by GitHub for the PyPI package pypdf: 71 advisories (22 high, 45 moderate, 4 low), most recently published 2026-12-22. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=pypdf>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-vxwm-8m4v-3m2w](../../2026/12/GHSA-vxwm-8m4v-3m2w.md) (CVE-2026-150312) | HIGH | pypdf allows excessive memory use through crafted CMap entries | introduced 0, fixed 7.2.0 | 7.2.0 | 2026-12-22 |
| [GHSA-3mrm-rpjc-6xv3](../../2026/12/GHSA-3mrm-rpjc-6xv3.md) (withdrawn) | HIGH | Duplicate Advisory: pypdf allows excessive memory use through crafted CMap entries | introduced 0 |  | 2026-12-11 |
| [GHSA-5849-834g-hvw5](../../2026/10/GHSA-5849-834g-hvw5.md) (CVE-2026-119203) | HIGH | pypdf has possible infinite loop when hitting EOF in standard xref table during trailer search | introduced 0, fixed 6.21.4 | 6.21.4 | 2026-10-30 |
| [GHSA-cggf-277g-3q54](../../2026/10/GHSA-cggf-277g-3q54.md) (CVE-2026-119204) | HIGH | pypdf has possible large memory usage when parsing page tree | introduced 0, fixed 6.21.4 | 6.21.4 | 2026-10-30 |
| [GHSA-mfr5-77xh-9j7h](../../2026/10/GHSA-mfr5-77xh-9j7h.md) (CVE-2026-119205) | HIGH | pypdf has possible infinite loop when cloning dictionaries | introduced 0, fixed 6.21.4 | 6.21.4 | 2026-10-30 |
| [GHSA-42gh-23hr-vphw](../../2026/10/GHSA-42gh-23hr-vphw.md) (CVE-2026-119206) | HIGH | pypdf has possible long runtimes when retrieving page labels | introduced 0, fixed 6.21.3 | 6.21.3 | 2026-10-30 |
| [GHSA-4vqv-7265-gm2w](../../2026/10/GHSA-4vqv-7265-gm2w.md) (CVE-2026-119207) | HIGH | pypdf has possible large memory usage for exceptions in strict mode | introduced 0, fixed 6.21.3 | 6.21.3 | 2026-10-30 |
| [GHSA-62m5-6wh8-28x7](../../2026/10/GHSA-62m5-6wh8-28x7.md) (CVE-2026-119208) | HIGH | pypdf has possible long runtimes/large memory usage for encrypted PDF files | introduced 0, fixed 6.21.3 | 6.21.3 | 2026-10-30 |
| [GHSA-x3rh-gjgm-fmqc](../../2026/10/GHSA-x3rh-gjgm-fmqc.md) (CVE-2026-119209) | HIGH | pypdf has possible large memory usage when parsing cross-reference streams | introduced 0, fixed 6.21.3 | 6.21.3 | 2026-10-30 |
| [GHSA-6c7f-9265-g8fw](../../2026/10/GHSA-6c7f-9265-g8fw.md) (CVE-2026-115572) | HIGH | pypdf: Possible long runtimes for repeated references to the same missing object | introduced 0, fixed 6.21.2 | 6.21.2 | 2026-10-23 |
| [GHSA-jr96-gvgh-j3r4](../../2026/10/GHSA-jr96-gvgh-j3r4.md) (CVE-2026-115585) | HIGH | pypdf: Possible long runtimes for repeated malformed cross-reference entries (Follow-up) | introduced 0, fixed 6.21.2 | 6.21.2 | 2026-10-23 |
| [GHSA-gmh7-3g9r-mjh5](../../2026/10/GHSA-gmh7-3g9r-mjh5.md) (CVE-2026-115580) | HIGH | pypdf: Possible long runtimes for large xref table header limits | introduced 0, fixed 6.21.2 | 6.21.2 | 2026-10-23 |
| [GHSA-6vvc-x485-93v7](https://github.com/advisories/GHSA-6vvc-x485-93v7) (CVE-2026-113789) | MODERATE | pypdf: Possible long runtimes/large memory usage when retrieving form fields | introduced 0, fixed 6.21.0 | 6.21.0 | 2026-10-22 |
| [GHSA-f54x-cmq8-qg57](https://github.com/advisories/GHSA-f54x-cmq8-qg57) (CVE-2026-113790) | MODERATE | pypdf: Possible large memory usage when parsing arrays and dictionaries | introduced 0, fixed 6.21.0 | 6.21.0 | 2026-10-22 |
| [GHSA-cgf9-327m-v77c](https://github.com/advisories/GHSA-cgf9-327m-v77c) (CVE-2026-113791) | MODERATE | pypdf: Possible large memory usage when parsing content streams | introduced 0, fixed 6.21.0 | 6.21.0 | 2026-10-22 |
| [GHSA-5hx5-vpf9-5wcv](https://github.com/advisories/GHSA-5hx5-vpf9-5wcv) (CVE-2026-113786) | LOW | pypdf: Unvalidated JPEG image data loading | introduced 0, fixed 6.21.1 | 6.21.1 | 2026-10-21 |
| [GHSA-qfv9-64jg-mh7p](https://github.com/advisories/GHSA-qfv9-64jg-mh7p) (CVE-2026-113792) | MODERATE | pypdf: Possible infinite loop in PdfWriter.find_outline_item | introduced 0, fixed 6.20.1 | 6.20.1 | 2026-10-21 |
| [GHSA-9mx8-4j7g-633p](https://github.com/advisories/GHSA-9mx8-4j7g-633p) (CVE-2026-113793) | MODERATE | pypdf: Possible infinite loop when removing tree items | introduced 0, fixed 6.20.1 | 6.20.1 | 2026-10-21 |
| [GHSA-39mj-jf6j-2qj3](https://github.com/advisories/GHSA-39mj-jf6j-2qj3) (CVE-2026-113794) | MODERATE | pypdf: Possible infinite loop when hitting EOF in standard xref table | introduced 0, fixed 6.20.0 | 6.20.0 | 2026-10-21 |
| [GHSA-7mh2-4gg2-979f](https://github.com/advisories/GHSA-7mh2-4gg2-979f) (CVE-2026-113795) | MODERATE | pypdf: Possible large memory usage for streams with multiple filters | introduced 0, fixed 6.20.0 | 6.20.0 | 2026-10-21 |
| [GHSA-v247-6f48-mgcj](https://github.com/advisories/GHSA-v247-6f48-mgcj) (CVE-2026-102999) | HIGH | pypdf: Possible long runtimes with large amount of embedded files | introduced 0, fixed 6.19.0 | 6.19.0 | 2026-10-01 |
| [GHSA-php9-fj8v-98fj](https://github.com/advisories/GHSA-php9-fj8v-98fj) (CVE-2026-102998) | HIGH | pypdf: Possible long runtimes when generating appearance streams | introduced 0, fixed 6.19.0 | 6.19.0 | 2026-10-01 |
| [GHSA-w23x-9jrw-r45c](https://github.com/advisories/GHSA-w23x-9jrw-r45c) (CVE-2026-103000) | HIGH | pypdf: Possible large memory usage when retrieving alphabetical page labels | introduced 0, fixed 6.19.0 | 6.19.0 | 2026-10-01 |
| [GHSA-jw7q-gvrg-4vj3](https://github.com/advisories/GHSA-jw7q-gvrg-4vj3) (CVE-2026-102997) | HIGH | pypdf: Possible long runtimes for partially malformed FlateDecode streams (Follow-up) | introduced 0, fixed 6.18.1 | 6.18.1 | 2026-10-01 |
| [GHSA-g9cg-prrw-2r8q](https://github.com/advisories/GHSA-g9cg-prrw-2r8q) (CVE-2026-102996) | HIGH | pypdf: Possible large memory usage when parsing font data | introduced 0, fixed 6.18.1 | 6.18.1 | 2026-10-01 |
| [GHSA-fp3h-c4fm-7vvf](https://github.com/advisories/GHSA-fp3h-c4fm-7vvf) (CVE-2026-102995) | HIGH | pypdf: Possible large memory usage for large /ToUnicode streams (Follow-up 2) | introduced 0, fixed 6.18.1 | 6.18.1 | 2026-10-01 |
| [GHSA-5jq2-8x83-x246](https://github.com/advisories/GHSA-5jq2-8x83-x246) (CVE-2026-102994) | HIGH | pypdf: Possible long runtimes/large memory usage when parsing indirect objects | introduced 0, fixed 6.18.0 | 6.18.0 | 2026-10-01 |
| [GHSA-qv6h-rv94-w285](https://github.com/advisories/GHSA-qv6h-rv94-w285) (CVE-2026-102993) | HIGH | pypdf: Possible large memory usage when retrieving Roman page labels | introduced 0, fixed 6.17.0 | 6.17.0 | 2026-10-01 |
| [GHSA-fc8x-2rww-xw9m](https://github.com/advisories/GHSA-fc8x-2rww-xw9m) (CVE-2026-82398) | MODERATE | pypdf: Inefficient handling of non-whitespace inputs in read_until_whitespace | introduced 0, fixed 6.15.0 | 6.15.0 | 2026-09-02 |
| [GHSA-23w6-3w8w-8484](https://github.com/advisories/GHSA-23w6-3w8w-8484) (CVE-2026-84310) | MODERATE | pypdf: Possible long runtimes/large memory usage when retrieving outlines | introduced 0, fixed 6.16.1 | 6.16.1 | 2026-09-01 |
| [GHSA-763m-79hh-57f2](https://github.com/advisories/GHSA-763m-79hh-57f2) (CVE-2026-84311) | MODERATE | pypdf: Possible long runtimes/large memory usage when extracting XForm objects | introduced 0, fixed 6.16.1 | 6.16.1 | 2026-09-01 |
| [GHSA-jp53-mhqp-8xcg](https://github.com/advisories/GHSA-jp53-mhqp-8xcg) (CVE-2026-84309) | MODERATE | pypdf: Possible infinite loop for TreeObject.insert_child | introduced 0, fixed 6.16.0 | 6.16.0 | 2026-09-01 |
| [GHSA-fp3f-mc75-235c](https://github.com/advisories/GHSA-fp3f-mc75-235c) (CVE-2026-71870) | MODERATE | pypdf: Possible large memory usage for large /ToUnicode streams | introduced 0, fixed 6.15.0 | 6.15.0 | 2026-08-07 |
| [GHSA-fwg2-594c-jp42](https://github.com/advisories/GHSA-fwg2-594c-jp42) (CVE-2026-71852) | MODERATE | pypdf: Possible long runtimes/large memory usage for large CID font width ranges | introduced 0, fixed 6.15.0 | 6.15.0 | 2026-08-07 |
| [GHSA-g867-7843-wf8q](https://github.com/advisories/GHSA-g867-7843-wf8q) (CVE-2026-59935) | HIGH | pypdf: Possible infinite loop for not terminated inline images (ASCII85 and ASCIIHex filter) | introduced 0, fixed 6.14.2 | 6.14.2 | 2026-07-23 |
| [GHSA-5xf7-4p34-54qr](https://github.com/advisories/GHSA-5xf7-4p34-54qr) (CVE-2026-59936) | HIGH | pypdf: Possible infinite loop for not terminated inline images | introduced 0, fixed 6.14.1 | 6.14.1 | 2026-07-23 |
| [GHSA-55h5-xmcq-c37v](https://github.com/advisories/GHSA-55h5-xmcq-c37v) (CVE-2026-59937) | MODERATE | pypdf: Possible long runtimes for repeated malformed cross-reference entries | introduced 0, fixed 6.14.0 | 6.14.0 | 2026-07-23 |
| [GHSA-5qjq-93h5-hrgp](https://github.com/advisories/GHSA-5qjq-93h5-hrgp) (CVE-2026-59938) | MODERATE | pypdf: Possible large memory usage for wrong image dimensions | introduced 0, fixed 6.14.0 | 6.14.0 | 2026-07-23 |
| [GHSA-g9xf-7f8q-9mcj](https://github.com/advisories/GHSA-g9xf-7f8q-9mcj) (CVE-2026-54651) | MODERATE | pypdf: Possible infinite loop when processing threads/articles in writer | introduced 0, fixed 6.13.1 | 6.13.1 | 2026-07-09 |
| [GHSA-jm82-fx9c-mx94](https://github.com/advisories/GHSA-jm82-fx9c-mx94) | MODERATE | pypdf: Missing stream length values ignore defined limits | introduced 0, fixed 6.13.3 | 6.13.3 | 2026-06-18 |
| [GHSA-m2v9-299j-rv96](https://github.com/advisories/GHSA-m2v9-299j-rv96) (CVE-2026-54531) | MODERATE | pypdf: Possible infinite loop when processing outlines/bookmarks in writer | introduced 0, fixed 6.13.0 | 6.13.0 | 2026-06-16 |
| [GHSA-52x6-gq3r-vpf4](https://github.com/advisories/GHSA-52x6-gq3r-vpf4) (CVE-2026-54530) | MODERATE | pypdf: Possible infinite loop when retrieving fonts for layout-mode text extraction | introduced 0, fixed 6.13.0 | 6.13.0 | 2026-06-16 |
| [GHSA-j543-4vmf-qm7v](https://github.com/advisories/GHSA-j543-4vmf-qm7v) (CVE-2026-49461) | MODERATE | pypdf: Possible large memory usage for form XObjects during text extraction | introduced 0, fixed 6.12.2 | 6.12.2 | 2026-06-16 |
| [GHSA-5hgr-hg42-57jg](https://github.com/advisories/GHSA-5hgr-hg42-57jg) (CVE-2026-49460) | MODERATE | pypdf: Inefficient decoding of FlateDecode PNG predictor streams | introduced 0, fixed 6.12.2 | 6.12.2 | 2026-06-16 |
| [GHSA-wjqc-6w8f-h24c](https://github.com/advisories/GHSA-wjqc-6w8f-h24c) (CVE-2026-48735) | MODERATE | pypdf: Manipulated XMP metadata streams can exhaust RAM | introduced 0, fixed 6.12.1 | 6.12.1 | 2026-06-16 |
| [GHSA-248m-82v9-q6g6](https://github.com/advisories/GHSA-248m-82v9-q6g6) (CVE-2026-48156) | MODERATE | pypdf: Possible long runtimes for zero-only width values in cross-reference streamsuntimes for zero-only width values in cross-reference streams | introduced 0, fixed 6.12.0 | 6.12.0 | 2026-06-12 |
| [GHSA-cj93-chg6-vgv8](https://github.com/advisories/GHSA-cj93-chg6-vgv8) (CVE-2026-48155) | MODERATE | pypdf: Possible large memory usage for large offsets for layout mode text | introduced 0, fixed 6.12.0 | 6.12.0 | 2026-06-12 |
| [GHSA-x284-j5p8-9c5p](https://github.com/advisories/GHSA-x284-j5p8-9c5p) (CVE-2026-41314) | MODERATE | pypdf: Manipulated FlateDecode image dimensions can exhaust RAM | introduced 0, fixed 6.10.2 | 6.10.2 | 2026-04-16 |
| [GHSA-4pxv-j86v-mhcw](https://github.com/advisories/GHSA-4pxv-j86v-mhcw) (CVE-2026-41313) | MODERATE | pypdf: Possible long runtimes for wrong size values in incremental mode | introduced 0, fixed 6.10.2 | 6.10.2 | 2026-04-16 |
| [GHSA-7gw9-cf7v-778f](https://github.com/advisories/GHSA-7gw9-cf7v-778f) (CVE-2026-41312) | MODERATE | pypdf: Manipulated FlateDecode predictor parameters can exhaust RAM | introduced 0, fixed 6.10.2 | 6.10.2 | 2026-04-16 |
| [GHSA-jj6c-8h6c-hppx](https://github.com/advisories/GHSA-jj6c-8h6c-hppx) (CVE-2026-41168) | MODERATE | pypdf has long runtimes for wrong size values in cross-reference and object streams | introduced 0, fixed 6.10.1 | 6.10.1 | 2026-04-15 |
| [GHSA-3crg-w4f6-42mx](https://github.com/advisories/GHSA-3crg-w4f6-42mx) (CVE-2026-40260) | MODERATE | pypdf: Manipulated XMP metadata entity declarations can exhaust RAM | introduced 0, fixed 6.10.0 | 6.10.0 | 2026-04-10 |
| [GHSA-87mj-5ggw-8qc3](https://github.com/advisories/GHSA-87mj-5ggw-8qc3) (CVE-2026-33699) | MODERATE | pypdf: Possible infinite loop during recovery attempts in DictionaryObject.read_from_stream | introduced 0, fixed 6.9.2 | 6.9.2 | 2026-03-25 |
| [GHSA-qpxp-75px-xjcp](https://github.com/advisories/GHSA-qpxp-75px-xjcp) (CVE-2026-33123) | MODERATE | pypdf has inefficient decoding of array-based streams | introduced 0, fixed 6.9.1 | 6.9.1 | 2026-03-18 |
| [GHSA-hqmh-ppp3-xvm7](https://github.com/advisories/GHSA-hqmh-ppp3-xvm7) (CVE-2026-31826) | MODERATE | pypdf: manipulated stream length values can exhaust RAM | introduced 0, fixed 6.8.0 | 6.8.0 | 2026-03-11 |
| [GHSA-9m86-7pmv-2852](https://github.com/advisories/GHSA-9m86-7pmv-2852) (CVE-2026-28804) | MODERATE | pypdf vulnerable to inefficient decoding of ASCIIHexDecode streams | introduced 0, fixed 6.7.5 | 6.7.5 | 2026-03-02 |
| [GHSA-f2v5-7jq9-h8cg](https://github.com/advisories/GHSA-f2v5-7jq9-h8cg) (CVE-2026-28351) | MODERATE | pypdf: Manipulated RunLengthDecode streams can exhaust RAM | introduced 0, fixed 6.7.4 | 6.7.4 | 2026-02-28 |
| [GHSA-x7hp-r3qg-r3cj](https://github.com/advisories/GHSA-x7hp-r3qg-r3cj) (CVE-2026-27888) | MODERATE | pypdf: Manipulated FlateDecode XFA streams can exhaust RAM | introduced 0, fixed 6.7.3 | 6.7.3 | 2026-02-26 |
| [GHSA-2rw7-x74f-jg35](https://github.com/advisories/GHSA-2rw7-x74f-jg35) (CVE-2026-27628) | LOW | pypdf has a possible infinite loop when loading circular /Prev entries in cross-reference streams | introduced 0, fixed 6.7.2 | 6.7.2 | 2026-02-25 |
| [GHSA-9mvc-8737-8j8h](https://github.com/advisories/GHSA-9mvc-8737-8j8h) (CVE-2026-27026) | MODERATE | pypdf possibly has long runtimes for malformed FlateDecode streams | introduced 0, fixed 6.7.1 | 6.7.1 | 2026-02-18 |
| [GHSA-wgvp-vg3v-2xq3](https://github.com/advisories/GHSA-wgvp-vg3v-2xq3) (CVE-2026-27025) | MODERATE | pypdf has possible long runtimes/large memory usage for large /ToUnicode streams | introduced 0, fixed 6.7.1 | 6.7.1 | 2026-02-18 |
| [GHSA-996q-pr4m-cvgq](https://github.com/advisories/GHSA-996q-pr4m-cvgq) (CVE-2026-27024) | MODERATE | pypdf has a possible infinite loop when processing TreeObject | introduced 0, fixed 6.7.1 | 6.7.1 | 2026-02-18 |
| [GHSA-2q4j-m29v-hq73](https://github.com/advisories/GHSA-2q4j-m29v-hq73) (CVE-2026-24688) | MODERATE | pypdf has possible Infinite Loop when processing outlines/bookmarks | introduced 0, fixed 6.6.2 | 6.6.2 | 2026-01-26 |
| [GHSA-4f6g-68pf-7vhv](https://github.com/advisories/GHSA-4f6g-68pf-7vhv) (CVE-2026-22691) | LOW | pypdf has possible long runtimes for malformed startxref | introduced 0, fixed 6.6.0 | 6.6.0 | 2026-01-09 |
| [GHSA-4xc4-762w-m6cg](https://github.com/advisories/GHSA-4xc4-762w-m6cg) (CVE-2026-22690) | LOW | pypdf has possible long runtimes for missing /Root object with large /Size values | introduced 0, fixed 6.6.0 | 6.6.0 | 2026-01-09 |
| [GHSA-m449-cwjh-6pw7](https://github.com/advisories/GHSA-m449-cwjh-6pw7) (CVE-2025-66019) | MODERATE | pypdf's LZWDecode streams be manipulated to exhaust RAM | introduced 0, fixed 6.4.0 | 6.4.0 | 2025-11-24 |
| [GHSA-jfx9-29x2-rv3j](https://github.com/advisories/GHSA-jfx9-29x2-rv3j) (CVE-2025-62708) | MODERATE | pypdf can exhaust RAM via manipulated LZWDecode streams | introduced 0, fixed 6.1.3 | 6.1.3 | 2025-10-22 |
| [GHSA-vr63-x8vc-m265](https://github.com/advisories/GHSA-vr63-x8vc-m265) (CVE-2025-62707) | MODERATE | pypdf possibly loops infinitely when reading DCT inline images without EOF marker | introduced 0, fixed 6.1.3 | 6.1.3 | 2025-10-22 |
| [GHSA-7hfw-26vp-jp8m](https://github.com/advisories/GHSA-7hfw-26vp-jp8m) (CVE-2025-55197) | MODERATE | PyPDF's Manipulated FlateDecode streams can exhaust RAM | introduced 0, fixed 6.0.0 | 6.0.0 | 2025-08-13 |
| [GHSA-wjcc-cq79-p63f](https://github.com/advisories/GHSA-wjcc-cq79-p63f) (CVE-2023-46250) | MODERATE | Possible Infinite Loop when PdfWriter(clone_from) is used with a PDF | introduced 3.7.0, fixed 3.17.0 | 3.17.0 | 2023-10-31 |
| [GHSA-4vvm-4w3v-6mr8](https://github.com/advisories/GHSA-4vvm-4w3v-6mr8) (CVE-2023-36464) | MODERATE | pypdf and PyPDF2 possible Infinite Loop when a comment isn't followed by a character | introduced 3.1.0, fixed 3.9.0 | 3.9.0 | 2023-06-30 |
