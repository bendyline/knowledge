---
id: "ghsa-package-npm-tar"
title: "tar"
aliases:
  - "npm/tar"
  - "tar (npm)"
  - "pkg:npm/tar"
ghsaPackage:
  ecosystem: "npm"
  name: "tar"
  advisories: 74
  low: 5
  moderate: 16
  high: 52
  critical: 1
  latest: "2026-12-30"
---

# tar

Security advisories reviewed by GitHub for the npm package tar: 74 advisories (1 critical, 52 high, 16 moderate, 5 low), most recently published 2026-12-30. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=tar>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-h4px-73qx-fmc4](https://github.com/advisories/GHSA-h4px-73qx-fmc4) (CVE-2026-161966) | LOW | node-tar: On Windows, extract() writes a file through a symbolic link whose target does not exist | introduced 8.2.0, fixed 8.2.2 | 8.2.2 | 2026-12-30 |
| [GHSA-q375-c72j-q2hj](https://github.com/advisories/GHSA-q375-c72j-q2hj) (CVE-2026-161970) | LOW | node-tar: Windows Drive Root Bypasses preservePaths False in PackBase.#finish() via Post-Strip winchars.decode() | introduced 0, fixed 8.2.1 | 8.2.1 | 2026-12-30 |
| [GHSA-4fq2-59rh-c7cw](https://github.com/advisories/GHSA-4fq2-59rh-c7cw) (CVE-2026-162009) | MODERATE | node-tar creates a symlink pointing outside the extraction directory on Linux and macOS | introduced 8.0.0, fixed 8.1.9 | 8.1.9 | 2026-12-29 |
| [GHSA-fv35-hr65-fh5c](https://github.com/advisories/GHSA-fv35-hr65-fh5c) (CVE-2026-161993) | MODERATE | node-tar: Archive paths of repeated \`c:\` roots cost quadratic CPU on extraction | introduced 4.4.18, fixed 8.0.0 | 8.0.0 | 2026-12-29 |
| [GHSA-fv35-hr65-fh5c](https://github.com/advisories/GHSA-fv35-hr65-fh5c) (CVE-2026-161993) | MODERATE | node-tar: Archive paths of repeated \`c:\` roots cost quadratic CPU on extraction | introduced 5.0.10, fixed 8.0.0 | 8.0.0 | 2026-12-29 |
| [GHSA-fv35-hr65-fh5c](https://github.com/advisories/GHSA-fv35-hr65-fh5c) (CVE-2026-161993) | MODERATE | node-tar: Archive paths of repeated \`c:\` roots cost quadratic CPU on extraction | introduced 6.1.9, fixed 8.0.0 | 8.0.0 | 2026-12-29 |
| [GHSA-8282-h5g3-523j](https://github.com/advisories/GHSA-8282-h5g3-523j) (CVE-2026-162097) | MODERATE | node-tar ignores the ustar path prefix when the version field isn't '00', unlike GNU tar and Python | introduced 0, fixed 8.0.5 | 8.0.5 | 2026-12-29 |
| [GHSA-844h-fxvq-x544](https://github.com/advisories/GHSA-844h-fxvq-x544) (CVE-2026-162099) | MODERATE | node-tar prefers a PAX path over a preceding GNU long name, unlike Python tarfile | introduced 0, fixed 8.0.5 | 8.0.5 | 2026-12-29 |
| [GHSA-p4w4-63wp-74wq](https://github.com/advisories/GHSA-p4w4-63wp-74wq) (CVE-2026-162100) | MODERATE | node-tar: Trailing-slash regular-file header coerced to Directory discards native size, smuggling body bytes as extra entries past GNU tar | introduced 0, fixed 8.0.5 | 8.0.5 | 2026-12-29 |
| [GHSA-5mp5-f8vr-fwgg](https://github.com/advisories/GHSA-5mp5-f8vr-fwgg) (CVE-2026-162101) | MODERATE | node-tar: Oversized PAX header is silently ignored, causing a parser differential that hides archive entries from other tar implementations | introduced 0, fixed 8.0.4 | 8.0.4 | 2026-12-29 |
| [GHSA-qm2x-gh7j-rqqf](https://github.com/advisories/GHSA-qm2x-gh7j-rqqf) (CVE-2026-162102) | MODERATE | node-tar: After a header the parser refuses, its body is read as headers and its PAX fields go to the next entry | introduced 0, fixed 8.0.3 | 8.0.3 | 2026-12-29 |
| [GHSA-qxp6-2fh7-hvwj](../../2026/12/GHSA-qxp6-2fh7-hvwj.md) (CVE-2026-162048) | HIGH | node-tar: extract() from a gzip stream that fails partway throws from codecStream's 'data' handler and exits the process | introduced 8.0.0, fixed 8.1.5 | 8.1.5 | 2026-12-29 |
| [GHSA-2h56-6pjq-xv8m](https://github.com/advisories/GHSA-2h56-6pjq-xv8m) (CVE-2026-162021) | LOW | node-tar: A header with a checksum of 8 digits fails, so the parser reads the body of the entry as headers and shows entries that other tar programs do not show | introduced 0, fixed 8.1.6 | 8.1.6 | 2026-12-29 |
| [GHSA-5vw7-xqq4-x9hg](https://github.com/advisories/GHSA-5vw7-xqq4-x9hg) (CVE-2026-162093) | MODERATE | node-tar: Quadratic splitPrefix() on header re-encode (delete / create @archive) enables O(N^2) CPU-amplification DoS from untrusted archive bytes | introduced 7.0.0, fixed 8.1.4 | 8.1.4 | 2026-12-29 |
| [GHSA-q6pp-gp3x-fc7h](../../2026/12/GHSA-q6pp-gp3x-fc7h.md) (CVE-2026-162092) | HIGH | node-tar: ReadEntry.arrayBuffer() returns the whole zlib output buffer or shared Buffer pool behind a small entry, disclosing other process memory | introduced 8.0.0, fixed 8.1.4 | 8.1.4 | 2026-12-29 |
| [GHSA-hjrx-998g-jwmr](https://github.com/advisories/GHSA-hjrx-998g-jwmr) (CVE-2026-162095) | LOW | node-tar does not consume GNU oldgnu sparse (typeflag 'S') continuation blocks, causing an entry-framing differential | introduced 0, fixed 8.1.1 | 8.1.1 | 2026-12-29 |
| [GHSA-9pfw-68pj-348w](https://github.com/advisories/GHSA-9pfw-68pj-348w) (CVE-2026-162094) | LOW | node-tar: PAX record key with leading whitespace is honored by GNU tar but ignored by node-tar, causing an entry-name differential | introduced 0, fixed 8.1.3 | 8.1.3 | 2026-12-29 |
| [GHSA-5qxq-cgm8-6j7r](../../2026/12/GHSA-5qxq-cgm8-6j7r.md) (CVE-2026-140119) | HIGH | node-tar async extract: deep symlink linkpath reaches quadratic getDirs, causing uncatchable heap-exhaustion DoS | introduced 0, fixed 8.0.0 | 8.0.0 | 2026-12-07 |
| [GHSA-343g-5v7x-x325](../../2026/12/GHSA-343g-5v7x-x325.md) (CVE-2026-140118) | HIGH | node-tar: Uncapped linkpath drives quadratic getDirs in async path reservation causing uncatchable OOM DoS | introduced 0, fixed 8.0.0 | 8.0.0 | 2026-12-07 |
| [GHSA-9239-v992-p74f](../../2026/12/GHSA-9239-v992-p74f.md) (CVE-2026-140229) | HIGH | node-tar: Denial of service via unbounded memory allocation bypassing maxDecompressionRatio | introduced 0, fixed 8.0.0 | 8.0.0 | 2026-12-05 |
| [GHSA-xm6h-2993-3ch9](../../2026/12/GHSA-xm6h-2993-3ch9.md) (CVE-2026-140230) | HIGH | node-tar PathReservations.getDirs() quadratic memory amplification via unbounded symlink linkpath depth — uncatchable OOM process kill | introduced 0, fixed 8.0.0 | 8.0.0 | 2026-12-02 |
| [GHSA-9hmx-4f52-v64x](../../2026/12/GHSA-9hmx-4f52-v64x.md) (CVE-2026-140231) | HIGH | node-tar: Decompression within the ratio limit is buffered in memory without backpressure, and zero-size entries queue without bound | introduced 0, fixed 8.0.0 | 8.0.0 | 2026-12-02 |
| [GHSA-wpwg-r92p-fjjh](../../2026/12/GHSA-wpwg-r92p-fjjh.md) (CVE-2026-140234) | HIGH | node-tar: Incomplete NUL-byte truncation in ustar, GNU, and PAX names causes name differentials and async crashes | introduced 0, fixed 8.0.0 | 8.0.0 | 2026-12-02 |
| [GHSA-rgjp-p5j7-w36x](../../2026/12/GHSA-rgjp-p5j7-w36x.md) (CVE-2026-140235) | HIGH | node-tar parses PAX extended headers by newline-splitting instead of length-delimiting, causing record dropping and forged-field injection | introduced 7.5.0, fixed 8.0.0 | 8.0.0 | 2026-12-02 |
| [GHSA-qv2w-fc3h-pm27](../../2026/12/GHSA-qv2w-fc3h-pm27.md) (CVE-2026-140236) | HIGH | node-tar: Archive framing differential from PAX size still being applied to GNU/PAX meta entries via ReadEntry and related size/precedence inconsistencies | introduced 0, fixed 8.0.0 | 8.0.0 | 2026-12-02 |
| [GHSA-p96f-8xj2-g85p](https://github.com/advisories/GHSA-p96f-8xj2-g85p) (CVE-2026-140237) | MODERATE | node-tar: ReadEntry pending PAX size reapplication permits metadata-body file smuggling | introduced 7.0.0, fixed 8.0.0 | 8.0.0 | 2026-12-02 |
| [GHSA-mpg7-vg3p-wc3m](../../2026/12/GHSA-mpg7-vg3p-wc3m.md) (CVE-2026-140238) | HIGH | node-tar: Newline injection in PAX extended-header records enables entry-attribute forgery (path overwrite → npm postinstall RCE on Windows) | introduced 0, fixed 8.0.0 | 8.0.0 | 2026-12-02 |
| [GHSA-ffhw-4r4q-5cwv](../../2026/12/GHSA-ffhw-4r4q-5cwv.md) (CVE-2026-140239) | HIGH | node-tar: Global PAX extended header injects attacker-controlled linkpath into tar.Parser entries, bypassing strict-mode validation | introduced 0, fixed 8.0.0 | 8.0.0 | 2026-12-02 |
| [GHSA-7c32-79xj-j3jp](../../2026/12/GHSA-7c32-79xj-j3jp.md) (CVE-2026-140240) | HIGH | node-tar: A small archive exhausts memory or CPU through path-reservation bookkeeping | introduced 0, fixed 8.0.2 | 8.0.2 | 2026-12-02 |
| [GHSA-72fp-85cc-g945](../../2026/12/GHSA-72fp-85cc-g945.md) (CVE-2026-140241) | HIGH | node-tar crashes the process with an uncaught exception on a 4-byte zstd magic header when the Node runtime lacks native zstd | introduced 7.5.22, fixed 8.0.0 | 8.0.0 | 2026-12-02 |
| [GHSA-ph3c-p786-j4rp](../../2026/12/GHSA-ph3c-p786-j4rp.md) (CVE-2026-140242) | HIGH | node-tar: Non-finite PAX size (Infinity) bypasses validation, causing extraction entry loss and an uncaught exception when re-packing | introduced 7.0.0, fixed 7.5.24 | 7.5.24 | 2026-12-02 |
| [GHSA-mhqm-9wj8-w7r4](../../2026/12/GHSA-mhqm-9wj8-w7r4.md) (CVE-2026-140244) | HIGH | node-tar: Symlink containment bypass via nested symlink + '..' (lexical linkpath check) | introduced 0, fixed 8.0.0 | 8.0.0 | 2026-12-02 |
| [GHSA-jmj2-9c5q-vw73](../../2026/12/GHSA-jmj2-9c5q-vw73.md) (CVE-2026-140245) | HIGH | node-tar: Symlink linkpath containment bypass via entry paths ending in '/.' | introduced 7.5.5, fixed 8.0.0 | 8.0.0 | 2026-12-02 |
| [GHSA-hqgx-p3r3-2cfg](../../2026/12/GHSA-hqgx-p3r3-2cfg.md) (CVE-2026-140246) | HIGH | node-tar: SymbolicLink extraction escapes the extraction directory on non-Windows hosts via a backslash separator differential | introduced 0, fixed 8.0.0 | 8.0.0 | 2026-12-02 |
| [GHSA-gvrf-jx37-rjv5](../../2026/12/GHSA-gvrf-jx37-rjv5.md) (CVE-2026-140247) | HIGH | node-tar: Symlink linkpath escape check is lexical: '..' after an in-archive symlink creates symlinks outside the extraction directory | introduced 0, fixed 8.0.0 | 8.0.0 | 2026-12-02 |
| [GHSA-6wwr-g865-f46r](../../2026/12/GHSA-6wwr-g865-f46r.md) (CVE-2026-140248) | HIGH | node-tar: Nested symlink target can escape node-tar extraction root | introduced 7.5.22, fixed 8.0.0 | 8.0.0 | 2026-12-02 |
| [GHSA-4pf9-5fpx-xmr6](../../2026/12/GHSA-4pf9-5fpx-xmr6.md) (CVE-2026-140249) | HIGH | node-tar: Symlink target escapes the extraction directory through an in-archive symlink chain | introduced 7.5.5, fixed 8.0.0 | 8.0.0 | 2026-12-02 |
| [GHSA-3wwj-8j6r-q339](../../2026/12/GHSA-3wwj-8j6r-q339.md) (CVE-2026-140250) | HIGH | node-tar: Symlink containment bypass via chained symlinks lets tar.x() create links that resolve outside the extraction directory (regression since 7.5.5) | introduced 7.5.5, fixed 8.0.0 | 8.0.0 | 2026-12-02 |
| [GHSA-98v3-7xjr-fg83](../../2026/12/GHSA-98v3-7xjr-fg83.md) (CVE-2026-140251) | HIGH | node-tar async extraction deadlocks permanently when an entry's linkpath is a hierarchical relative of its own path | introduced 7.5.22, fixed 8.0.0 | 8.0.0 | 2026-12-02 |
| [GHSA-25mm-r35j-6hgm](../../2026/12/GHSA-25mm-r35j-6hgm.md) (CVE-2026-140252) | HIGH | node-tar UnpackSync never completes sync-stream extraction after any failing entry (PEND/UNPEND imbalance) | introduced 7.5.22, fixed 8.0.0 | 8.0.0 | 2026-12-01 |
| [GHSA-r292-9mhp-454m](https://github.com/advisories/GHSA-r292-9mhp-454m) (CVE-2026-73566) | HIGH | node-tar: Uncontrolled recursion in mapHas/filesFilter allows uncatchable stack-overflow DoS via crafted long-path tar with member selection | introduced 0, fixed 7.5.21 | 7.5.21 | 2026-07-24 |
| [GHSA-w8wr-v893-vjvp](https://github.com/advisories/GHSA-w8wr-v893-vjvp) (CVE-2026-59871) | MODERATE | node-tar: Process crash via PAX numeric path type confusion | introduced 0, fixed 7.5.18 | 7.5.18 | 2026-07-20 |
| [GHSA-23hp-3jrh-7fpw](https://github.com/advisories/GHSA-23hp-3jrh-7fpw) (CVE-2026-59873) | CRITICAL | node-tar: Decompression/parse DoS via unlimited input | introduced 0, fixed 7.5.19 | 7.5.19 | 2026-07-20 |
| [GHSA-8x88-c5mf-7j5w](https://github.com/advisories/GHSA-8x88-c5mf-7j5w) (CVE-2026-59874) | HIGH | node-tar: Negative tar entry size causes infinite loop in archive replace | introduced 0, fixed 7.5.18 | 7.5.18 | 2026-07-20 |
| [GHSA-gvwx-54wh-qm9j](https://github.com/advisories/GHSA-gvwx-54wh-qm9j) (CVE-2026-59875) | MODERATE | node-tar: Uncaught Exception DoS via NUL byte in PAX path/linkpath records | introduced 0, fixed 7.5.17 | 7.5.17 | 2026-07-20 |
| [GHSA-vmf3-w455-68vh](https://github.com/advisories/GHSA-vmf3-w455-68vh) (CVE-2026-53655) | MODERATE | node-tar applies PAX size override to intermediary GNU long-name/long-link headers, causing tar parser interpretation differential (file smuggling) | introduced 0, fixed 7.5.16 | 7.5.16 | 2026-06-15 |
| [GHSA-9ppj-qmqm-q256](https://github.com/advisories/GHSA-9ppj-qmqm-q256) (CVE-2026-31802) | HIGH | node-tar Symlink Path Traversal via Drive-Relative Linkpath | introduced 0, fixed 7.5.11 | 7.5.11 | 2026-03-10 |
| [GHSA-qffp-2rhf-9h96](https://github.com/advisories/GHSA-qffp-2rhf-9h96) (CVE-2026-29786) | HIGH | tar has Hardlink Path Traversal via Drive-Relative Linkpath | introduced 0, fixed 7.5.10 | 7.5.10 | 2026-03-05 |
| [GHSA-83g3-92jg-28cx](https://github.com/advisories/GHSA-83g3-92jg-28cx) (CVE-2026-26960) | HIGH | Arbitrary File Read/Write via Hardlink Target Escape Through Symlink Chain in node-tar Extraction | introduced 0, fixed 7.5.8 | 7.5.8 | 2026-02-18 |
| [GHSA-34x7-hfp2-rc4v](https://github.com/advisories/GHSA-34x7-hfp2-rc4v) (CVE-2026-24842) | HIGH | node-tar Vulnerable to Arbitrary File Creation/Overwrite via Hardlink Path Traversal | introduced 0, fixed 7.5.7 | 7.5.7 | 2026-01-28 |
| [GHSA-r6q2-hw4h-h46w](https://github.com/advisories/GHSA-r6q2-hw4h-h46w) (CVE-2026-23950) | HIGH | Race Condition in node-tar Path Reservations via Unicode Ligature Collisions on macOS APFS | introduced 0, fixed 7.5.4 | 7.5.4 | 2026-01-21 |
| [GHSA-8qq5-rm4j-mr97](https://github.com/advisories/GHSA-8qq5-rm4j-mr97) (CVE-2026-23745) | HIGH | node-tar is Vulnerable to Arbitrary File Overwrite and Symlink Poisoning via Insufficient Path Sanitization | introduced 0, fixed 7.5.3 | 7.5.3 | 2026-01-16 |
| [GHSA-29xp-372q-xqph](https://github.com/advisories/GHSA-29xp-372q-xqph) (CVE-2025-64118) | MODERATE | node-tar has a race condition leading to uninitialized memory exposure | introduced 7.5.1, fixed 7.5.2; versions 7.5.1 | 7.5.2 | 2025-10-30 |
| [GHSA-f5x3-32g6-xq36](https://github.com/advisories/GHSA-f5x3-32g6-xq36) (CVE-2024-28863) | MODERATE | Denial of service while parsing a tar file due to lack of folders count validation | introduced 0, fixed 6.2.1 | 6.2.1 | 2024-03-22 |
| [GHSA-9r2w-394v-53qc](https://github.com/advisories/GHSA-9r2w-394v-53qc) (CVE-2021-37701) | HIGH | Arbitrary File Creation/Overwrite via insufficient symlink protection due to directory cache poisoning using symbolic links | introduced 3.0.0, fixed 4.4.16 | 4.4.16 | 2021-08-31 |
| [GHSA-9r2w-394v-53qc](https://github.com/advisories/GHSA-9r2w-394v-53qc) (CVE-2021-37701) | HIGH | Arbitrary File Creation/Overwrite via insufficient symlink protection due to directory cache poisoning using symbolic links | introduced 5.0.0, fixed 5.0.8 | 5.0.8 | 2021-08-31 |
| [GHSA-9r2w-394v-53qc](https://github.com/advisories/GHSA-9r2w-394v-53qc) (CVE-2021-37701) | HIGH | Arbitrary File Creation/Overwrite via insufficient symlink protection due to directory cache poisoning using symbolic links | introduced 6.0.0, fixed 6.1.7 | 6.1.7 | 2021-08-31 |
| [GHSA-qq89-hq3f-393p](https://github.com/advisories/GHSA-qq89-hq3f-393p) (CVE-2021-37712) | HIGH | Arbitrary File Creation/Overwrite via insufficient symlink protection due to directory cache poisoning using symbolic links | introduced 3.0.0, fixed 4.4.18 | 4.4.18 | 2021-08-31 |
| [GHSA-qq89-hq3f-393p](https://github.com/advisories/GHSA-qq89-hq3f-393p) (CVE-2021-37712) | HIGH | Arbitrary File Creation/Overwrite via insufficient symlink protection due to directory cache poisoning using symbolic links | introduced 5.0.0, fixed 5.0.10 | 5.0.10 | 2021-08-31 |
| [GHSA-qq89-hq3f-393p](https://github.com/advisories/GHSA-qq89-hq3f-393p) (CVE-2021-37712) | HIGH | Arbitrary File Creation/Overwrite via insufficient symlink protection due to directory cache poisoning using symbolic links | introduced 6.0.0, fixed 6.1.9 | 6.1.9 | 2021-08-31 |
| [GHSA-5955-9wpr-37jh](https://github.com/advisories/GHSA-5955-9wpr-37jh) (CVE-2021-37713) | HIGH | Arbitrary File Creation/Overwrite on Windows via insufficient relative path sanitization | introduced 0, fixed 4.4.18 | 4.4.18 | 2021-08-31 |
| [GHSA-5955-9wpr-37jh](https://github.com/advisories/GHSA-5955-9wpr-37jh) (CVE-2021-37713) | HIGH | Arbitrary File Creation/Overwrite on Windows via insufficient relative path sanitization | introduced 5.0.0, fixed 5.0.10 | 5.0.10 | 2021-08-31 |
| [GHSA-5955-9wpr-37jh](https://github.com/advisories/GHSA-5955-9wpr-37jh) (CVE-2021-37713) | HIGH | Arbitrary File Creation/Overwrite on Windows via insufficient relative path sanitization | introduced 6.0.0, fixed 6.1.9 | 6.1.9 | 2021-08-31 |
| [GHSA-3jfq-g458-7qm9](https://github.com/advisories/GHSA-3jfq-g458-7qm9) (CVE-2021-32804) | HIGH | Arbitrary File Creation/Overwrite due to insufficient absolute path sanitization | introduced 0, fixed 3.2.2 | 3.2.2 | 2021-08-03 |
| [GHSA-3jfq-g458-7qm9](https://github.com/advisories/GHSA-3jfq-g458-7qm9) (CVE-2021-32804) | HIGH | Arbitrary File Creation/Overwrite due to insufficient absolute path sanitization | introduced 4.0.0, fixed 4.4.14 | 4.4.14 | 2021-08-03 |
| [GHSA-3jfq-g458-7qm9](https://github.com/advisories/GHSA-3jfq-g458-7qm9) (CVE-2021-32804) | HIGH | Arbitrary File Creation/Overwrite due to insufficient absolute path sanitization | introduced 5.0.0, fixed 5.0.6 | 5.0.6 | 2021-08-03 |
| [GHSA-3jfq-g458-7qm9](https://github.com/advisories/GHSA-3jfq-g458-7qm9) (CVE-2021-32804) | HIGH | Arbitrary File Creation/Overwrite due to insufficient absolute path sanitization | introduced 6.0.0, fixed 6.1.1 | 6.1.1 | 2021-08-03 |
| [GHSA-r628-mhmh-qjhw](https://github.com/advisories/GHSA-r628-mhmh-qjhw) (CVE-2021-32803) | HIGH | Arbitrary File Creation/Overwrite via insufficient symlink protection due to directory cache poisoning | introduced 3.0.0, fixed 3.2.3 | 3.2.3 | 2021-08-03 |
| [GHSA-r628-mhmh-qjhw](https://github.com/advisories/GHSA-r628-mhmh-qjhw) (CVE-2021-32803) | HIGH | Arbitrary File Creation/Overwrite via insufficient symlink protection due to directory cache poisoning | introduced 4.0.0, fixed 4.4.15 | 4.4.15 | 2021-08-03 |
| [GHSA-r628-mhmh-qjhw](https://github.com/advisories/GHSA-r628-mhmh-qjhw) (CVE-2021-32803) | HIGH | Arbitrary File Creation/Overwrite via insufficient symlink protection due to directory cache poisoning | introduced 5.0.0, fixed 5.0.7 | 5.0.7 | 2021-08-03 |
| [GHSA-r628-mhmh-qjhw](https://github.com/advisories/GHSA-r628-mhmh-qjhw) (CVE-2021-32803) | HIGH | Arbitrary File Creation/Overwrite via insufficient symlink protection due to directory cache poisoning | introduced 6.0.0, fixed 6.1.2 | 6.1.2 | 2021-08-03 |
| [GHSA-j44m-qm6p-hp7m](https://github.com/advisories/GHSA-j44m-qm6p-hp7m) (CVE-2018-20834) | HIGH | Arbitrary File Overwrite in tar | introduced 3.0.0, fixed 4.4.2 | 4.4.2 | 2019-05-01 |
| [GHSA-j44m-qm6p-hp7m](https://github.com/advisories/GHSA-j44m-qm6p-hp7m) (CVE-2018-20834) | HIGH | Arbitrary File Overwrite in tar | introduced 0, fixed 2.2.2 | 2.2.2 | 2019-05-01 |
| [GHSA-gfjr-3jmm-4g9v](https://github.com/advisories/GHSA-gfjr-3jmm-4g9v) (CVE-2015-8860) | HIGH | Symlink Arbitrary File Overwrite in tar | introduced 0, fixed 2.0.0 | 2.0.0 | 2017-10-24 |
