---
id: "ghsa-package-pypi-pyjwt-ddc36774"
title: "PyJWT"
aliases:
  - "PyPI/PyJWT"
  - "PyJWT (PyPI)"
  - "pkg:pypi/PyJWT"
ghsaPackage:
  ecosystem: "PyPI"
  name: "PyJWT"
  advisories: 13
  moderate: 6
  high: 5
  critical: 1
  low: 1
  latest: "2026-10-05"
---

# PyJWT

Security advisories reviewed by GitHub for the PyPI package PyJWT: 13 advisories (1 critical, 5 high, 6 moderate, 1 low), most recently published 2026-10-05. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=PyJWT>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-x33g-cr3x-6449](https://github.com/advisories/GHSA-x33g-cr3x-6449) (CVE-2026-102275) | MODERATE | PyJWT accepts inconsistent OKP x/d JWKs, causing public/private key identity confusion | introduced 2.1.0, fixed 2.15.0 | 2.15.0 | 2026-10-05 |
| [GHSA-gvp8-978c-rx2q](https://github.com/advisories/GHSA-gvp8-978c-rx2q) (CVE-2026-103001) | MODERATE | PyJWT.decode() reintroduces options-dict mutation, enabling silent claim-verification bypass on dict reuse | introduced 2.11.0, last_affected 2.13.0 |  | 2026-09-30 |
| [GHSA-42vr-xj54-vc7v](https://github.com/advisories/GHSA-42vr-xj54-vc7v) (CVE-2026-101918) | MODERATE | PyJWT: Unauthenticated RecursionError DoS in pre-verification payload parse (PyJWKClient.get_signing_key_from_jwt / verify_signature=False) | introduced 2.0.0a1, fixed 2.15.0 | 2.15.0 | 2026-09-30 |
| [GHSA-9j54-fg26-wv3r](https://github.com/advisories/GHSA-9j54-fg26-wv3r) (CVE-2026-102266) | HIGH | PyJWT: PyJWK accepts empty HMAC keys, bypassing PyJWT's empty-key validation | introduced 2.13.0, fixed 2.14.0 | 2.14.0 | 2026-09-29 |
| [GHSA-hxm8-2xgr-2p9m](https://github.com/advisories/GHSA-hxm8-2xgr-2p9m) (CVE-2026-102269) | MODERATE | PyJWT: Non-canonical signature segments enable raw-token revocation bypass | introduced 0, fixed 2.14.0 | 2.14.0 | 2026-09-29 |
| [GHSA-ffc3-869f-jxw9](https://github.com/advisories/GHSA-ffc3-869f-jxw9) (CVE-2026-102268) | CRITICAL | PyJWT: Asymmetric-PEM detection bypass: whitespace/line-ending-mutated public keys skip the HS/asymmetric confusion guard | introduced 0, fixed 2.14.0 | 2.14.0 | 2026-09-29 |
| [GHSA-w2cx-738m-mc7w](https://github.com/advisories/GHSA-w2cx-738m-mc7w) (CVE-2026-102273) | HIGH | PyJWT accepts public JWK containers as HMAC secrets | introduced 2.13.0, fixed 2.14.0; versions 2.13.0 | 2.14.0 | 2026-09-29 |
| [GHSA-9v7f-9g4p-ffgj](https://github.com/advisories/GHSA-9v7f-9g4p-ffgj) (CVE-2026-102267) | HIGH | PyJWT: PyJWKClient follows redirects when fetching JWKS | introduced 0, fixed 2.14.0 | 2.14.0 | 2026-09-29 |
| [GHSA-r6x4-923q-g947](https://github.com/advisories/GHSA-r6x4-923q-g947) (CVE-2026-102272) | HIGH | PyJWT BOM Bypass | introduced 2.13.0, fixed 2.14.0; versions 2.13.0 | 2.14.0 | 2026-09-29 |
| [GHSA-w6j9-cwv2-h6wq](https://github.com/advisories/GHSA-w6j9-cwv2-h6wq) (CVE-2026-102274) | MODERATE | PyJWT: Malformed RSA JWK aborts parsing of an entire JWK Set | introduced 2.9.0, fixed 2.14.0 | 2.14.0 | 2026-09-29 |
| [GHSA-993g-76c3-p5m4](https://github.com/advisories/GHSA-993g-76c3-p5m4) (CVE-2026-48522) | MODERATE | PyJWKClient: missing scheme allowlist enables CVE-2024-21643-class SSRF + token forgery via file://, ftp://, data: schemes | introduced 2.0.0, fixed 2.13.0 | 2.13.0 | 2026-06-15 |
| [GHSA-752w-5fwx-jx9f](https://github.com/advisories/GHSA-752w-5fwx-jx9f) (CVE-2026-32597) | HIGH | PyJWT accepts unknown \`crit\` header extensions | introduced 0, fixed 2.12.0 | 2.12.0 | 2026-03-13 |
| [GHSA-75c5-xw7c-p5pm](https://github.com/advisories/GHSA-75c5-xw7c-p5pm) (CVE-2024-53861) | LOW | PyJWT Issuer field partial matches allowed | introduced 2.10.0, fixed 2.10.1; versions 2.10.0 | 2.10.1 | 2024-12-02 |
