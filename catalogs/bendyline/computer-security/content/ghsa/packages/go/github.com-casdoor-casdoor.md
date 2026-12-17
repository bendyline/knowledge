---
id: "ghsa-package-go-github.com-casdoor-casdoor"
title: "github.com/casdoor/casdoor"
aliases:
  - "Go/github.com/casdoor/casdoor"
  - "github.com/casdoor/casdoor (Go)"
  - "pkg:golang/github.com/casdoor/casdoor"
  - "casdoor"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/casdoor/casdoor"
  advisories: 20
  critical: 6
  moderate: 7
  high: 5
  low: 2
  latest: "2026-05-28"
---

# github.com/casdoor/casdoor

Security advisories reviewed by GitHub for the Go package github.com/casdoor/casdoor: 20 advisories (6 critical, 5 high, 7 moderate, 2 low), most recently published 2026-05-28. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fcasdoor%2Fcasdoor>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-339w-3hqm-9pjc](https://github.com/advisories/GHSA-339w-3hqm-9pjc) (CVE-2026-9097) | CRITICAL | Casdoor doesn't verify that a JWT used for token exchange is still active | introduced 0, last_affected 1.1000.1-0.20260321120606-239e8bd69487 |  | 2026-05-28 |
| [GHSA-3w4h-g9f5-j84p](https://github.com/advisories/GHSA-3w4h-g9f5-j84p) (CVE-2026-9093) | CRITICAL | Casdoor does not validate the AudienceRestriction element in SAML assertions | introduced 0, last_affected 1.1000.1-0.20260321120606-239e8bd69487 |  | 2026-05-28 |
| [GHSA-c9w5-qp6m-m395](https://github.com/advisories/GHSA-c9w5-qp6m-m395) (CVE-2026-9094) | CRITICAL | Casdoor: GetTokenExchangeToken bypass through lack of cross-organization JWT signature check | introduced 0, fixed 2.387.0 | 2.387.0 | 2026-05-28 |
| [GHSA-fwgq-j9r9-qjgr](https://github.com/advisories/GHSA-fwgq-j9r9-qjgr) (CVE-2026-9090) | CRITICAL | Casdoor has an authentication bypass | introduced 0, last_affected 1.1000.1-0.20260321120606-239e8bd69487 |  | 2026-05-28 |
| [GHSA-gv4m-v8c8-hr3g](https://github.com/advisories/GHSA-gv4m-v8c8-hr3g) (CVE-2026-9091) | MODERATE | Casdoor allows users to bypass configured MFA requirements | introduced 0, last_affected 1.1000.1-0.20260321120606-239e8bd69487 |  | 2026-05-28 |
| [GHSA-mfvp-7p3v-x9mh](https://github.com/advisories/GHSA-mfvp-7p3v-x9mh) (CVE-2026-9098) | CRITICAL | Casdoor SAML callback handler accepts any well-formed SAMLResponse sent to /api/acs without verifying that it corresponds to an AuthnRequest | introduced 0, last_affected 1.1000.1-0.20260321120606-239e8bd69487 |  | 2026-05-28 |
| [GHSA-rgq2-93gj-ffxg](https://github.com/advisories/GHSA-rgq2-93gj-ffxg) (CVE-2026-9096) | HIGH | Casdoor doesn't enforce SAML assertion time bounds | introduced 0, last_affected 1.1000.1-0.20260321120606-239e8bd69487 |  | 2026-05-28 |
| [GHSA-rmxx-v9rj-vpvg](https://github.com/advisories/GHSA-rmxx-v9rj-vpvg) (CVE-2026-6815) | MODERATE | Casdoor: Arbitrary file write possible through Local File System storage provider | introduced 0, last_affected 1.1000.0 |  | 2026-05-11 |
| [GHSA-p8c7-hjc4-gwf8](https://github.com/advisories/GHSA-p8c7-hjc4-gwf8) (CVE-2026-5469) | MODERATE | Casdoor vulnerable to SSRF via crafted Webhook URL | introduced 0, last_affected 1.1000.0 |  | 2026-04-03 |
| [GHSA-w799-7525-rpr6](https://github.com/advisories/GHSA-w799-7525-rpr6) (CVE-2026-5468) | LOW | Casdoor vulnerable to Stored XSS via Application formCss / formSideHtml | introduced 0, last_affected 1.1000.0 |  | 2026-04-03 |
| [GHSA-mj24-pqx2-6788](https://github.com/advisories/GHSA-mj24-pqx2-6788) (CVE-2026-5467) | LOW | Casdoor vulnerable to Open Redirect | introduced 0, last_affected 1.1000.0 |  | 2026-04-03 |
| [GHSA-5m9m-j5p7-m7f9](https://github.com/advisories/GHSA-5m9m-j5p7-m7f9) (CVE-2025-61524) | HIGH | Casdoor is vulnerable to Improper Authorization | introduced 0, fixed 2.63.0 | 2.63.0 | 2025-10-08 |
| [GHSA-8w8f-h4cm-c4pg](https://github.com/advisories/GHSA-8w8f-h4cm-c4pg) (CVE-2025-4210) | MODERATE | Casdoor SCIM User Creation Endpoint scim.go HandleScim authorization in github.com/casdoor/casdoor | introduced 0, fixed 1.812.0 | 1.812.0 | 2025-05-02 |
| [GHSA-gv2p-4mvg-g32h](https://github.com/advisories/GHSA-gv2p-4mvg-g32h) (CVE-2024-41658) | MODERATE | Casdoor has reflected XSS in QrCodePage.js (GHSL-2024-036) | introduced 0, last_affected 1.577.0 |  | 2024-08-22 |
| [GHSA-mchx-7j67-8mcf](https://github.com/advisories/GHSA-mchx-7j67-8mcf) (CVE-2024-41657) | HIGH | Casdoor CORS misconfiguration (GHSL-2024-035) | introduced 0, last_affected 1.557.0 |  | 2024-08-22 |
| [GHSA-67fw-w8f2-88wp](https://github.com/advisories/GHSA-67fw-w8f2-88wp) (CVE-2024-41264) | MODERATE | casdoor's use of\`ssh.InsecureIgnoreHostKey()\` disables host key verification | introduced 1.541.0, last_affected 1.636.0 |  | 2024-08-01 |
| [GHSA-rwcp-qrwg-56cg](https://github.com/advisories/GHSA-rwcp-qrwg-56cg) (CVE-2023-34927) | MODERATE | Casdoor Cross-Site Request Forgery vulnerability | introduced 0, last_affected 1.331.0 |  | 2023-06-22 |
| [GHSA-f93f-55c2-8c89](https://github.com/advisories/GHSA-f93f-55c2-8c89) (CVE-2022-44942) | HIGH | Casdoor arbitrary file deletion vulnerability via uploadFile function | introduced 0, fixed 1.126.1 | 1.126.1 | 2022-12-07 |
| [GHSA-9vm3-r8gq-cr6x](https://github.com/advisories/GHSA-9vm3-r8gq-cr6x) (CVE-2022-38638) | CRITICAL | Casdoor arbitrary file write vulnerability | introduced 0, fixed 1.103.1 | 1.103.1 | 2022-09-10 |
| [GHSA-m358-g4rp-533r](https://github.com/advisories/GHSA-m358-g4rp-533r) (CVE-2022-24124) | HIGH | SQL Injection in Casdoor | introduced 0, fixed 1.13.1 | 1.13.1 | 2022-02-01 |
