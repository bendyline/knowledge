---
id: "ghsa-package-npm-html-minifier"
title: "html-minifier"
aliases:
  - "npm/html-minifier"
  - "html-minifier (npm)"
  - "pkg:npm/html-minifier"
ghsaPackage:
  ecosystem: "npm"
  name: "html-minifier"
  advisories: 11
  high: 4
  moderate: 7
  latest: "2026-12-30"
---

# html-minifier

Security advisories reviewed by GitHub for the npm package html-minifier: 11 advisories (4 high, 7 moderate), most recently published 2026-12-30. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=html-minifier>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-fqqw-8w82-9whr](../../2026/12/GHSA-fqqw-8w82-9whr.md) (CVE-2026-162103) | HIGH | HTML Minifier: Template injection through escaped template delimiters that minification decodes | introduced 0, fixed 5.6.4 | 5.6.4 | 2026-12-30 |
| [GHSA-xj2w-hgmw-33h3](https://github.com/advisories/GHSA-xj2w-hgmw-33h3) (CVE-2026-162104) | MODERATE | HTML Minifier: Cross-site scripting through CSS and JavaScript escapes in attribute values | introduced 0.6.0, fixed 5.6.3 | 5.6.3 | 2026-12-30 |
| [GHSA-xwg2-h89f-j6f4](https://github.com/advisories/GHSA-xwg2-h89f-j6f4) (CVE-2026-162106) | MODERATE | HTML Minifier: Default \`ignoreCustomFragment\`s allows XSS by matching text in separate values as one template block | introduced 1.0.0, fixed 5.6.2 | 5.6.2 | 2026-12-30 |
| [GHSA-8qm5-hj8f-2jcg](https://github.com/advisories/GHSA-8qm5-hj8f-2jcg) (CVE-2026-162107) | MODERATE | HTML Minifier: XSS through malformed markup read differently than in browsers | introduced 0, fixed 5.6.1 | 5.6.1 | 2026-12-30 |
| [GHSA-rhj3-8v7v-9x9v](https://github.com/advisories/GHSA-rhj3-8v7v-9x9v) (CVE-2026-162109) | MODERATE | HTML Minifier: XSS through content of \`noscript\`, \`noframes\`, and \`noembed\` elements | introduced 0, fixed 5.6.1 | 5.6.1 | 2026-12-30 |
| [GHSA-8hjf-fpv2-qp3w](../../2026/12/GHSA-8hjf-fpv2-qp3w.md) (CVE-2026-162110) | HIGH | HTML Minifier: Denial of service through quadratic processing time on crafted input | introduced 0, fixed 5.6.1 | 5.6.1 | 2026-12-30 |
| [GHSA-64vc-xmc6-68xc](https://github.com/advisories/GHSA-64vc-xmc6-68xc) (CVE-2026-162112) | MODERATE | HTML Minifier: \`minifyURLs\` origin confusion: same-origin URLs rewritten to \`javascript:\` (XSS) or cross-origin hosts | introduced 0.6.7, fixed 5.6.0 | 5.6.0 | 2026-12-30 |
| [GHSA-w94h-pxwq-2r67](https://github.com/advisories/GHSA-w94h-pxwq-2r67) (CVE-2026-162111) | MODERATE | HTML Minifier: XSS through \`processScripts\` templates when \`decodeEntities\` or \`minifyCSS\` is enabled | introduced 1.5.0, fixed 5.6.0 | 5.6.0 | 2026-12-30 |
| [GHSA-82cr-xv6r-xmmx](https://github.com/advisories/GHSA-82cr-xv6r-xmmx) (CVE-2026-162115) | MODERATE | HTML Minifier: Cross-site scripting via decoded CSS escapes in minified \`style\` elements | introduced 5.0.0, fixed 5.5.1 | 5.5.1 | 2026-12-29 |
| [GHSA-9wmg-23wv-h297](../../2026/12/GHSA-9wmg-23wv-h297.md) (CVE-2026-140010) | HIGH | HTML Minifier Next: Regular expressions in \`minify()\` cause O(n²) backtracking on ignored and custom-fragment content | introduced 3.1.1, fixed 5.0.1 | 5.0.1 | 2026-12-01 |
| [GHSA-pfq8-rq6v-vf5m](https://github.com/advisories/GHSA-pfq8-rq6v-vf5m) (CVE-2022-37620) | HIGH | kangax html-minifier REDoS vulnerability | introduced 0, last_affected 4.0.0 |  | 2022-10-31 |
