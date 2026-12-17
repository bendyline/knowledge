---
id: "ghsa-package-pypi-django"
title: "django"
aliases:
  - "PyPI/django"
  - "django (PyPI)"
  - "pkg:pypi/django"
ghsaPackage:
  ecosystem: "PyPI"
  name: "django"
  advisories: 40
  moderate: 16
  low: 15
  critical: 3
  high: 6
  latest: "2026-08-04"
---

# django

Security advisories reviewed by GitHub for the PyPI package django: 40 advisories (3 critical, 6 high, 16 moderate, 15 low), most recently published 2026-08-04. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=django>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-q238-5cxm-5c9h](https://github.com/advisories/GHSA-q238-5cxm-5c9h) (CVE-2026-15830) | MODERATE | Django GeoDjango vulnerable to denial of service through deeply nested geometry collections | introduced 0, fixed 5.2.17 | 5.2.17 | 2026-08-04 |
| [GHSA-q238-5cxm-5c9h](https://github.com/advisories/GHSA-q238-5cxm-5c9h) (CVE-2026-15830) | MODERATE | Django GeoDjango vulnerable to denial of service through deeply nested geometry collections | introduced 6.0a1, fixed 6.0.8 | 6.0.8 | 2026-08-04 |
| [GHSA-q238-5cxm-5c9h](https://github.com/advisories/GHSA-q238-5cxm-5c9h) (CVE-2026-15830) | MODERATE | Django GeoDjango vulnerable to denial of service through deeply nested geometry collections | introduced 6.1a1, fixed 6.1.1 | 6.1.1 | 2026-08-04 |
| [GHSA-3h9f-r86x-qvjx](https://github.com/advisories/GHSA-3h9f-r86x-qvjx) (CVE-2026-48588) | LOW | Django: cache middleware may expose private responses when unrelated request cookies are present | introduced 0, fixed 5.2.16 | 5.2.16 | 2026-07-07 |
| [GHSA-3h9f-r86x-qvjx](https://github.com/advisories/GHSA-3h9f-r86x-qvjx) (CVE-2026-48588) | LOW | Django: cache middleware may expose private responses when unrelated request cookies are present | introduced 6.0.0, fixed 6.0.7 | 6.0.7 | 2026-07-07 |
| [GHSA-8qcx-xf44-272x](https://github.com/advisories/GHSA-8qcx-xf44-272x) (CVE-2026-53878) | MODERATE | Django: DomainNameValidator permits newline characters that may enable HTTP header injection | introduced 0, fixed 5.2.16 | 5.2.16 | 2026-07-07 |
| [GHSA-8qcx-xf44-272x](https://github.com/advisories/GHSA-8qcx-xf44-272x) (CVE-2026-53878) | MODERATE | Django: DomainNameValidator permits newline characters that may enable HTTP header injection | introduced 6.0.0, fixed 6.0.7 | 6.0.7 | 2026-07-07 |
| [GHSA-crhf-3pfg-w68w](https://github.com/advisories/GHSA-crhf-3pfg-w68w) (CVE-2026-53877) | MODERATE | Django: GDALRaster may over-read heap memory when constructed from bytes | introduced 0, fixed 5.2.16 | 5.2.16 | 2026-07-07 |
| [GHSA-crhf-3pfg-w68w](https://github.com/advisories/GHSA-crhf-3pfg-w68w) (CVE-2026-53877) | MODERATE | Django: GDALRaster may over-read heap memory when constructed from bytes | introduced 6.0.0, fixed 6.0.7 | 6.0.7 | 2026-07-07 |
| [GHSA-8cjm-8mp7-r2xf](https://github.com/advisories/GHSA-8cjm-8mp7-r2xf) (CVE-2026-8404) | LOW | Django: UpdateCacheMiddleware may disclose cached responses due to case-sensitive Cache-Control handling | introduced 0, fixed 5.2.15 | 5.2.15 | 2026-06-03 |
| [GHSA-8cjm-8mp7-r2xf](https://github.com/advisories/GHSA-8cjm-8mp7-r2xf) (CVE-2026-8404) | LOW | Django: UpdateCacheMiddleware may disclose cached responses due to case-sensitive Cache-Control handling | introduced 6.0.0, fixed 6.0.6 | 6.0.6 | 2026-06-03 |
| [GHSA-923m-gv2p-w5qp](https://github.com/advisories/GHSA-923m-gv2p-w5qp) (CVE-2026-48587) | LOW | Django: has_vary_header may expose cached responses when Vary values contain whitespace | introduced 0, fixed 5.2.15 | 5.2.15 | 2026-06-03 |
| [GHSA-923m-gv2p-w5qp](https://github.com/advisories/GHSA-923m-gv2p-w5qp) (CVE-2026-48587) | LOW | Django: has_vary_header may expose cached responses when Vary values contain whitespace | introduced 6.0.0, fixed 6.0.6 | 6.0.6 | 2026-06-03 |
| [GHSA-h7pc-vwp9-298g](https://github.com/advisories/GHSA-h7pc-vwp9-298g) (CVE-2026-6873) | LOW | Django: signed cookies are vulnerable to salt namespace collisions | introduced 0, fixed 5.2.15 | 5.2.15 | 2026-06-03 |
| [GHSA-h7pc-vwp9-298g](https://github.com/advisories/GHSA-h7pc-vwp9-298g) (CVE-2026-6873) | LOW | Django: signed cookies are vulnerable to salt namespace collisions | introduced 6.0.0, fixed 6.0.6 | 6.0.6 | 2026-06-03 |
| [GHSA-mm6v-q8q9-pgcf](https://github.com/advisories/GHSA-mm6v-q8q9-pgcf) (CVE-2026-7666) | LOW | Django fails to prevent reuse of a partially-initialized connection after a failed \`STARTTLS\` handshake | introduced 5.2, fixed 5.2.15 | 5.2.15 | 2026-06-03 |
| [GHSA-mm6v-q8q9-pgcf](https://github.com/advisories/GHSA-mm6v-q8q9-pgcf) (CVE-2026-7666) | LOW | Django fails to prevent reuse of a partially-initialized connection after a failed \`STARTTLS\` handshake | introduced 6.0, fixed 6.0.6 | 6.0.6 | 2026-06-03 |
| [GHSA-qpc8-7fxc-cm4p](https://github.com/advisories/GHSA-qpc8-7fxc-cm4p) (CVE-2026-35193) | LOW | Django: UpdateCacheMiddleware may disclose private cached responses by omitting Authorization from Vary | introduced 5.2.0, fixed 5.2.15 | 5.2.15 | 2026-06-03 |
| [GHSA-qpc8-7fxc-cm4p](https://github.com/advisories/GHSA-qpc8-7fxc-cm4p) (CVE-2026-35193) | LOW | Django: UpdateCacheMiddleware may disclose private cached responses by omitting Authorization from Vary | introduced 6.0.0, fixed 6.0.6 | 6.0.6 | 2026-06-03 |
| [GHSA-frmv-pr5f-9mcr](https://github.com/advisories/GHSA-frmv-pr5f-9mcr) (CVE-2025-64459) | CRITICAL | Django vulnerable to SQL injection via \_connector keyword argument in QuerySet and Q objects. | introduced 5.2a1, fixed 5.2.8 | 5.2.8 | 2025-11-05 |
| [GHSA-frmv-pr5f-9mcr](https://github.com/advisories/GHSA-frmv-pr5f-9mcr) (CVE-2025-64459) | CRITICAL | Django vulnerable to SQL injection via \_connector keyword argument in QuerySet and Q objects. | introduced 5.0a1, fixed 5.1.14 | 5.1.14 | 2025-11-05 |
| [GHSA-frmv-pr5f-9mcr](https://github.com/advisories/GHSA-frmv-pr5f-9mcr) (CVE-2025-64459) | CRITICAL | Django vulnerable to SQL injection via \_connector keyword argument in QuerySet and Q objects. | introduced 0, fixed 4.2.26 | 4.2.26 | 2025-11-05 |
| [GHSA-qw25-v68c-qjf3](https://github.com/advisories/GHSA-qw25-v68c-qjf3) (CVE-2025-64458) | HIGH | Django has a denial-of-service vulnerability in HttpResponseRedirect and HttpResponsePermanentRedirect on Windows | introduced 5.2a1, fixed 5.2.8 | 5.2.8 | 2025-11-05 |
| [GHSA-qw25-v68c-qjf3](https://github.com/advisories/GHSA-qw25-v68c-qjf3) (CVE-2025-64458) | HIGH | Django has a denial-of-service vulnerability in HttpResponseRedirect and HttpResponsePermanentRedirect on Windows | introduced 5.0a1, fixed 5.1.14 | 5.1.14 | 2025-11-05 |
| [GHSA-qw25-v68c-qjf3](https://github.com/advisories/GHSA-qw25-v68c-qjf3) (CVE-2025-64458) | HIGH | Django has a denial-of-service vulnerability in HttpResponseRedirect and HttpResponsePermanentRedirect on Windows | introduced 0, fixed 4.2.26 | 4.2.26 | 2025-11-05 |
| [GHSA-q95w-c7qg-hrff](https://github.com/advisories/GHSA-q95w-c7qg-hrff) (CVE-2025-59682) | LOW | Django vulnerable to partial directory traversal via archives | introduced 4.2, fixed 4.2.25 | 4.2.25 | 2025-10-01 |
| [GHSA-q95w-c7qg-hrff](https://github.com/advisories/GHSA-q95w-c7qg-hrff) (CVE-2025-59682) | LOW | Django vulnerable to partial directory traversal via archives | introduced 5.1, fixed 5.1.13 | 5.1.13 | 2025-10-01 |
| [GHSA-q95w-c7qg-hrff](https://github.com/advisories/GHSA-q95w-c7qg-hrff) (CVE-2025-59682) | LOW | Django vulnerable to partial directory traversal via archives | introduced 5.2, fixed 5.2.7 | 5.2.7 | 2025-10-01 |
| [GHSA-qcgg-j2x8-h9g8](https://github.com/advisories/GHSA-qcgg-j2x8-h9g8) (CVE-2024-56374) | MODERATE | Django has a potential denial-of-service vulnerability in IPv6 validation | introduced 5.1, fixed 5.1.5 | 5.1.5 | 2025-01-14 |
| [GHSA-qcgg-j2x8-h9g8](https://github.com/advisories/GHSA-qcgg-j2x8-h9g8) (CVE-2024-56374) | MODERATE | Django has a potential denial-of-service vulnerability in IPv6 validation | introduced 5.0, fixed 5.0.11 | 5.0.11 | 2025-01-14 |
| [GHSA-qcgg-j2x8-h9g8](https://github.com/advisories/GHSA-qcgg-j2x8-h9g8) (CVE-2024-56374) | MODERATE | Django has a potential denial-of-service vulnerability in IPv6 validation | introduced 4.2, fixed 4.2.18 | 4.2.18 | 2025-01-14 |
| [GHSA-8498-2h75-472j](https://github.com/advisories/GHSA-8498-2h75-472j) (CVE-2024-53907) | MODERATE | Django denial-of-service in django.utils.html.strip_tags() | introduced 5.1, fixed 5.1.4 | 5.1.4 | 2024-12-06 |
| [GHSA-8498-2h75-472j](https://github.com/advisories/GHSA-8498-2h75-472j) (CVE-2024-53907) | MODERATE | Django denial-of-service in django.utils.html.strip_tags() | introduced 5.0, fixed 5.0.10 | 5.0.10 | 2024-12-06 |
| [GHSA-8498-2h75-472j](https://github.com/advisories/GHSA-8498-2h75-472j) (CVE-2024-53907) | MODERATE | Django denial-of-service in django.utils.html.strip_tags() | introduced 4.2, fixed 4.2.17 | 4.2.17 | 2024-12-06 |
| [GHSA-m9g8-fxxm-xg86](https://github.com/advisories/GHSA-m9g8-fxxm-xg86) (CVE-2024-53908) | HIGH | Django SQL injection in HasKey(lhs, rhs) on Oracle | introduced 5.1, fixed 5.1.4 | 5.1.4 | 2024-12-06 |
| [GHSA-m9g8-fxxm-xg86](https://github.com/advisories/GHSA-m9g8-fxxm-xg86) (CVE-2024-53908) | HIGH | Django SQL injection in HasKey(lhs, rhs) on Oracle | introduced 5.0, fixed 5.0.10 | 5.0.10 | 2024-12-06 |
| [GHSA-m9g8-fxxm-xg86](https://github.com/advisories/GHSA-m9g8-fxxm-xg86) (CVE-2024-53908) | HIGH | Django SQL injection in HasKey(lhs, rhs) on Oracle | introduced 4.2, fixed 4.2.17 | 4.2.17 | 2024-12-06 |
| [GHSA-4894-5vqc-6r2r](https://github.com/advisories/GHSA-4894-5vqc-6r2r) (CVE-2013-4249) | MODERATE | Django cross-site scripting (XSS) vulnerability in the AdminURLFieldWidget widget | introduced 1.5, fixed 1.5.2 | 1.5.2 | 2022-05-17 |
| [GHSA-6c3j-c64m-qhgq](https://github.com/advisories/GHSA-6c3j-c64m-qhgq) (CVE-2019-11358) | MODERATE | XSS in jQuery as used in Drupal, Backdrop CMS, and other products | introduced 2.0a1, fixed 2.1.9 | 2.1.9 | 2019-04-26 |
| [GHSA-6c3j-c64m-qhgq](https://github.com/advisories/GHSA-6c3j-c64m-qhgq) (CVE-2019-11358) | MODERATE | XSS in jQuery as used in Drupal, Backdrop CMS, and other products | introduced 2.2a1, fixed 2.2.2 | 2.2.2 | 2019-04-26 |
