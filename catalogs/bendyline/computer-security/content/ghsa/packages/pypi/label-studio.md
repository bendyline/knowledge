---
id: "ghsa-package-pypi-label-studio"
title: "label-studio"
aliases:
  - "PyPI/label-studio"
  - "label-studio (PyPI)"
  - "pkg:pypi/label-studio"
ghsaPackage:
  ecosystem: "PyPI"
  name: "label-studio"
  advisories: 12
  high: 7
  moderate: 4
  critical: 1
  latest: "2026-01-12"
---

# label-studio

Security advisories reviewed by GitHub for the PyPI package label-studio: 12 advisories (1 critical, 7 high, 4 moderate), most recently published 2026-01-12. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=label-studio>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-2mq9-hm29-8qch](https://github.com/advisories/GHSA-2mq9-hm29-8qch) (CVE-2026-22033) | HIGH | Label Studio is vulnerable to full account takeover by chaining Stored XSS + IDOR in User Profile via custom_hotkeys field | introduced 0, last_affected 1.22.0 |  | 2026-01-12 |
| [GHSA-8jhr-wpcm-hh4h](https://github.com/advisories/GHSA-8jhr-wpcm-hh4h) (CVE-2025-47783) | HIGH | label-studio vulnerable to Cross-Site Scripting (Reflected) via the label_config parameter. | introduced 0, fixed 1.18.0 | 1.18.0 | 2025-05-15 |
| [GHSA-m238-fmcw-wh58](https://github.com/advisories/GHSA-m238-fmcw-wh58) (CVE-2025-25297) | HIGH | Label Studio allows Server-Side Request Forgery in the S3 Storage Endpoint | introduced 0, fixed 1.16.0 | 1.16.0 | 2025-02-14 |
| [GHSA-wpq5-3366-mqw4](https://github.com/advisories/GHSA-wpq5-3366-mqw4) (CVE-2025-25296) | MODERATE | Label Studio allows Cross-Site Scripting (XSS) via GET request to \`/projects/upload-example\` endpoint | introduced 0, fixed 1.16.0 | 1.16.0 | 2025-02-14 |
| [GHSA-6xv9-957j-qfhg](https://github.com/advisories/GHSA-6xv9-957j-qfhg) (CVE-2024-26152) | MODERATE | Label Studio vulnerable to Cross-site Scripting if \`\<Choices\>\` or \`\<Labels\>\` are used in labeling config | introduced 0, fixed 1.11.0 | 1.11.0 | 2024-02-22 |
| [GHSA-p59w-9gqw-wj8r](https://github.com/advisories/GHSA-p59w-9gqw-wj8r) (CVE-2023-47116) | MODERATE | Label Studio SSRF on Import Bypassing \`SSRF_PROTECTION_ENABLED\` Protections | introduced 0, fixed 1.11.0 | 1.11.0 | 2024-01-31 |
| [GHSA-fq23-g58m-799r](https://github.com/advisories/GHSA-fq23-g58m-799r) (CVE-2024-23633) | MODERATE | Cross-site Scripting Vulnerability on Data Import | introduced 0, fixed 1.10.1 | 1.10.1 | 2024-01-24 |
| [GHSA-q68h-xwq5-mm7x](https://github.com/advisories/GHSA-q68h-xwq5-mm7x) (CVE-2023-47115) | HIGH | Cross-site Scripting Vulnerability on Avatar Upload | introduced 0, fixed 1.9.2 | 1.9.2 | 2024-01-24 |
| [GHSA-6hjj-gq77-j4qw](https://github.com/advisories/GHSA-6hjj-gq77-j4qw) (CVE-2023-47117) | HIGH | Label Studio Object Relational Mapper Leak Vulnerability in Filtering Task | introduced 0, fixed 1.9.2.post0 | 1.9.2.post0 | 2023-11-14 |
| [GHSA-f475-x83m-rx5m](https://github.com/advisories/GHSA-f475-x83m-rx5m) (CVE-2023-43791) | CRITICAL | Label Studio has Hardcoded Django \`SECRET_KEY\` that can be Abused to Forge Session Tokens | introduced 0, fixed 1.8.2 | 1.8.2 | 2023-11-09 |
| [GHSA-cpmr-mw4j-99r7](https://github.com/advisories/GHSA-cpmr-mw4j-99r7) | HIGH | Nginx alias path traversal allows unauthenticated attackers to read all files on /label_studio/core/ | introduced 0, fixed 1.7.2 | 1.7.2 | 2023-03-24 |
| [GHSA-pc6f-259w-w3j6](https://github.com/advisories/GHSA-pc6f-259w-w3j6) (CVE-2022-36551) | HIGH | Heartex - Label Studio Community Edition vulnerable to SSRF in the Data Import module | introduced 0, fixed 1.6.0 | 1.6.0 | 2022-10-04 |
