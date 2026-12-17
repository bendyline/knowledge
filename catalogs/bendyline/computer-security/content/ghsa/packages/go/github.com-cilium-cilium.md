---
id: "ghsa-package-go-github.com-cilium-cilium"
title: "github.com/cilium/cilium"
aliases:
  - "Go/github.com/cilium/cilium"
  - "github.com/cilium/cilium (Go)"
  - "pkg:golang/github.com/cilium/cilium"
  - "cilium"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/cilium/cilium"
  advisories: 96
  moderate: 57
  critical: 3
  high: 22
  low: 14
  latest: "2026-09-24"
---

# github.com/cilium/cilium

Security advisories reviewed by GitHub for the Go package github.com/cilium/cilium: 96 advisories (3 critical, 22 high, 57 moderate, 14 low), most recently published 2026-09-24. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fcilium%2Fcilium>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-w7c2-w76w-5hmj](https://github.com/advisories/GHSA-w7c2-w76w-5hmj) (CVE-2026-56742) | MODERATE | Cilium: Namespaced HTTPRoutes can redirect traffic to other namespaces | introduced 0, fixed 1.17.17 | 1.17.17 | 2026-09-24 |
| [GHSA-w7c2-w76w-5hmj](https://github.com/advisories/GHSA-w7c2-w76w-5hmj) (CVE-2026-56742) | MODERATE | Cilium: Namespaced HTTPRoutes can redirect traffic to other namespaces | introduced 1.19.0, fixed 1.19.5 | 1.19.5 | 2026-09-24 |
| [GHSA-fm8w-2m5w-9j7r](https://github.com/advisories/GHSA-fm8w-2m5w-9j7r) (CVE-2026-56743) | MODERATE | Cilium may unexpectedly allow ingress traffic from the local namespace when a Kubernetes NetworkPolicy is configured with an ipBlock match | introduced 1.19.0, fixed 1.19.5 | 1.19.5 | 2026-09-03 |
| [GHSA-q6h5-q3q6-f87x](https://github.com/advisories/GHSA-q6h5-q3q6-f87x) (CVE-2026-53935) | MODERATE | CiliumLocalRedirectPolicy addressMatcher allows cross-namespace service traffic hijacking and can break service translation | introduced 1.19.0, fixed 1.19.4 | 1.19.4 | 2026-07-06 |
| [GHSA-q6h5-q3q6-f87x](https://github.com/advisories/GHSA-q6h5-q3q6-f87x) (CVE-2026-53935) | MODERATE | CiliumLocalRedirectPolicy addressMatcher allows cross-namespace service traffic hijacking and can break service translation | introduced 1.18.2, fixed 1.18.10 | 1.18.10 | 2026-07-06 |
| [GHSA-q6h5-q3q6-f87x](https://github.com/advisories/GHSA-q6h5-q3q6-f87x) (CVE-2026-53935) | MODERATE | CiliumLocalRedirectPolicy addressMatcher allows cross-namespace service traffic hijacking and can break service translation | introduced 0, fixed 1.17.16 | 1.17.16 | 2026-07-06 |
| [GHSA-3fcv-jvfp-m4q9](https://github.com/advisories/GHSA-3fcv-jvfp-m4q9) (CVE-2026-49445) | CRITICAL | Cilium vulnerable to sensitive information disclosure and cluster disruption via local Envoy admin socket access | introduced 1.19.0, fixed 1.19.2 | 1.19.2 | 2026-07-06 |
| [GHSA-3fcv-jvfp-m4q9](https://github.com/advisories/GHSA-3fcv-jvfp-m4q9) (CVE-2026-49445) | CRITICAL | Cilium vulnerable to sensitive information disclosure and cluster disruption via local Envoy admin socket access | introduced 1.18.0, fixed 1.18.8 | 1.18.8 | 2026-07-06 |
| [GHSA-3fcv-jvfp-m4q9](https://github.com/advisories/GHSA-3fcv-jvfp-m4q9) (CVE-2026-49445) | CRITICAL | Cilium vulnerable to sensitive information disclosure and cluster disruption via local Envoy admin socket access | introduced 0, fixed 1.17.14 | 1.17.14 | 2026-07-06 |
| [GHSA-gj49-89wh-h4gj](https://github.com/advisories/GHSA-gj49-89wh-h4gj) (CVE-2026-41520) | HIGH | Cillium exposes sensitive information included in the cilium-bugtool debug archive | introduced 0, fixed 1.17.15 | 1.17.15 | 2026-04-25 |
| [GHSA-gj49-89wh-h4gj](https://github.com/advisories/GHSA-gj49-89wh-h4gj) (CVE-2026-41520) | HIGH | Cillium exposes sensitive information included in the cilium-bugtool debug archive | introduced 1.18.0, fixed 1.18.9 | 1.18.9 | 2026-04-25 |
| [GHSA-gj49-89wh-h4gj](https://github.com/advisories/GHSA-gj49-89wh-h4gj) (CVE-2026-41520) | HIGH | Cillium exposes sensitive information included in the cilium-bugtool debug archive | introduced 1.19.0, fixed 1.19.3 | 1.19.3 | 2026-04-25 |
| [GHSA-hxv8-4j4r-cqgv](https://github.com/advisories/GHSA-hxv8-4j4r-cqgv) (CVE-2026-33726) | MODERATE | Cilium L7 proxy may bypass Kubernetes NetworkPolicy for same-node traffic | introduced 0, fixed 1.17.14 | 1.17.14 | 2026-03-26 |
| [GHSA-hxv8-4j4r-cqgv](https://github.com/advisories/GHSA-hxv8-4j4r-cqgv) (CVE-2026-33726) | MODERATE | Cilium L7 proxy may bypass Kubernetes NetworkPolicy for same-node traffic | introduced 1.18.0, fixed 1.18.8 | 1.18.8 | 2026-03-26 |
| [GHSA-hxv8-4j4r-cqgv](https://github.com/advisories/GHSA-hxv8-4j4r-cqgv) (CVE-2026-33726) | MODERATE | Cilium L7 proxy may bypass Kubernetes NetworkPolicy for same-node traffic | introduced 1.19.0, fixed 1.19.2 | 1.19.2 | 2026-03-26 |
| [GHSA-5r23-prx4-mqg3](https://github.com/advisories/GHSA-5r23-prx4-mqg3) (CVE-2026-26963) | MODERATE | Cilium may not enforce host firewall policies when Native Routing, WireGuard and Node Encryption are enabled | introduced 1.18.0, fixed 1.18.6 | 1.18.6 | 2026-02-19 |
| [GHSA-38pp-6gcp-rqvm](https://github.com/advisories/GHSA-38pp-6gcp-rqvm) (CVE-2025-64715) | MODERATE | Cilium with misconfigured toGroups in policies can lead to unrestricted egress traffic | introduced 1.18.0, fixed 1.18.4 | 1.18.4 | 2025-12-01 |
| [GHSA-38pp-6gcp-rqvm](https://github.com/advisories/GHSA-38pp-6gcp-rqvm) (CVE-2025-64715) | MODERATE | Cilium with misconfigured toGroups in policies can lead to unrestricted egress traffic | introduced 1.17.0, fixed 1.17.10 | 1.17.10 | 2025-12-01 |
| [GHSA-38pp-6gcp-rqvm](https://github.com/advisories/GHSA-38pp-6gcp-rqvm) (CVE-2025-64715) | MODERATE | Cilium with misconfigured toGroups in policies can lead to unrestricted egress traffic | introduced 0, fixed 1.16.17 | 1.16.17 | 2025-12-01 |
| [GHSA-5vxx-c285-pcq4](https://github.com/advisories/GHSA-5vxx-c285-pcq4) (CVE-2025-32793) | MODERATE | In Cilium, packets from terminating endpoints may not be encrypted in Wireguard-enabled clusters | introduced 1.13.0, fixed 1.15.16 | 1.15.16 | 2025-04-21 |
| [GHSA-5vxx-c285-pcq4](https://github.com/advisories/GHSA-5vxx-c285-pcq4) (CVE-2025-32793) | MODERATE | In Cilium, packets from terminating endpoints may not be encrypted in Wireguard-enabled clusters | introduced 1.16.0, fixed 1.16.9 | 1.16.9 | 2025-04-21 |
| [GHSA-5vxx-c285-pcq4](https://github.com/advisories/GHSA-5vxx-c285-pcq4) (CVE-2025-32793) | MODERATE | In Cilium, packets from terminating endpoints may not be encrypted in Wireguard-enabled clusters | introduced 1.17.0, fixed 1.17.3 | 1.17.3 | 2025-04-21 |
| [GHSA-c6pf-2v8j-96mc](https://github.com/advisories/GHSA-c6pf-2v8j-96mc) (CVE-2025-30163) | LOW | Cilium node based network policies may incorrectly allow workload traffic | introduced 1.16.0, fixed 1.16.8 | 1.16.8 | 2025-03-24 |
| [GHSA-c6pf-2v8j-96mc](https://github.com/advisories/GHSA-c6pf-2v8j-96mc) (CVE-2025-30163) | LOW | Cilium node based network policies may incorrectly allow workload traffic | introduced 1.17.0, fixed 1.17.2 | 1.17.2 | 2025-03-24 |
| [GHSA-24qp-4xx8-3jvj](https://github.com/advisories/GHSA-24qp-4xx8-3jvj) (CVE-2025-30162) | LOW | Cilium East-west traffic not subject to egress policy enforcement for requests via Gateway API load balancers | introduced 1.16.0, fixed 1.16.8 | 1.16.8 | 2025-03-24 |
| [GHSA-24qp-4xx8-3jvj](https://github.com/advisories/GHSA-24qp-4xx8-3jvj) (CVE-2025-30162) | LOW | Cilium East-west traffic not subject to egress policy enforcement for requests via Gateway API load balancers | introduced 1.17.0, fixed 1.17.2 | 1.17.2 | 2025-03-24 |
| [GHSA-24qp-4xx8-3jvj](https://github.com/advisories/GHSA-24qp-4xx8-3jvj) (CVE-2025-30162) | LOW | Cilium East-west traffic not subject to egress policy enforcement for requests via Gateway API load balancers | introduced 1.15.0, fixed 1.15.15 | 1.15.15 | 2025-03-24 |
| [GHSA-h78m-j95m-5356](https://github.com/advisories/GHSA-h78m-j95m-5356) (CVE-2025-23047) | MODERATE | Cilium has an information leakage via insecure default Hubble UI CORS header | introduced 1.14.0, fixed 1.14.19 | 1.14.19 | 2025-01-22 |
| [GHSA-h78m-j95m-5356](https://github.com/advisories/GHSA-h78m-j95m-5356) (CVE-2025-23047) | MODERATE | Cilium has an information leakage via insecure default Hubble UI CORS header | introduced 1.15.0, fixed 1.15.13 | 1.15.13 | 2025-01-22 |
| [GHSA-h78m-j95m-5356](https://github.com/advisories/GHSA-h78m-j95m-5356) (CVE-2025-23047) | MODERATE | Cilium has an information leakage via insecure default Hubble UI CORS header | introduced 1.16.0, fixed 1.16.6 | 1.16.6 | 2025-01-22 |
| [GHSA-9m5p-c77c-f9j7](https://github.com/advisories/GHSA-9m5p-c77c-f9j7) (CVE-2025-23028) | MODERATE | DoS in Cilium agent DNS proxy from crafted DNS responses | introduced 1.14.0, fixed 1.14.18 | 1.14.18 | 2025-01-22 |
| [GHSA-9m5p-c77c-f9j7](https://github.com/advisories/GHSA-9m5p-c77c-f9j7) (CVE-2025-23028) | MODERATE | DoS in Cilium agent DNS proxy from crafted DNS responses | introduced 1.15.0, fixed 1.15.12 | 1.15.12 | 2025-01-22 |
| [GHSA-9m5p-c77c-f9j7](https://github.com/advisories/GHSA-9m5p-c77c-f9j7) (CVE-2025-23028) | MODERATE | DoS in Cilium agent DNS proxy from crafted DNS responses | introduced 1.16.0, fixed 1.16.5 | 1.16.5 | 2025-01-22 |
| [GHSA-xg58-75qf-9r67](https://github.com/advisories/GHSA-xg58-75qf-9r67) (CVE-2024-52529) | MODERATE | Cilium's Layer 7 policy enforcement may not occur in policies with wildcarded port ranges | introduced 1.16.0, fixed 1.16.4 | 1.16.4 | 2024-11-25 |
| [GHSA-3wwx-63fv-pfq6](https://github.com/advisories/GHSA-3wwx-63fv-pfq6) (CVE-2024-47825) | MODERATE | Cilium's CIDR deny policies may not take effect when a more narrow CIDR allow is present | introduced 1.15.0, fixed 1.15.10 | 1.15.10 | 2024-10-21 |
| [GHSA-3wwx-63fv-pfq6](https://github.com/advisories/GHSA-3wwx-63fv-pfq6) (CVE-2024-47825) | MODERATE | Cilium's CIDR deny policies may not take effect when a more narrow CIDR allow is present | introduced 1.14.0, fixed 1.14.16 | 1.14.16 | 2024-10-21 |
| [GHSA-vwf8-q6fw-4wcm](https://github.com/advisories/GHSA-vwf8-q6fw-4wcm) (CVE-2024-42486) | MODERATE | Cilium leaks information via incorrect ReferenceGrant update logic in Gateway API | introduced 1.16.0, fixed 1.16.1; versions 1.16.0 | 1.16.1 | 2024-08-16 |
| [GHSA-vwf8-q6fw-4wcm](https://github.com/advisories/GHSA-vwf8-q6fw-4wcm) (CVE-2024-42486) | MODERATE | Cilium leaks information via incorrect ReferenceGrant update logic in Gateway API | introduced 1.15.0, fixed 1.15.8 | 1.15.8 | 2024-08-16 |
| [GHSA-qcm3-7879-xcww](https://github.com/advisories/GHSA-qcm3-7879-xcww) (CVE-2024-42487) | MODERATE | Gateway API route matching order contradicts specification | introduced 1.16.0, fixed 1.16.1; versions 1.16.0 | 1.16.1 | 2024-08-15 |
| [GHSA-qcm3-7879-xcww](https://github.com/advisories/GHSA-qcm3-7879-xcww) (CVE-2024-42487) | MODERATE | Gateway API route matching order contradicts specification | introduced 1.15.0, fixed 1.15.8 | 1.15.8 | 2024-08-15 |
| [GHSA-q7w8-72mr-vpgw](https://github.com/advisories/GHSA-q7w8-72mr-vpgw) (CVE-2024-42488) | MODERATE | Policy bypass for Host Firewall policy due to race condition in Cilium agent | introduced 0, fixed 1.14.14 | 1.14.14 | 2024-08-15 |
| [GHSA-q7w8-72mr-vpgw](https://github.com/advisories/GHSA-q7w8-72mr-vpgw) (CVE-2024-42488) | MODERATE | Policy bypass for Host Firewall policy due to race condition in Cilium agent | introduced 1.15.0, fixed 1.15.8 | 1.15.8 | 2024-08-15 |
| [GHSA-wh78-7948-358j](https://github.com/advisories/GHSA-wh78-7948-358j) (CVE-2024-37307) | HIGH | Cilium leaks sensitive information in cilium-bugtool | introduced 1.13.0, fixed 1.13.17 | 1.13.17 | 2024-06-13 |
| [GHSA-wh78-7948-358j](https://github.com/advisories/GHSA-wh78-7948-358j) (CVE-2024-37307) | HIGH | Cilium leaks sensitive information in cilium-bugtool | introduced 1.14.0, fixed 1.14.12 | 1.14.12 | 2024-06-13 |
| [GHSA-wh78-7948-358j](https://github.com/advisories/GHSA-wh78-7948-358j) (CVE-2024-37307) | HIGH | Cilium leaks sensitive information in cilium-bugtool | introduced 1.15.0, fixed 1.15.6 | 1.15.6 | 2024-06-13 |
| [GHSA-pwqm-x5x6-5586](https://github.com/advisories/GHSA-pwqm-x5x6-5586) (CVE-2024-28860) | HIGH | Cilium has insecure IPsec transport encryption | introduced 1.4.0, fixed 1.13.14 | 1.13.14 | 2024-03-28 |
| [GHSA-pwqm-x5x6-5586](https://github.com/advisories/GHSA-pwqm-x5x6-5586) (CVE-2024-28860) | HIGH | Cilium has insecure IPsec transport encryption | introduced 1.14.0, fixed 1.14.9 | 1.14.9 | 2024-03-28 |
| [GHSA-pwqm-x5x6-5586](https://github.com/advisories/GHSA-pwqm-x5x6-5586) (CVE-2024-28860) | HIGH | Cilium has insecure IPsec transport encryption | introduced 1.15.0, fixed 1.15.3 | 1.15.3 | 2024-03-28 |
| [GHSA-v6q2-4qr3-5cw6](https://github.com/advisories/GHSA-v6q2-4qr3-5cw6) (CVE-2024-28250) | MODERATE | Unencrypted traffic between nodes when using WireGuard and L7 policies | introduced 1.14.0, fixed 1.14.8 | 1.14.8 | 2024-03-18 |
| [GHSA-v6q2-4qr3-5cw6](https://github.com/advisories/GHSA-v6q2-4qr3-5cw6) (CVE-2024-28250) | MODERATE | Unencrypted traffic between nodes when using WireGuard and L7 policies | introduced 1.15.0, fixed 1.15.2 | 1.15.2 | 2024-03-18 |
| [GHSA-j89h-qrvr-xc36](https://github.com/advisories/GHSA-j89h-qrvr-xc36) (CVE-2024-28249) | MODERATE | Unencrypted traffic between nodes when using IPsec and L7 policies | introduced 0, fixed 1.13.13 | 1.13.13 | 2024-03-18 |
| [GHSA-j89h-qrvr-xc36](https://github.com/advisories/GHSA-j89h-qrvr-xc36) (CVE-2024-28249) | MODERATE | Unencrypted traffic between nodes when using IPsec and L7 policies | introduced 1.14.0, fixed 1.14.8 | 1.14.8 | 2024-03-18 |
| [GHSA-j89h-qrvr-xc36](https://github.com/advisories/GHSA-j89h-qrvr-xc36) (CVE-2024-28249) | MODERATE | Unencrypted traffic between nodes when using IPsec and L7 policies | introduced 1.15.0, fixed 1.15.2 | 1.15.2 | 2024-03-18 |
| [GHSA-68mj-9pjq-mc85](https://github.com/advisories/GHSA-68mj-9pjq-mc85) (CVE-2024-28248) | HIGH | Intermittent HTTP policy bypass | introduced 1.13.9, fixed 1.13.13 | 1.13.13 | 2024-03-18 |
| [GHSA-68mj-9pjq-mc85](https://github.com/advisories/GHSA-68mj-9pjq-mc85) (CVE-2024-28248) | HIGH | Intermittent HTTP policy bypass | introduced 1.14.0, fixed 1.14.8 | 1.14.8 | 2024-03-18 |
| [GHSA-68mj-9pjq-mc85](https://github.com/advisories/GHSA-68mj-9pjq-mc85) (CVE-2024-28248) | HIGH | Intermittent HTTP policy bypass | introduced 1.15.0, fixed 1.15.2 | 1.15.2 | 2024-03-18 |
| [GHSA-x989-52fc-4vr4](https://github.com/advisories/GHSA-x989-52fc-4vr4) (CVE-2024-25631) | MODERATE | Unencrypted traffic between pods when using Wireguard and an external kvstore | introduced 1.14.0, fixed 1.14.7 | 1.14.7 | 2024-02-20 |
| [GHSA-7496-fgv9-xw82](https://github.com/advisories/GHSA-7496-fgv9-xw82) (CVE-2024-25630) | MODERATE | Unencrypted ingress/health traffic when using Wireguard transparent encryption | introduced 1.14.0, fixed 1.14.7 | 1.14.7 | 2024-02-20 |
| [GHSA-4xp2-w642-7mcx](https://github.com/advisories/GHSA-4xp2-w642-7mcx) (CVE-2023-41333) | MODERATE | Cilium vulnerable to bypass of namespace restrictions in CiliumNetworkPolicy | introduced 1.14.0, fixed 1.14.2 | 1.14.2 | 2023-09-27 |
| [GHSA-4xp2-w642-7mcx](https://github.com/advisories/GHSA-4xp2-w642-7mcx) (CVE-2023-41333) | MODERATE | Cilium vulnerable to bypass of namespace restrictions in CiliumNetworkPolicy | introduced 1.13.0, fixed 1.13.7 | 1.13.7 | 2023-09-27 |
| [GHSA-4xp2-w642-7mcx](https://github.com/advisories/GHSA-4xp2-w642-7mcx) (CVE-2023-41333) | MODERATE | Cilium vulnerable to bypass of namespace restrictions in CiliumNetworkPolicy | introduced 0, fixed 1.12.14 | 1.12.14 | 2023-09-27 |
| [GHSA-24m5-r6hv-ccgp](https://github.com/advisories/GHSA-24m5-r6hv-ccgp) (CVE-2023-41332) | LOW | Specific Cilium configurations vulnerable to DoS via Kubernetes annotations | introduced 1.14.0, fixed 1.14.2 | 1.14.2 | 2023-09-27 |
| [GHSA-24m5-r6hv-ccgp](https://github.com/advisories/GHSA-24m5-r6hv-ccgp) (CVE-2023-41332) | LOW | Specific Cilium configurations vulnerable to DoS via Kubernetes annotations | introduced 0, fixed 1.12.14 | 1.12.14 | 2023-09-27 |
| [GHSA-24m5-r6hv-ccgp](https://github.com/advisories/GHSA-24m5-r6hv-ccgp) (CVE-2023-41332) | LOW | Specific Cilium configurations vulnerable to DoS via Kubernetes annotations | introduced 1.13.0, fixed 1.13.7 | 1.13.7 | 2023-09-27 |
| [GHSA-gj2r-phwg-6rww](https://github.com/advisories/GHSA-gj2r-phwg-6rww) (CVE-2023-39347) | MODERATE | Kubernetes users may update Pod labels to bypass network policy | introduced 1.13.0, fixed 1.13.7 | 1.13.7 | 2023-09-26 |
| [GHSA-gj2r-phwg-6rww](https://github.com/advisories/GHSA-gj2r-phwg-6rww) (CVE-2023-39347) | MODERATE | Kubernetes users may update Pod labels to bypass network policy | introduced 1.14.0, fixed 1.14.2 | 1.14.2 | 2023-09-26 |
| [GHSA-gj2r-phwg-6rww](https://github.com/advisories/GHSA-gj2r-phwg-6rww) (CVE-2023-39347) | MODERATE | Kubernetes users may update Pod labels to bypass network policy | introduced 0, fixed 1.12.14 | 1.12.14 | 2023-09-26 |
| [GHSA-r7wr-4w5q-55m6](https://github.com/advisories/GHSA-r7wr-4w5q-55m6) (CVE-2023-34242) | LOW | Cilium vulnerable to information leakage via incorrect ReferenceGrant handling | introduced 1.13.0, fixed 1.13.4 | 1.13.4 | 2023-06-16 |
| [GHSA-2h44-x2wx-49f4](https://github.com/advisories/GHSA-2h44-x2wx-49f4) (CVE-2023-30851) | MODERATE | Potential HTTP policy bypass when using header rules in Cilium | introduced 0, fixed 1.11.16 | 1.11.16 | 2023-05-22 |
| [GHSA-2h44-x2wx-49f4](https://github.com/advisories/GHSA-2h44-x2wx-49f4) (CVE-2023-30851) | MODERATE | Potential HTTP policy bypass when using header rules in Cilium | introduced 1.12.0, fixed 1.12.9 | 1.12.9 | 2023-05-22 |
| [GHSA-2h44-x2wx-49f4](https://github.com/advisories/GHSA-2h44-x2wx-49f4) (CVE-2023-30851) | MODERATE | Potential HTTP policy bypass when using header rules in Cilium | introduced 1.13.0, fixed 1.13.2 | 1.13.2 | 2023-05-22 |
| [GHSA-pg5p-wwp8-97g8](https://github.com/advisories/GHSA-pg5p-wwp8-97g8) (CVE-2023-29002) | HIGH | Debug mode leaks confidential data in Cilium | introduced 1.7.0, last_affected 1.10.0 |  | 2023-04-19 |
| [GHSA-pg5p-wwp8-97g8](https://github.com/advisories/GHSA-pg5p-wwp8-97g8) (CVE-2023-29002) | HIGH | Debug mode leaks confidential data in Cilium | introduced 1.11.0, fixed 1.11.16 | 1.11.16 | 2023-04-19 |
| [GHSA-pg5p-wwp8-97g8](https://github.com/advisories/GHSA-pg5p-wwp8-97g8) (CVE-2023-29002) | HIGH | Debug mode leaks confidential data in Cilium | introduced 1.12.0, fixed 1.12.9 | 1.12.9 | 2023-04-19 |
| [GHSA-pg5p-wwp8-97g8](https://github.com/advisories/GHSA-pg5p-wwp8-97g8) (CVE-2023-29002) | HIGH | Debug mode leaks confidential data in Cilium | introduced 1.13.0, fixed 1.13.2 | 1.13.2 | 2023-04-19 |
| [GHSA-r5x6-w42p-jhpp](https://github.com/advisories/GHSA-r5x6-w42p-jhpp) (CVE-2023-27595) | MODERATE | Cilium eBPF filters may be temporarily removed during agent restart | introduced 1.13.0, fixed 1.13.1 | 1.13.1 | 2023-03-17 |
| [GHSA-8fg8-jh2h-f2hc](https://github.com/advisories/GHSA-8fg8-jh2h-f2hc) (CVE-2023-27594) | MODERATE | Potential network policy bypass when routing IPv6 traffic | introduced 0, fixed 1.11.15 | 1.11.15 | 2023-03-17 |
| [GHSA-8fg8-jh2h-f2hc](https://github.com/advisories/GHSA-8fg8-jh2h-f2hc) (CVE-2023-27594) | MODERATE | Potential network policy bypass when routing IPv6 traffic | introduced 1.12.0, fixed 1.12.8 | 1.12.8 | 2023-03-17 |
| [GHSA-8fg8-jh2h-f2hc](https://github.com/advisories/GHSA-8fg8-jh2h-f2hc) (CVE-2023-27594) | MODERATE | Potential network policy bypass when routing IPv6 traffic | introduced 1.13.0, fixed 1.13.1 | 1.13.1 | 2023-03-17 |
| [GHSA-4hc4-pgfx-3mrx](https://github.com/advisories/GHSA-4hc4-pgfx-3mrx) (CVE-2023-27593) | MODERATE | cilium-agent container can access the host via \`hostPath\` mount | introduced 0, fixed 1.11.15 | 1.11.15 | 2023-03-17 |
| [GHSA-4hc4-pgfx-3mrx](https://github.com/advisories/GHSA-4hc4-pgfx-3mrx) (CVE-2023-27593) | MODERATE | cilium-agent container can access the host via \`hostPath\` mount | introduced 1.12.0, fixed 1.12.8 | 1.12.8 | 2023-03-17 |
| [GHSA-4hc4-pgfx-3mrx](https://github.com/advisories/GHSA-4hc4-pgfx-3mrx) (CVE-2023-27593) | MODERATE | cilium-agent container can access the host via \`hostPath\` mount | introduced 1.13.0, fixed 1.13.1 | 1.13.1 | 2023-03-17 |
| [GHSA-pfhr-pccp-hwmh](https://github.com/advisories/GHSA-pfhr-pccp-hwmh) | MODERATE | Network Policies & (Clusterwide) Cilium Network Policies with namespace label selectors may unexpectedly select pods with maliciously crafted labels | introduced 0, fixed 1.10.14 | 1.10.14 | 2022-08-30 |
| [GHSA-pfhr-pccp-hwmh](https://github.com/advisories/GHSA-pfhr-pccp-hwmh) | MODERATE | Network Policies & (Clusterwide) Cilium Network Policies with namespace label selectors may unexpectedly select pods with maliciously crafted labels | introduced 1.11.0, fixed 1.11.8 | 1.11.8 | 2022-08-30 |
| [GHSA-pfhr-pccp-hwmh](https://github.com/advisories/GHSA-pfhr-pccp-hwmh) | MODERATE | Network Policies & (Clusterwide) Cilium Network Policies with namespace label selectors may unexpectedly select pods with maliciously crafted labels | introduced 1.12.0, fixed 1.12.1; versions 1.12.0 | 1.12.1 | 2022-08-30 |
| [GHSA-wc5v-r48v-g4vh](https://github.com/advisories/GHSA-wc5v-r48v-g4vh) | LOW | Cilium host policy bypass in endpoint-routes mode with dual-stack | introduced 0, fixed 1.10.13 | 1.10.13 | 2022-07-15 |
| [GHSA-wc5v-r48v-g4vh](https://github.com/advisories/GHSA-wc5v-r48v-g4vh) | LOW | Cilium host policy bypass in endpoint-routes mode with dual-stack | introduced 1.11.0, fixed 1.11.7 | 1.11.7 | 2022-07-15 |
| [GHSA-fmrf-gvjp-5j5g](https://github.com/advisories/GHSA-fmrf-gvjp-5j5g) (CVE-2022-29179) | HIGH | Improper Privilege Management in Cilium | introduced 1.11.0, fixed 1.11.5 | 1.11.5 | 2022-05-24 |
| [GHSA-fmrf-gvjp-5j5g](https://github.com/advisories/GHSA-fmrf-gvjp-5j5g) (CVE-2022-29179) | HIGH | Improper Privilege Management in Cilium | introduced 1.10.0, fixed 1.10.11 | 1.10.11 | 2022-05-24 |
| [GHSA-fmrf-gvjp-5j5g](https://github.com/advisories/GHSA-fmrf-gvjp-5j5g) (CVE-2022-29179) | HIGH | Improper Privilege Management in Cilium | introduced 0, fixed 1.9.16 | 1.9.16 | 2022-05-24 |
| [GHSA-6p8v-8cq8-v2r3](https://github.com/advisories/GHSA-6p8v-8cq8-v2r3) (CVE-2022-29178) | HIGH | Access to Unix domain socket can lead to privileges escalation in Cilium | introduced 1.11.0, fixed 1.11.5 | 1.11.5 | 2022-05-24 |
| [GHSA-6p8v-8cq8-v2r3](https://github.com/advisories/GHSA-6p8v-8cq8-v2r3) (CVE-2022-29178) | HIGH | Access to Unix domain socket can lead to privileges escalation in Cilium | introduced 1.10.0, fixed 1.10.11 | 1.10.11 | 2022-05-24 |
| [GHSA-6p8v-8cq8-v2r3](https://github.com/advisories/GHSA-6p8v-8cq8-v2r3) (CVE-2022-29178) | HIGH | Access to Unix domain socket can lead to privileges escalation in Cilium | introduced 0, fixed 1.9.16 | 1.9.16 | 2022-05-24 |
| [GHSA-c66w-hq56-4q97](https://github.com/advisories/GHSA-c66w-hq56-4q97) | LOW | Network policy may be bypassed by some ICMP Echo Requests | introduced 1.7.8, fixed 1.7.15 | 1.7.15 | 2021-05-21 |
| [GHSA-c66w-hq56-4q97](https://github.com/advisories/GHSA-c66w-hq56-4q97) | LOW | Network policy may be bypassed by some ICMP Echo Requests | introduced 1.8.3, fixed 1.8.8 | 1.8.8 | 2021-05-21 |
| [GHSA-c66w-hq56-4q97](https://github.com/advisories/GHSA-c66w-hq56-4q97) | LOW | Network policy may be bypassed by some ICMP Echo Requests | introduced 1.9.0, fixed 1.9.5 | 1.9.5 | 2021-05-21 |
