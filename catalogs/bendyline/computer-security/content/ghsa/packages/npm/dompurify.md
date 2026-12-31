---
id: "ghsa-package-npm-dompurify"
title: "dompurify"
aliases:
  - "npm/dompurify"
  - "dompurify (npm)"
  - "pkg:npm/dompurify"
ghsaPackage:
  ecosystem: "npm"
  name: "dompurify"
  advisories: 42
  high: 6
  moderate: 25
  low: 9
  critical: 2
  latest: "2026-12-03"
---

# dompurify

Security advisories reviewed by GitHub for the npm package dompurify: 42 advisories (2 critical, 6 high, 25 moderate, 9 low), most recently published 2026-12-03. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=dompurify>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-hrxw-jjj6-2g2j](../../2026/12/GHSA-hrxw-jjj6-2g2j.md) (CVE-2026-144292) | HIGH | DOMPurify SAFE_FOR_TEMPLATES bypass: nested \<form\> makes a template expression reassemble when sanitized output is reparsed | introduced 0, fixed 3.5.0 | 3.5.0 | 2026-12-03 |
| [GHSA-qm7q-q8h9-jg8q](https://github.com/advisories/GHSA-qm7q-q8h9-jg8q) (CVE-2026-140391) | MODERATE | DOMPurify: SAFE_FOR_TEMPLATES bypass: template expressions reassemble when sanitized output is reparsed (nested \<form\> and orphaned end tags) | introduced 0, fixed 3.4.18 | 3.4.18 | 2026-12-03 |
| [GHSA-94h2-9755-qfgp](https://github.com/advisories/GHSA-94h2-9755-qfgp) (withdrawn) | MODERATE | Duplicate Advisory: SAFE_FOR_TEMPLATES bypass: template expressions reassemble when sanitized output is reparsed (nested \<form\> and orphaned end tags) | introduced 0 |  | 2026-12-01 |
| [GHSA-77h4-4vqj-j7vc](https://github.com/advisories/GHSA-77h4-4vqj-j7vc) (withdrawn) | MODERATE | Duplicate Advisory: DOMPurify IN_PLACE: hook that removes a parent or sibling leaves the detached subtree's event handlers armed | introduced 0, fixed 3.4.17 | 3.4.17 | 2026-10-27 |
| [GHSA-cg2g-xh64-v4q7](https://github.com/advisories/GHSA-cg2g-xh64-v4q7) | LOW | DOMPurify SAFE_FOR_TEMPLATES bypass: split template expressions survive in attached shadow root content on DOM output modes | introduced 3.4.4, fixed 3.4.17 | 3.4.17 | 2026-10-22 |
| [GHSA-mrv2-3pqr-j5jr](https://github.com/advisories/GHSA-mrv2-3pqr-j5jr) (CVE-2026-116803) | LOW | DOMPurify IN_PLACE: hook that removes a parent or sibling leaves the detached subtree's event handlers armed (incomplete fix for GHSA-p98j-92pf-mc4p) | introduced 0, fixed 3.4.17 | 3.4.17 | 2026-10-22 |
| [GHSA-c6gr-qvv4-5v3f](https://github.com/advisories/GHSA-c6gr-qvv4-5v3f) | LOW | DOMPurify: SMIL attributeName=href guard is skipped when PARSER_MEDIA_TYPE is application/xhtml+xml | introduced 0, fixed 3.4.17 | 3.4.17 | 2026-10-22 |
| [GHSA-6688-9rhm-gjv2](https://github.com/advisories/GHSA-6688-9rhm-gjv2) | LOW | DOMPurify: IN_PLACE returns a force-removed rawtext root whose text carries attacker markup — pure HTML reparse executes | introduced 0, fixed 3.4.16 | 3.4.16 | 2026-10-05 |
| [GHSA-p98j-92pf-mc4p](https://github.com/advisories/GHSA-p98j-92pf-mc4p) | LOW | DOMPurify: IN_PLACE: node-removing afterSanitize hook leaves detached subtree event handlers armed, causing DOM XSS | introduced 3.4.13, fixed 3.4.16 | 3.4.16 | 2026-09-30 |
| [GHSA-55q2-fjhq-7xh7](https://github.com/advisories/GHSA-55q2-fjhq-7xh7) | MODERATE | DOMPurify: IN_PLACE hook removal leaves a detached subtree executable, causing XSS | introduced 0, fixed 3.4.13 | 3.4.13 | 2026-08-07 |
| [GHSA-jxrp-r7gx-q4j8](https://github.com/advisories/GHSA-jxrp-r7gx-q4j8) (withdrawn) | MODERATE | Duplicate Advisory: DOMPurify: \`CUSTOM_ELEMENT_HANDLING\` bypasses \`afterSanitizeElements\` for allowed custom elements. | introduced 0, last_affected 3.4.11 |  | 2026-07-24 |
| [GHSA-c2j3-45gr-mqc4](https://github.com/advisories/GHSA-c2j3-45gr-mqc4) (CVE-2026-66010) | LOW | DOMPurify: \`CUSTOM_ELEMENT_HANDLING\` bypasses \`afterSanitizeElements\` for allowed custom elements. | introduced 0, fixed 3.4.12 | 3.4.12 | 2026-07-21 |
| [GHSA-cmwh-pvxp-8882](https://github.com/advisories/GHSA-cmwh-pvxp-8882) (CVE-2026-65898) | MODERATE | DOMPurify: Permanent \`ALLOWED_ATTR\` pollution via \`setConfig()\` bypassing the hook clone-guard (incomplete fix of the 3.4.7 hook-pollution patch) | introduced 0, fixed 3.4.11 | 3.4.11 | 2026-06-18 |
| [GHSA-vxr8-fq34-vvx9](https://github.com/advisories/GHSA-vxr8-fq34-vvx9) (CVE-2026-65899) | LOW | DOMPurify: Trusted Types policy survives \`clearConfig()\` and can poison later \`RETURN_TRUSTED_TYPE\` output | introduced 0, fixed 3.4.9 | 3.4.9 | 2026-06-15 |
| [GHSA-gvmj-g25r-r7wr](https://github.com/advisories/GHSA-gvmj-g25r-r7wr) (CVE-2026-65900) | LOW | DOMPurify: SAFE_FOR_TEMPLATES bypass - template expressions survive sanitization inside \<template\> content when using DOM output modes | introduced 3.0.0, fixed 3.4.8 | 3.4.8 | 2026-06-15 |
| [GHSA-rp9w-3fw7-7cwq](https://github.com/advisories/GHSA-rp9w-3fw7-7cwq) (CVE-2026-49978) | MODERATE | DOMPurify IN_PLACE Sanitization Bypass via Attached Shadow Root Inside \<template\>.content | introduced 0, fixed 3.4.7 | 3.4.7 | 2026-06-15 |
| [GHSA-x4vx-rjvf-j5p4](https://github.com/advisories/GHSA-x4vx-rjvf-j5p4) (CVE-2026-65901) | LOW | DOMPurify: \`IN_PLACE\` mode trusts attacker-controlled \`nodeName\` on live non-form nodes, allowing script retention and XSS via attacker-supplied DOM objects | introduced 0, last_affected 3.4.6 |  | 2026-06-15 |
| [GHSA-76mc-f452-cxcm](https://github.com/advisories/GHSA-76mc-f452-cxcm) (CVE-2026-65902) | MODERATE | DOMPurify: Hook mutation of \`data.allowedTags\` / \`data.allowedAttributes\` permanently pollutes \`DEFAULT_ALLOWED_TAGS\` / \`DEFAULT_ALLOWED_ATTR\` | introduced 0, fixed 3.4.7 | 3.4.7 | 2026-06-15 |
| [GHSA-hpcv-96wg-7vj8](https://github.com/advisories/GHSA-hpcv-96wg-7vj8) (CVE-2026-49458) | MODERATE | DOMPurify: Cross-realm IN_PLACE sanitization leaves executable markup intact via realm-bound \`instanceof\` checks | introduced 0, fixed 3.4.6 | 3.4.6 | 2026-06-15 |
| [GHSA-r47g-fvhr-h676](https://github.com/advisories/GHSA-r47g-fvhr-h676) (CVE-2026-49459) | MODERATE | DOMPurify: IN_PLACE mode preserves attributes of a clobbered root element, allowing XSS via attacker-controlled root DOM | introduced 0, fixed 3.4.6 | 3.4.6 | 2026-06-15 |
| [GHSA-87xg-pxx2-7hvx](https://github.com/advisories/GHSA-87xg-pxx2-7hvx) (CVE-2026-47423) | HIGH | DOMPurify XSS via selectedcontent re-clone | introduced 3.4.4, fixed 3.4.5; versions 3.4.4 | 3.4.5 | 2026-06-01 |
| [GHSA-h7mw-gpvr-xq4m](https://github.com/advisories/GHSA-h7mw-gpvr-xq4m) (CVE-2026-41240) | MODERATE | DOMPurify: FORBID_TAGS bypassed by function-based ADD_TAGS predicate (asymmetry with FORBID_ATTR fix) | introduced 0, fixed 3.4.0 | 3.4.0 | 2026-04-22 |
| [GHSA-crv5-9vww-q3g8](https://github.com/advisories/GHSA-crv5-9vww-q3g8) (CVE-2026-41239) | MODERATE | DOMPurify has a SAFE_FOR_TEMPLATES bypass in RETURN_DOM mode | introduced 1.0.10, fixed 3.4.0 | 3.4.0 | 2026-04-22 |
| [GHSA-v9jr-rg53-9pgp](https://github.com/advisories/GHSA-v9jr-rg53-9pgp) (CVE-2026-41238) | MODERATE | DOMPurify: Prototype Pollution to XSS Bypass via CUSTOM_ELEMENT_HANDLING Fallback | introduced 3.0.1, fixed 3.4.0 | 3.4.0 | 2026-04-22 |
| [GHSA-39q2-94rc-95cp](https://github.com/advisories/GHSA-39q2-94rc-95cp) (CVE-2026-65903) | MODERATE | DOMPurify's ADD_TAGS function form bypasses FORBID_TAGS due to short-circuit evaluation | introduced 0, fixed 3.4.0 | 3.4.0 | 2026-04-16 |
| [GHSA-cjmm-f4jc-qw8r](https://github.com/advisories/GHSA-cjmm-f4jc-qw8r) (CVE-2026-65912) | MODERATE | DOMPurify ADD_ATTR predicate skips URI validation | introduced 0, fixed 3.3.2 | 3.3.2 | 2026-04-03 |
| [GHSA-cj63-jhhr-wcxv](https://github.com/advisories/GHSA-cj63-jhhr-wcxv) (CVE-2026-65913) | MODERATE | DOMPurify USE_PROFILES prototype pollution allows event handlers | introduced 0, fixed 3.3.2 | 3.3.2 | 2026-04-03 |
| [GHSA-h8r8-wccr-v5f2](https://github.com/advisories/GHSA-h8r8-wccr-v5f2) (CVE-2026-65914) | MODERATE | DOMPurify is vulnerable to mutation-XSS via Re-Contextualization | introduced 0, fixed 3.3.2 | 3.3.2 | 2026-03-27 |
| [GHSA-v2wj-7wpq-c8vv](https://github.com/advisories/GHSA-v2wj-7wpq-c8vv) (CVE-2026-0540) | MODERATE | DOMPurify contains a Cross-site Scripting vulnerability | introduced 3.1.3, fixed 3.3.2 | 3.3.2 | 2026-03-03 |
| [GHSA-v2wj-7wpq-c8vv](https://github.com/advisories/GHSA-v2wj-7wpq-c8vv) (CVE-2026-0540) | MODERATE | DOMPurify contains a Cross-site Scripting vulnerability | introduced 2.5.3, fixed 2.5.9 | 2.5.9 | 2026-03-03 |
| [GHSA-v8jm-5vwx-cfxm](https://github.com/advisories/GHSA-v8jm-5vwx-cfxm) (CVE-2025-15599) | MODERATE | DOMPurify contains a Cross-site Scripting vulnerability | introduced 3.1.3, fixed 3.2.7 | 3.2.7 | 2026-03-03 |
| [GHSA-v8jm-5vwx-cfxm](https://github.com/advisories/GHSA-v8jm-5vwx-cfxm) (CVE-2025-15599) | MODERATE | DOMPurify contains a Cross-site Scripting vulnerability | introduced 2.5.3, last_affected 2.5.8 |  | 2026-03-03 |
| [GHSA-vhxf-7vqr-mrjg](https://github.com/advisories/GHSA-vhxf-7vqr-mrjg) (CVE-2025-26791) | MODERATE | DOMPurify allows Cross-site Scripting (XSS) | introduced 0, fixed 3.2.4 | 3.2.4 | 2025-02-14 |
| [GHSA-p3vf-v8qc-cwcr](https://github.com/advisories/GHSA-p3vf-v8qc-cwcr) (CVE-2024-48910) | CRITICAL | DOMPurify vulnerable to tampering by prototype polution | introduced 0, fixed 2.4.2 | 2.4.2 | 2024-10-31 |
| [GHSA-gx9m-whjm-85jf](https://github.com/advisories/GHSA-gx9m-whjm-85jf) (CVE-2024-47875) | HIGH | DOMpurify has a nesting-based mXSS | introduced 0, fixed 2.5.0 | 2.5.0 | 2024-10-11 |
| [GHSA-gx9m-whjm-85jf](https://github.com/advisories/GHSA-gx9m-whjm-85jf) (CVE-2024-47875) | HIGH | DOMpurify has a nesting-based mXSS | introduced 3.0.0, fixed 3.1.3 | 3.1.3 | 2024-10-11 |
| [GHSA-mmhx-hmjr-r674](https://github.com/advisories/GHSA-mmhx-hmjr-r674) (CVE-2024-45801) | HIGH | DOMPurify allows tampering by prototype pollution | introduced 0, fixed 2.5.4 | 2.5.4 | 2024-09-16 |
| [GHSA-mmhx-hmjr-r674](https://github.com/advisories/GHSA-mmhx-hmjr-r674) (CVE-2024-45801) | HIGH | DOMPurify allows tampering by prototype pollution | introduced 3.0.0, fixed 3.1.3 | 3.1.3 | 2024-09-16 |
| [GHSA-8hgg-xxm5-3873](https://github.com/advisories/GHSA-8hgg-xxm5-3873) (CVE-2019-25155) | MODERATE | DOMPurify Open Redirect vulnerability | introduced 0, fixed 1.0.11 | 1.0.11 | 2023-11-14 |
| [GHSA-63q7-h895-m982](https://github.com/advisories/GHSA-63q7-h895-m982) (CVE-2020-26870) | MODERATE | Cross-site Scripting in dompurify | introduced 0, fixed 2.0.17 | 2.0.17 | 2020-12-18 |
| [GHSA-mjjq-c88q-qhr6](https://github.com/advisories/GHSA-mjjq-c88q-qhr6) | CRITICAL | Cross-Site Scripting in dompurify | introduced 0, fixed 2.0.7 | 2.0.7 | 2020-09-03 |
| [GHSA-chqj-j4fh-rw7m](https://github.com/advisories/GHSA-chqj-j4fh-rw7m) (CVE-2019-16728) | MODERATE | Cross-Site Scripting in dompurify | introduced 0, fixed 2.0.3 | 2.0.3 | 2020-08-28 |
