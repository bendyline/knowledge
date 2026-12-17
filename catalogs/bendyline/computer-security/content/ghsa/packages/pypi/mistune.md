---
id: "ghsa-package-pypi-mistune"
title: "mistune"
aliases:
  - "PyPI/mistune"
  - "mistune (PyPI)"
  - "pkg:pypi/mistune"
ghsaPackage:
  ecosystem: "PyPI"
  name: "mistune"
  advisories: 25
  high: 12
  moderate: 13
  latest: "2026-11-19"
---

# mistune

Security advisories reviewed by GitHub for the PyPI package mistune: 25 advisories (12 high, 13 moderate), most recently published 2026-11-19. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=mistune>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-phmp-hrw4-r36r](../../2026/11/GHSA-phmp-hrw4-r36r.md) (CVE-2026-97698) | HIGH | Mistune: Quadratic-time DoS in parse_link_href via unbounded parenthesis scan on empty-label links | introduced 0, fixed 3.3.4 | 3.3.4 | 2026-11-19 |
| [GHSA-ww7q-mxrj-5ffg](../../2026/11/GHSA-ww7q-mxrj-5ffg.md) (CVE-2026-97699) | HIGH | Mistune: Quadratic-time DoS in inline image parsing (precedence_scan) bypasses not-is-image guards | introduced 0, fixed 3.3.4 | 3.3.4 | 2026-11-19 |
| [GHSA-h7ww-273w-6cm8](../../2026/10/GHSA-h7ww-273w-6cm8.md) (CVE-2026-115355) | HIGH | Mistune: Path Traversal and XSS in Include directive | introduced 0, fixed 3.3.0 | 3.3.0 | 2026-10-23 |
| [GHSA-8cqv-vvq2-6p8c](../../2026/10/GHSA-8cqv-vvq2-6p8c.md) (withdrawn) | HIGH | Duplicate Advisory: Mistune: Path Traversal and XSS in Include directive | introduced 0 |  | 2026-10-22 |
| [GHSA-6m44-fpc8-c3rq](https://github.com/advisories/GHSA-6m44-fpc8-c3rq) (CVE-2026-76098) | HIGH | Mistune: Denial of Service — RecursionError via Excessive Emphasis Markers in Markdown | introduced 3.3.0, fixed 3.3.3 | 3.3.3 | 2026-09-02 |
| [GHSA-qfrw-5rxm-mhh2](https://github.com/advisories/GHSA-qfrw-5rxm-mhh2) (CVE-2026-59929) | MODERATE | Mistune renderers/html.safe_url: HARMFUL_PROTOCOLS list misses legacy and chained schemes that historically chain to \`javascript:\` execution | introduced 0, fixed 3.3.0 | 3.3.0 | 2026-07-20 |
| [GHSA-2hm2-hc3v-44h9](https://github.com/advisories/GHSA-2hm2-hc3v-44h9) (CVE-2026-59930) | MODERATE | Mistune toc / TableOfContents directive: heading IDs use predictable \`toc_N\` numbering with no slugification, allowing collision with attacker-controlled \`id="toc_N"\` content | introduced 0, fixed 3.3.0 | 3.3.0 | 2026-07-20 |
| [GHSA-r4rv-85jg-w4mf](https://github.com/advisories/GHSA-r4rv-85jg-w4mf) (CVE-2026-59924) | MODERATE | Mistune: Arbitrary File Read via Include directive path traversal | introduced 0, fixed 3.3.0 | 3.3.0 | 2026-07-20 |
| [GHSA-c8j7-8cv4-2xmq](https://github.com/advisories/GHSA-c8j7-8cv4-2xmq) (CVE-2026-59922) | HIGH | Mistune plugins/formatting: quadratic-time parsing on long runs of \`\~\~x\~\~\`, \`==x==\`, and \`^^x^^\` markers (strikethrough / mark / insert) | introduced 0, fixed 3.3.0 | 3.3.0 | 2026-07-20 |
| [GHSA-g97x-gvcm-x72h](https://github.com/advisories/GHSA-g97x-gvcm-x72h) (CVE-2026-59926) | MODERATE | Mistune: XSS via unescaped class option in Admonition directive | introduced 0, fixed 3.3.0 | 3.3.0 | 2026-07-20 |
| [GHSA-8c25-4j27-2rv3](https://github.com/advisories/GHSA-8c25-4j27-2rv3) (CVE-2026-59923) | MODERATE | Mistune: XSS via percent-encoded javascript URI bypass in safe_url() | introduced 0, fixed 3.3.0 | 3.3.0 | 2026-07-20 |
| [GHSA-4j32-57v6-6g45](https://github.com/advisories/GHSA-4j32-57v6-6g45) (CVE-2026-59925) | HIGH | Mistune inline_parser: quadratic-time parsing on long runs of \`\*\*x\*\*\` and \`\*\*\*x\*\*\*\` emphasis pairs | introduced 0, fixed 3.3.0 | 3.3.0 | 2026-07-20 |
| [GHSA-8mpj-m6qm-5qr8](https://github.com/advisories/GHSA-8mpj-m6qm-5qr8) (CVE-2026-59927) | MODERATE | Mistune directives/include: mutual \`.. include::\` recursion crashes the renderer with \`RecursionError\`, denial of service via two attacker-controlled markdown files | introduced 0, fixed 3.3.0 | 3.3.0 | 2026-07-20 |
| [GHSA-ffq3-xpv3-j92q](https://github.com/advisories/GHSA-ffq3-xpv3-j92q) (CVE-2026-59928) | HIGH | Mistune block_parser: quadratic-time parsing on long lists of repeated reference-link definitions | introduced 0, fixed 3.3.0 | 3.3.0 | 2026-07-20 |
| [GHSA-qcq2-496w-v96p](https://github.com/advisories/GHSA-qcq2-496w-v96p) (CVE-2026-49851) | HIGH | Mistune: Potential DoS via quadratic-time parsing in parse_link_text | introduced 0, fixed 3.3.0 | 3.3.0 | 2026-07-09 |
| [GHSA-ccfx-mfmx-2fx9](https://github.com/advisories/GHSA-ccfx-mfmx-2fx9) (CVE-2026-44899) | MODERATE | Mistune Image Directive CSS Injection Vulnerability | introduced 3.2.0, fixed 3.2.1; versions 3.2.0 | 3.2.1 | 2026-05-14 |
| [GHSA-6269-cqxg-mhhv](https://github.com/advisories/GHSA-6269-cqxg-mhhv) (CVE-2026-44898) | MODERATE | Mistune TOC Anchor Injection XSS | introduced 3.2.0, fixed 3.2.1; versions 3.2.0 | 3.2.1 | 2026-05-14 |
| [GHSA-v87v-83h2-53w7](https://github.com/advisories/GHSA-v87v-83h2-53w7) (CVE-2026-44897) | MODERATE | Mistune Heading ID Attribute has Injection XSS | introduced 0, fixed 3.2.1 | 3.2.1 | 2026-05-09 |
| [GHSA-58cw-g322-p94v](https://github.com/advisories/GHSA-58cw-g322-p94v) (CVE-2026-44896) | MODERATE | Mistune has XSS via unescaped figclass/figwidth in Figure directive | introduced 0, fixed 3.2.1 | 3.2.1 | 2026-05-08 |
| [GHSA-8g87-j6q8-g93x](https://github.com/advisories/GHSA-8g87-j6q8-g93x) (CVE-2026-44708) | MODERATE | Mistune Math Plugin has an XSS Escape Bypass | introduced 0, last_affected 3.2.0 |  | 2026-05-08 |
| [GHSA-hjph-f4mc-wx4c](https://github.com/advisories/GHSA-hjph-f4mc-wx4c) (withdrawn) | HIGH | Duplicate Advisory: Mistune has a ReDoS in LINK_TITLE_RE that allows denial of service via crafted Markdown input | introduced 3.0.0a1, fixed 3.2.1 | 3.2.1 | 2026-05-06 |
| [GHSA-8mp2-v27r-99xp](https://github.com/advisories/GHSA-8mp2-v27r-99xp) (CVE-2026-33079) | HIGH | Mistune has a ReDoS in LINK_TITLE_RE that allows denial of service via crafted Markdown input | introduced 3.0.0a1, fixed 3.2.1 | 3.2.1 | 2026-05-06 |
| [GHSA-fw3v-x4f2-v673](https://github.com/advisories/GHSA-fw3v-x4f2-v673) (CVE-2022-34749) | HIGH | Mistune vulnerable to catastrophic backtracking | introduced 2.0.0a1, fixed 2.0.3 | 2.0.3 | 2022-07-26 |
| [GHSA-hpv5-v8g5-c864](https://github.com/advisories/GHSA-hpv5-v8g5-c864) (CVE-2017-15612) | MODERATE | Cross-site Scripting in Mistune | introduced 0, fixed 0.8 | 0.8 | 2022-05-17 |
| [GHSA-98gj-wwxm-cj3h](https://github.com/advisories/GHSA-98gj-wwxm-cj3h) (CVE-2017-16876) | MODERATE | mistune Cross-site scripting (XSS) vulnerability | introduced 0, fixed 0.8.1 | 0.8.1 | 2019-01-04 |
