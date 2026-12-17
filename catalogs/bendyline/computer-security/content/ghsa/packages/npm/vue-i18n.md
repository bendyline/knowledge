---
id: "ghsa-package-npm-vue-i18n"
title: "vue-i18n"
aliases:
  - "npm/vue-i18n"
  - "vue-i18n (npm)"
  - "pkg:npm/vue-i18n"
ghsaPackage:
  ecosystem: "npm"
  name: "vue-i18n"
  advisories: 31
  moderate: 11
  high: 18
  low: 2
  latest: "2026-12-04"
---

# vue-i18n

Security advisories reviewed by GitHub for the npm package vue-i18n: 31 advisories (18 high, 11 moderate, 2 low), most recently published 2026-12-04. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=vue-i18n>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-786j-gfwp-vhm5](https://github.com/advisories/GHSA-786j-gfwp-vhm5) (CVE-2026-144406) | MODERATE | Vue I18n: escapeParameter sanitizer leaves elements open, so a translation can change how the rest of an SSR page is parsed | versions 9.14.5 |  | 2026-12-04 |
| [GHSA-786j-gfwp-vhm5](https://github.com/advisories/GHSA-786j-gfwp-vhm5) (CVE-2026-144406) | MODERATE | Vue I18n: escapeParameter sanitizer leaves elements open, so a translation can change how the rest of an SSR page is parsed | versions 10.0.8 |  | 2026-12-04 |
| [GHSA-786j-gfwp-vhm5](https://github.com/advisories/GHSA-786j-gfwp-vhm5) (CVE-2026-144406) | MODERATE | Vue I18n: escapeParameter sanitizer leaves elements open, so a translation can change how the rest of an SSR page is parsed | introduced 11.1.10, fixed 11.4.22 | 11.4.22 | 2026-12-04 |
| [GHSA-786j-gfwp-vhm5](https://github.com/advisories/GHSA-786j-gfwp-vhm5) (CVE-2026-144406) | MODERATE | Vue I18n: escapeParameter sanitizer leaves elements open, so a translation can change how the rest of an SSR page is parsed | introduced 12.0.0-alpha.4, fixed 12.0.0-alpha.13 | 12.0.0-alpha.13 | 2026-12-04 |
| [GHSA-9qc3-h48f-7h96](../../2026/12/GHSA-9qc3-h48f-7h96.md) (CVE-2026-144408) | HIGH | Vue I18n: sanitizeTranslatedHtml bypass via unterminated attribute values | versions 9.14.5 |  | 2026-12-04 |
| [GHSA-9qc3-h48f-7h96](../../2026/12/GHSA-9qc3-h48f-7h96.md) (CVE-2026-144408) | HIGH | Vue I18n: sanitizeTranslatedHtml bypass via unterminated attribute values | versions 10.0.8 |  | 2026-12-04 |
| [GHSA-9qc3-h48f-7h96](../../2026/12/GHSA-9qc3-h48f-7h96.md) (CVE-2026-144408) | HIGH | Vue I18n: sanitizeTranslatedHtml bypass via unterminated attribute values | introduced 11.1.10, fixed 11.4.19 | 11.4.19 | 2026-12-04 |
| [GHSA-9qc3-h48f-7h96](../../2026/12/GHSA-9qc3-h48f-7h96.md) (CVE-2026-144408) | HIGH | Vue I18n: sanitizeTranslatedHtml bypass via unterminated attribute values | introduced 12.0.0-alpha.4, fixed 12.0.0-alpha.10 | 12.0.0-alpha.10 | 2026-12-04 |
| [GHSA-7356-3q55-jvxm](../../2026/12/GHSA-7356-3q55-jvxm.md) (CVE-2026-144407) | HIGH | Vue I18n: sanitizeTranslatedHtml allows DOM XSS via javascript: URLs after an unquoted attribute value that contains a quote | versions 9.14.5 |  | 2026-12-04 |
| [GHSA-7356-3q55-jvxm](../../2026/12/GHSA-7356-3q55-jvxm.md) (CVE-2026-144407) | HIGH | Vue I18n: sanitizeTranslatedHtml allows DOM XSS via javascript: URLs after an unquoted attribute value that contains a quote | versions 10.0.8 |  | 2026-12-04 |
| [GHSA-7356-3q55-jvxm](../../2026/12/GHSA-7356-3q55-jvxm.md) (CVE-2026-144407) | HIGH | Vue I18n: sanitizeTranslatedHtml allows DOM XSS via javascript: URLs after an unquoted attribute value that contains a quote | introduced 11.1.10, fixed 11.4.19 | 11.4.19 | 2026-12-04 |
| [GHSA-7356-3q55-jvxm](../../2026/12/GHSA-7356-3q55-jvxm.md) (CVE-2026-144407) | HIGH | Vue I18n: sanitizeTranslatedHtml allows DOM XSS via javascript: URLs after an unquoted attribute value that contains a quote | introduced 12.0.0-alpha.4, fixed 12.0.0-alpha.10 | 12.0.0-alpha.10 | 2026-12-04 |
| [GHSA-mp7h-j8pr-w35w](../../2026/12/GHSA-mp7h-j8pr-w35w.md) (CVE-2026-144409) | HIGH | Vue I18n: Prototype Pollution via the \`locale\` argument of \`mergeLocaleMessage\`, \`mergeDateTimeFormat\` and \`mergeNumberFormat\` | introduced 7.0.0 |  | 2026-12-04 |
| [GHSA-mp7h-j8pr-w35w](../../2026/12/GHSA-mp7h-j8pr-w35w.md) (CVE-2026-144409) | HIGH | Vue I18n: Prototype Pollution via the \`locale\` argument of \`mergeLocaleMessage\`, \`mergeDateTimeFormat\` and \`mergeNumberFormat\` | introduced 9.0.0, fixed 11.4.14 | 11.4.14 | 2026-12-04 |
| [GHSA-mp7h-j8pr-w35w](../../2026/12/GHSA-mp7h-j8pr-w35w.md) (CVE-2026-144409) | HIGH | Vue I18n: Prototype Pollution via the \`locale\` argument of \`mergeLocaleMessage\`, \`mergeDateTimeFormat\` and \`mergeNumberFormat\` | introduced 12.0.0-alpha.1, fixed 12.0.0-alpha.5 | 12.0.0-alpha.5 | 2026-12-04 |
| [GHSA-8rc2-428q-7ww3](https://github.com/advisories/GHSA-8rc2-428q-7ww3) (CVE-2026-118256) | LOW | Vue I18n: \`escapeParameter\` does not escape named values when the same call also passes a list | introduced 9.0.0-beta.5, fixed 11.4.14 | 11.4.14 | 2026-10-28 |
| [GHSA-8rc2-428q-7ww3](https://github.com/advisories/GHSA-8rc2-428q-7ww3) (CVE-2026-118256) | LOW | Vue I18n: \`escapeParameter\` does not escape named values when the same call also passes a list | introduced 12.0.0-alpha.1, fixed 12.0.0-alpha.5 | 12.0.0-alpha.5 | 2026-10-28 |
| [GHSA-83rm-6c8r-g728](../../2026/10/GHSA-83rm-6c8r-g728.md) (CVE-2026-118257) | HIGH | Vue I18n: escapeParameter does not prevent XSS through srcdoc in translation messages | versions 9.14.5 |  | 2026-10-28 |
| [GHSA-83rm-6c8r-g728](../../2026/10/GHSA-83rm-6c8r-g728.md) (CVE-2026-118257) | HIGH | Vue I18n: escapeParameter does not prevent XSS through srcdoc in translation messages | versions 10.0.8 |  | 2026-10-28 |
| [GHSA-83rm-6c8r-g728](../../2026/10/GHSA-83rm-6c8r-g728.md) (CVE-2026-118257) | HIGH | Vue I18n: escapeParameter does not prevent XSS through srcdoc in translation messages | introduced 11.1.10, fixed 11.4.14 | 11.4.14 | 2026-10-28 |
| [GHSA-83rm-6c8r-g728](../../2026/10/GHSA-83rm-6c8r-g728.md) (CVE-2026-118257) | HIGH | Vue I18n: escapeParameter does not prevent XSS through srcdoc in translation messages | introduced 12.0.0-alpha.4, fixed 12.0.0-alpha.5; versions 12.0.0-alpha.4 | 12.0.0-alpha.5 | 2026-10-28 |
| [GHSA-x8qp-wqqm-57ph](https://github.com/advisories/GHSA-x8qp-wqqm-57ph) (CVE-2025-53892) | MODERATE | vue-i18n's escapeParameterHtml does not prevent DOM-based XSS through its tag attributes | introduced 9.0.0, fixed 9.14.5 | 9.14.5 | 2025-07-16 |
| [GHSA-x8qp-wqqm-57ph](https://github.com/advisories/GHSA-x8qp-wqqm-57ph) (CVE-2025-53892) | MODERATE | vue-i18n's escapeParameterHtml does not prevent DOM-based XSS through its tag attributes | introduced 10.0.0, fixed 10.0.8 | 10.0.8 | 2025-07-16 |
| [GHSA-x8qp-wqqm-57ph](https://github.com/advisories/GHSA-x8qp-wqqm-57ph) (CVE-2025-53892) | MODERATE | vue-i18n's escapeParameterHtml does not prevent DOM-based XSS through its tag attributes | introduced 11.0.0, fixed 11.1.10 | 11.1.10 | 2025-07-16 |
| [GHSA-p2ph-7g93-hw3m](https://github.com/advisories/GHSA-p2ph-7g93-hw3m) (CVE-2025-27597) | HIGH | Vue I18n Allows Prototype Pollution in \`handleFlatJson\` | introduced 9.1.0, fixed 9.14.3 | 9.14.3 | 2025-03-07 |
| [GHSA-p2ph-7g93-hw3m](https://github.com/advisories/GHSA-p2ph-7g93-hw3m) (CVE-2025-27597) | HIGH | Vue I18n Allows Prototype Pollution in \`handleFlatJson\` | introduced 10.0.0-alpha.1, fixed 10.0.6 | 10.0.6 | 2025-03-07 |
| [GHSA-p2ph-7g93-hw3m](https://github.com/advisories/GHSA-p2ph-7g93-hw3m) (CVE-2025-27597) | HIGH | Vue I18n Allows Prototype Pollution in \`handleFlatJson\` | introduced 11.0.0-beta.0, fixed 11.1.2 | 11.1.2 | 2025-03-07 |
| [GHSA-hjwq-mjwj-4x6c](https://github.com/advisories/GHSA-hjwq-mjwj-4x6c) (CVE-2024-52810) | MODERATE | @intlify/shared Prototype Pollution vulnerability | introduced 9.7.0, fixed 9.14.2 | 9.14.2 | 2024-12-02 |
| [GHSA-hjwq-mjwj-4x6c](https://github.com/advisories/GHSA-hjwq-mjwj-4x6c) (CVE-2024-52810) | MODERATE | @intlify/shared Prototype Pollution vulnerability | introduced 10.0.0, fixed 10.0.5 | 10.0.5 | 2024-12-02 |
| [GHSA-9r9m-ffp6-9x4v](https://github.com/advisories/GHSA-9r9m-ffp6-9x4v) (CVE-2024-52809) | MODERATE | vue-i18n has cross-site scripting vulnerability with prototype pollution | introduced 9.3.0, fixed 9.14.2 | 9.14.2 | 2024-12-02 |
| [GHSA-9r9m-ffp6-9x4v](https://github.com/advisories/GHSA-9r9m-ffp6-9x4v) (CVE-2024-52809) | MODERATE | vue-i18n has cross-site scripting vulnerability with prototype pollution | introduced 10.0.0, fixed 10.0.5 | 10.0.5 | 2024-12-02 |
