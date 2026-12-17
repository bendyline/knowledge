---
id: "ghsa-package-go-k8s.io-ingress-nginx"
title: "k8s.io/ingress-nginx"
aliases:
  - "Go/k8s.io/ingress-nginx"
  - "k8s.io/ingress-nginx (Go)"
  - "pkg:golang/k8s.io/ingress-nginx"
  - "ingress-nginx"
ghsaPackage:
  ecosystem: "Go"
  name: "k8s.io/ingress-nginx"
  advisories: 26
  high: 15
  moderate: 7
  low: 2
  critical: 2
  latest: "2026-03-20"
---

# k8s.io/ingress-nginx

Security advisories reviewed by GitHub for the Go package k8s.io/ingress-nginx: 26 advisories (2 critical, 15 high, 7 moderate, 2 low), most recently published 2026-03-20. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=k8s.io%2Fingress-nginx>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-f53h-mxv9-cp98](https://github.com/advisories/GHSA-f53h-mxv9-cp98) (CVE-2026-4342) | HIGH | ingress-nginx comment-based nginx configuration injection | introduced 0, fixed 0.0.0-20260319175635-5183b7d86137 | 0.0.0-20260319175635-5183b7d86137 | 2026-03-20 |
| [GHSA-2pf9-vr92-6h3v](https://github.com/advisories/GHSA-2pf9-vr92-6h3v) (CVE-2026-24514) | MODERATE | ingress-nginx vulnerable to Allocation of Resources Without Limits or Throttling | introduced 0, fixed 1.13.7 | 1.13.7 | 2026-02-04 |
| [GHSA-2pf9-vr92-6h3v](https://github.com/advisories/GHSA-2pf9-vr92-6h3v) (CVE-2026-24514) | MODERATE | ingress-nginx vulnerable to Allocation of Resources Without Limits or Throttling | introduced 1.14.0, fixed 1.14.3 | 1.14.3 | 2026-02-04 |
| [GHSA-4g2f-xcph-2335](https://github.com/advisories/GHSA-4g2f-xcph-2335) (CVE-2026-24513) | LOW | ingress-nginx has Improper Check for Unusual or Exceptional Conditions | introduced 0, fixed 1.13.7 | 1.13.7 | 2026-02-04 |
| [GHSA-4g2f-xcph-2335](https://github.com/advisories/GHSA-4g2f-xcph-2335) (CVE-2026-24513) | LOW | ingress-nginx has Improper Check for Unusual or Exceptional Conditions | introduced 1.14.0, fixed 1.14.3 | 1.14.3 | 2026-02-04 |
| [GHSA-9h3p-52vh-959w](https://github.com/advisories/GHSA-9h3p-52vh-959w) (CVE-2026-1580) | HIGH | ingress-nginx's \`nginx.ingress.kubernetes.io/auth-method\` Ingress annotation can be used to inject configuration into nginx | introduced 0, fixed 1.13.7 | 1.13.7 | 2026-02-04 |
| [GHSA-9h3p-52vh-959w](https://github.com/advisories/GHSA-9h3p-52vh-959w) (CVE-2026-1580) | HIGH | ingress-nginx's \`nginx.ingress.kubernetes.io/auth-method\` Ingress annotation can be used to inject configuration into nginx | introduced 1.14.0, fixed 1.14.3 | 1.14.3 | 2026-02-04 |
| [GHSA-jx8c-56mg-h6vp](https://github.com/advisories/GHSA-jx8c-56mg-h6vp) (CVE-2026-24512) | HIGH | ingress-nginx's \`rules.http.paths.path\` Ingress field can be used to inject configuration into nginx | introduced 0, fixed 1.13.7 | 1.13.7 | 2026-02-04 |
| [GHSA-jx8c-56mg-h6vp](https://github.com/advisories/GHSA-jx8c-56mg-h6vp) (CVE-2026-24512) | HIGH | ingress-nginx's \`rules.http.paths.path\` Ingress field can be used to inject configuration into nginx | introduced 1.14.0, fixed 1.14.3 | 1.14.3 | 2026-02-04 |
| [GHSA-242m-6h72-7hgp](https://github.com/advisories/GHSA-242m-6h72-7hgp) (CVE-2025-24513) | MODERATE | ingress-nginx controller - auth secret file path traversal vulnerability | introduced 0, fixed 1.11.5 | 1.11.5 | 2025-03-25 |
| [GHSA-242m-6h72-7hgp](https://github.com/advisories/GHSA-242m-6h72-7hgp) (CVE-2025-24513) | MODERATE | ingress-nginx controller - auth secret file path traversal vulnerability | introduced 1.12.0-beta.0, fixed 1.12.1 | 1.12.1 | 2025-03-25 |
| [GHSA-823x-fv5p-h7hw](https://github.com/advisories/GHSA-823x-fv5p-h7hw) (CVE-2025-1097) | HIGH | ngress-nginx controller - configuration injection via unsanitized auth-tls-match-cn annotation | introduced 0, fixed 1.11.5 | 1.11.5 | 2025-03-25 |
| [GHSA-823x-fv5p-h7hw](https://github.com/advisories/GHSA-823x-fv5p-h7hw) (CVE-2025-1097) | HIGH | ngress-nginx controller - configuration injection via unsanitized auth-tls-match-cn annotation | introduced 1.12.0-beta.0, fixed 1.12.1 | 1.12.1 | 2025-03-25 |
| [GHSA-fwwp-xcxw-39vq](https://github.com/advisories/GHSA-fwwp-xcxw-39vq) (CVE-2025-24514) | HIGH | ingress-nginx controller - configuration injection via unsanitized auth-url annotation | introduced 0, fixed 1.11.5 | 1.11.5 | 2025-03-25 |
| [GHSA-fwwp-xcxw-39vq](https://github.com/advisories/GHSA-fwwp-xcxw-39vq) (CVE-2025-24514) | HIGH | ingress-nginx controller - configuration injection via unsanitized auth-url annotation | introduced 1.12.0-beta.0, fixed 1.12.1 | 1.12.1 | 2025-03-25 |
| [GHSA-mgvx-rpfc-9mpv](https://github.com/advisories/GHSA-mgvx-rpfc-9mpv) (CVE-2025-1974) | CRITICAL | ingress-nginx admission controller RCE escalation | introduced 0, fixed 1.11.5 | 1.11.5 | 2025-03-25 |
| [GHSA-mgvx-rpfc-9mpv](https://github.com/advisories/GHSA-mgvx-rpfc-9mpv) (CVE-2025-1974) | CRITICAL | ingress-nginx admission controller RCE escalation | introduced 1.12.0-beta.0, fixed 1.12.1 | 1.12.1 | 2025-03-25 |
| [GHSA-vg63-w3p9-jc9m](https://github.com/advisories/GHSA-vg63-w3p9-jc9m) (CVE-2025-1098) | HIGH | ingress-nginx controller - configuration injection via unsanitized mirror annotations | introduced 0, fixed 1.11.5 | 1.11.5 | 2025-03-25 |
| [GHSA-vg63-w3p9-jc9m](https://github.com/advisories/GHSA-vg63-w3p9-jc9m) (CVE-2025-1098) | HIGH | ingress-nginx controller - configuration injection via unsanitized mirror annotations | introduced 1.12.0-beta.0, fixed 1.12.1 | 1.12.1 | 2025-03-25 |
| [GHSA-5wj4-wffq-3378](https://github.com/advisories/GHSA-5wj4-wffq-3378) (CVE-2023-5043) | HIGH | Ingress nginx annotation injection causes arbitrary command execution | introduced 0, fixed 1.9.0 | 1.9.0 | 2023-10-25 |
| [GHSA-fp9f-44c2-cw27](https://github.com/advisories/GHSA-fp9f-44c2-cw27) (CVE-2023-5044) | HIGH | Ingress-nginx code injection via nginx.ingress.kubernetes.io/permanent-redirect annotation | introduced 0, fixed 1.9.0 | 1.9.0 | 2023-10-25 |
| [GHSA-gvrm-w2f9-f77q](https://github.com/advisories/GHSA-gvrm-w2f9-f77q) (CVE-2022-4886) | HIGH | Ingress-nginx path sanitization can be bypassed | introduced 0, fixed 1.8.0 | 1.8.0 | 2023-10-25 |
| [GHSA-863x-868h-968x](https://github.com/advisories/GHSA-863x-868h-968x) (CVE-2021-25748) | MODERATE | Ingress-nginx \`path\` sanitization can be bypassed with newline character | introduced 0, fixed 1.2.1 | 1.2.1 | 2023-05-24 |
| [GHSA-hhpm-74pm-hf35](https://github.com/advisories/GHSA-hhpm-74pm-hf35) (CVE-2020-8553) | MODERATE | ingress-nginx component for Kubernetes allows file overwrite | introduced 0, fixed 0.28.0 | 0.28.0 | 2022-05-24 |
| [GHSA-p3x5-5xpx-9phm](https://github.com/advisories/GHSA-p3x5-5xpx-9phm) (CVE-2018-1002104) | MODERATE | Kubernetes ingress exposes sensitive information | introduced 0, fixed 1.5 | 1.5 | 2022-05-24 |
| [GHSA-pvmg-xgmx-9mxh](https://github.com/advisories/GHSA-pvmg-xgmx-9mxh) (CVE-2021-25745) | HIGH | Improper Input Validation in k8s.io/ingress-nginx | introduced 0, fixed 1.2.0 | 1.2.0 | 2022-05-07 |
