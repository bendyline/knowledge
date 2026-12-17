---
id: "ghsa-package-packagist-twig-twig"
title: "twig/twig"
aliases:
  - "Packagist/twig/twig"
  - "twig/twig (Packagist)"
  - "pkg:composer/twig/twig"
  - "twig"
ghsaPackage:
  ecosystem: "Packagist"
  name: "twig/twig"
  advisories: 34
  high: 12
  moderate: 11
  low: 10
  critical: 1
  latest: "2026-07-01"
---

# twig/twig

Security advisories reviewed by GitHub for the Packagist package twig/twig: 34 advisories (1 critical, 12 high, 11 moderate, 10 low), most recently published 2026-07-01. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Packagist&q=twig%2Ftwig>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-529h-vh3j-85hq](https://github.com/advisories/GHSA-529h-vh3j-85hq) (CVE-2026-46636) | HIGH | Twig: Sandbox filter, tag and function allow-list bypass when sandbox state changes between renders for a cached \`Template\` | introduced 0, fixed 3.27.0 | 3.27.0 | 2026-07-01 |
| [GHSA-h8vq-8gpg-mhcg](https://github.com/advisories/GHSA-h8vq-8gpg-mhcg) (CVE-2026-48808) | MODERATE | Twig: Sandbox property allowlist bypass via the \`column\` filter under \`SourcePolicyInterface\` | introduced 0, fixed 3.27.0 | 3.27.0 | 2026-06-30 |
| [GHSA-8x9c-rmqh-456c](https://github.com/advisories/GHSA-8x9c-rmqh-456c) (CVE-2026-48807) | MODERATE | Twig: Sandbox \`\_\_toString()\` policy bypass via \`Traversable\` in \`join\` and \`replace\` filters | introduced 0, fixed 3.27.0 | 3.27.0 | 2026-06-30 |
| [GHSA-5v5v-ww74-355v](https://github.com/advisories/GHSA-5v5v-ww74-355v) (CVE-2026-48806) | MODERATE | Twig: Sandbox \`\_\_toString()\` policy bypass via dynamic mapping keys | introduced 0, fixed 3.27.0 | 3.27.0 | 2026-06-30 |
| [GHSA-p42q-9prx-q5wq](https://github.com/advisories/GHSA-p42q-9prx-q5wq) (CVE-2026-48805) | LOW | Twig: Sandbox state regression in deprecated internal wrappers in \`src/Resources/core.php\` | introduced 0, fixed 3.27.0 | 3.27.0 | 2026-06-30 |
| [GHSA-pr2w-4gpj-cpq4](https://github.com/advisories/GHSA-pr2w-4gpj-cpq4) (CVE-2026-47732) | HIGH | Twig: Sandbox: multiple \`\_\_toString()\` policy bypasses via unguarded string coercion points | introduced 0, fixed 3.26.0 | 3.26.0 | 2026-06-05 |
| [GHSA-2g2g-8p8h-fgwm](https://github.com/advisories/GHSA-2g2g-8p8h-fgwm) (CVE-2026-47730) | LOW | Twig: XSS in profiler HtmlDumper via unescaped template and profile names | introduced 3.0.0, fixed 3.26.0 | 3.26.0 | 2026-06-05 |
| [GHSA-2q52-x2ff-qgfr](https://github.com/advisories/GHSA-2q52-x2ff-qgfr) (CVE-2026-24425) | HIGH | Twig: Possible sandbox bypass when using a source policy | introduced 2.16.0, last_affected 2.16.1 |  | 2026-06-05 |
| [GHSA-2q52-x2ff-qgfr](https://github.com/advisories/GHSA-2q52-x2ff-qgfr) (CVE-2026-24425) | HIGH | Twig: Possible sandbox bypass when using a source policy | introduced 3.9.0, fixed 3.26.0 | 3.26.0 | 2026-06-05 |
| [GHSA-45vw-wh46-2vx8](https://github.com/advisories/GHSA-45vw-wh46-2vx8) (CVE-2026-46640) | HIGH | Twig: Arbitrary PHP code execution via \`\_self.(\<string\>)\` macro-reference compilation | introduced 3.15.0, fixed 3.26.0 | 3.26.0 | 2026-05-21 |
| [GHSA-mm6w-gr99-p3jj](https://github.com/advisories/GHSA-mm6w-gr99-p3jj) (CVE-2026-46639) | HIGH | Twig: Sandbox property and method bypass via object-destructuring assignment | introduced 3.24.0, fixed 3.26.0 | 3.26.0 | 2026-05-21 |
| [GHSA-7fxw-r6jv-74c8](https://github.com/advisories/GHSA-7fxw-r6jv-74c8) (CVE-2026-46638) | MODERATE | Twig: \`\{% sandbox %\}\{% include %\}\` skips checkSecurity() on cached templates (incomplete fix for CVE-2024-45411) | introduced 0, fixed 3.26.0 | 3.26.0 | 2026-05-21 |
| [GHSA-vcc8-phrv-43wj](https://github.com/advisories/GHSA-vcc8-phrv-43wj) (CVE-2026-46635) | LOW | Twig: Sandbox property allowlist bypass via the \`column\` filter (array_column on objects) | introduced 0, fixed 3.26.0 | 3.26.0 | 2026-05-21 |
| [GHSA-24x9-r6q4-q93w](https://github.com/advisories/GHSA-24x9-r6q4-q93w) (CVE-2026-46634) | MODERATE | Twig: \`template_from_string()\` escapes a SourcePolicy-driven sandbox via synthesized template name | introduced 3.9.0, fixed 3.26.0 | 3.26.0 | 2026-05-21 |
| [GHSA-7p85-w9px-jpjp](https://github.com/advisories/GHSA-7p85-w9px-jpjp) (CVE-2026-46633) | CRITICAL | Twig: PHP code injection via \`\{% use %\}\` template name | introduced 1.15.1, fixed 3.26.0 | 3.26.0 | 2026-05-21 |
| [GHSA-4j38-f5cw-54h7](https://github.com/advisories/GHSA-4j38-f5cw-54h7) (CVE-2026-46628) | LOW | Twig: The \`spaceless\` filter implicitly marks its output as safe | introduced 0, fixed 3.26.0 | 3.26.0 | 2026-05-21 |
| [GHSA-3xg3-cgvq-2xwr](https://github.com/advisories/GHSA-3xg3-cgvq-2xwr) (CVE-2025-24374) | MODERATE | Twig security issue where escaping was missing when using null coalesce operator | introduced 3.16.0, fixed 3.19.0 | 3.19.0 | 2025-01-29 |
| [GHSA-jjxq-ff2g-95vh](https://github.com/advisories/GHSA-jjxq-ff2g-95vh) (CVE-2024-51755) | LOW | Twig has unguarded calls to \`\_\_isset()\` and to array-accesses when the sandbox is enabled | introduced 0, fixed 3.11.2 | 3.11.2 | 2024-11-06 |
| [GHSA-jjxq-ff2g-95vh](https://github.com/advisories/GHSA-jjxq-ff2g-95vh) (CVE-2024-51755) | LOW | Twig has unguarded calls to \`\_\_isset()\` and to array-accesses when the sandbox is enabled | introduced 3.12, fixed 3.14.1 | 3.14.1 | 2024-11-06 |
| [GHSA-6377-hfv9-hqf6](https://github.com/advisories/GHSA-6377-hfv9-hqf6) (CVE-2024-51754) | LOW | Twig has unguarded calls to \`\_\_toString()\` when nesting an object into an array | introduced 0, fixed 3.11.2 | 3.11.2 | 2024-11-06 |
| [GHSA-6377-hfv9-hqf6](https://github.com/advisories/GHSA-6377-hfv9-hqf6) (CVE-2024-51754) | LOW | Twig has unguarded calls to \`\_\_toString()\` when nesting an object into an array | introduced 3.12, fixed 3.14.1 | 3.14.1 | 2024-11-06 |
| [GHSA-6j75-5wfj-gh66](https://github.com/advisories/GHSA-6j75-5wfj-gh66) (CVE-2024-45411) | MODERATE | Twig has a possible sandbox bypass | introduced 1.0.0, fixed 1.44.8 | 1.44.8 | 2024-09-09 |
| [GHSA-6j75-5wfj-gh66](https://github.com/advisories/GHSA-6j75-5wfj-gh66) (CVE-2024-45411) | MODERATE | Twig has a possible sandbox bypass | introduced 2.0.0, fixed 2.16.1 | 2.16.1 | 2024-09-09 |
| [GHSA-6j75-5wfj-gh66](https://github.com/advisories/GHSA-6j75-5wfj-gh66) (CVE-2024-45411) | MODERATE | Twig has a possible sandbox bypass | introduced 3.12.0, fixed 3.14.0 | 3.14.0 | 2024-09-09 |
| [GHSA-6j75-5wfj-gh66](https://github.com/advisories/GHSA-6j75-5wfj-gh66) (CVE-2024-45411) | MODERATE | Twig has a possible sandbox bypass | introduced 3.0.0, fixed 3.11.1 | 3.11.1 | 2024-09-09 |
| [GHSA-7cvr-xhm5-x998](https://github.com/advisories/GHSA-7cvr-xhm5-x998) | MODERATE | Twig Path Traversal vulnerability in the filesystem loader | introduced 1.0.0, fixed 1.12.3 | 1.12.3 | 2024-05-30 |
| [GHSA-52m2-vc4m-jj33](https://github.com/advisories/GHSA-52m2-vc4m-jj33) (CVE-2022-39261) | HIGH | Twig may load a template outside a configured directory when using the filesystem loader | introduced 1.0.0, fixed 1.44.7 | 1.44.7 | 2022-09-30 |
| [GHSA-52m2-vc4m-jj33](https://github.com/advisories/GHSA-52m2-vc4m-jj33) (CVE-2022-39261) | HIGH | Twig may load a template outside a configured directory when using the filesystem loader | introduced 2.0.0, fixed 2.15.3 | 2.15.3 | 2022-09-30 |
| [GHSA-52m2-vc4m-jj33](https://github.com/advisories/GHSA-52m2-vc4m-jj33) (CVE-2022-39261) | HIGH | Twig may load a template outside a configured directory when using the filesystem loader | introduced 3.0.0, fixed 3.4.3 | 3.4.3 | 2022-09-30 |
| [GHSA-xw83-pwrm-9j74](https://github.com/advisories/GHSA-xw83-pwrm-9j74) (CVE-2015-7809) | HIGH | Twig remote code execution in templates | introduced 0, fixed 1.20.0 | 1.20.0 | 2022-05-14 |
| [GHSA-vxrc-68xx-x48g](https://github.com/advisories/GHSA-vxrc-68xx-x48g) (CVE-2019-9942) | LOW | Twig Sandbox Information Disclosure | introduced 0, fixed 1.38.0 | 1.38.0 | 2022-03-26 |
| [GHSA-vxrc-68xx-x48g](https://github.com/advisories/GHSA-vxrc-68xx-x48g) (CVE-2019-9942) | LOW | Twig Sandbox Information Disclosure | introduced 2.0.0, fixed 2.7.0 | 2.7.0 | 2022-03-26 |
| [GHSA-5mv2-rx3q-4w2v](https://github.com/advisories/GHSA-5mv2-rx3q-4w2v) (CVE-2022-23614) | HIGH | Code injection in Twig | introduced 2.0.0, fixed 2.14.11 | 2.14.11 | 2022-02-10 |
| [GHSA-5mv2-rx3q-4w2v](https://github.com/advisories/GHSA-5mv2-rx3q-4w2v) (CVE-2022-23614) | HIGH | Code injection in Twig | introduced 3.0.0, fixed 3.3.8 | 3.3.8 | 2022-02-10 |
