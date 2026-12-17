---
id: "ghsa-package-go-istio.io-istio"
title: "istio.io/istio"
aliases:
  - "Go/istio.io/istio"
  - "istio.io/istio (Go)"
  - "pkg:golang/istio.io/istio"
  - "istio"
ghsaPackage:
  ecosystem: "Go"
  name: "istio.io/istio"
  advisories: 39
  high: 23
  moderate: 16
  latest: "2026-12-04"
---

# istio.io/istio

Security advisories reviewed by GitHub for the Go package istio.io/istio: 39 advisories (23 high, 16 moderate), most recently published 2026-12-04. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=istio.io%2Fistio>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-jjv7-h974-mjch](../../2026/12/GHSA-jjv7-h974-mjch.md) (CVE-2026-145366) | HIGH | Istio: Workload identity impersonation via a mis-encoded SAN when using an external certificate signer | introduced 0.0.0-20260112152740-3af7534ca9a9, fixed 0.0.0-20261202212950-4c5fb90c6cb8 | 0.0.0-20261202212950-4c5fb90c6cb8 | 2026-12-04 |
| [GHSA-2crx-44xc-8wq7](https://github.com/advisories/GHSA-2crx-44xc-8wq7) (CVE-2026-145367) | MODERATE | Istio: ztunnel does not enforce AuthorizationPolicy trust domain restrictions | introduced 0.0.0-20260112152740-3af7534ca9a9, fixed 0.0.0-20261202191158-a07a301441fc | 0.0.0-20261202191158-a07a301441fc | 2026-12-04 |
| [GHSA-g435-phf9-7g5m](../../2026/12/GHSA-g435-phf9-7g5m.md) (CVE-2026-145371) | HIGH | Istio: istiod crash (DoS) via an endpointless DNS ServiceEntry attached to a waypoint | introduced 0.0.0-20260112152740-3af7534ca9a9, fixed 0.0.0-20261203004151-e22a6713da06 | 0.0.0-20261203004151-e22a6713da06 | 2026-12-04 |
| [GHSA-r567-vfff-9c27](../../2026/12/GHSA-r567-vfff-9c27.md) (CVE-2026-145368) | HIGH | Istio: istiod crash (DoS) on an xDS NACK for an unsubscribed resource type | introduced 0.0.0-20260112152740-3af7534ca9a9, fixed 0.0.0-20261203004201-f36614deb086 | 0.0.0-20261203004201-f36614deb086 | 2026-12-04 |
| [GHSA-vwc3-94w5-r373](../../2026/12/GHSA-vwc3-94w5-r373.md) (CVE-2026-145372) | HIGH | istiod crash-loop (DoS) via the gateway-name pod label when Gateway API is disabled | introduced 0.0.0-20260112152740-3af7534ca9a9, fixed 0.0.0-20261203004201-f36614deb086 | 0.0.0-20261203004201-f36614deb086 | 2026-12-04 |
| [GHSA-94hp-7c48-x2x3](https://github.com/advisories/GHSA-94hp-7c48-x2x3) (CVE-2026-145369) | MODERATE | Istio Gateway can bypass strict gateway merging via internal annotations | introduced 0.0.0-20260112152740-3af7534ca9a9, fixed 0.0.0-20261202224500-02f27003a69d | 0.0.0-20261202224500-02f27003a69d | 2026-12-04 |
| [GHSA-7vw6-2xxx-fch6](../../2026/12/GHSA-7vw6-2xxx-fch6.md) (CVE-2026-145370) | HIGH | Istio: Control-plane DoS via unbounded JWKS fetch in \`RequestAuthentication\` | introduced 0.0.0-20260112152740-3af7534ca9a9, fixed 0.0.0-20261202224451-323fcd3afbb9 | 0.0.0-20261202224451-323fcd3afbb9 | 2026-12-04 |
| [GHSA-9gqj-583v-mpqp](https://github.com/advisories/GHSA-9gqj-583v-mpqp) (CVE-2026-145239) | MODERATE | Istio: AuthorizationPolicy ipBlocks, notIpBlocks and source.ip not enforced on waypoints and sidecar HBONE inbound | introduced 0.0.0-20260112152740-3af7534ca9a9, fixed 0.0.0-20261104183325-d9fa8b0cb2f6 | 0.0.0-20261104183325-d9fa8b0cb2f6 | 2026-12-04 |
| [GHSA-7m6f-j3gp-2r53](https://github.com/advisories/GHSA-7m6f-j3gp-2r53) (CVE-2026-145236) | MODERATE | Istio: AuthorizationPolicy conditions on request.headers\[\:authority\] are bypassed by changing the host case | introduced 0.0.0-20260112152740-3af7534ca9a9, fixed 0.0.0-20261107225437-4f9c89717ca8 | 0.0.0-20261107225437-4f9c89717ca8 | 2026-12-04 |
| [GHSA-cxwg-46mx-q8hf](../../2026/12/GHSA-cxwg-46mx-q8hf.md) (CVE-2026-145240) | HIGH | Istio: Sidecar TPROXY mode: mTLS/AuthorizationPolicy bypass via stale conntrack entry | introduced 0.0.0-20260112152740-3af7534ca9a9, fixed 0.0.0-20261107053927-dd6f272a9f0d | 0.0.0-20261107053927-dd6f272a9f0d | 2026-12-04 |
| [GHSA-635j-qv98-9275](../../2026/12/GHSA-635j-qv98-9275.md) (CVE-2026-145238) | HIGH | Istio: istiod crash (DoS) via istio.io/debug XDS request with a malformed resource name | introduced 0.0.0-20260112152740-3af7534ca9a9, fixed 0.0.0-20261106204328-1c37c1e13cf2 | 0.0.0-20261106204328-1c37c1e13cf2 | 2026-12-04 |
| [GHSA-rr2c-p22p-6r9r](../../2026/12/GHSA-rr2c-p22p-6r9r.md) (CVE-2026-145364) | HIGH | Istio: Ambient mode mTLS bypass via PeerAuthentication bug | introduced 0.0.0-20260112152740-3af7534ca9a9, fixed 0.0.0-20261106211527-30de921835cb | 0.0.0-20261106211527-30de921835cb | 2026-12-04 |
| [GHSA-8jw7-82jp-wr2c](https://github.com/advisories/GHSA-8jw7-82jp-wr2c) (CVE-2026-144421) | MODERATE | Istio: istiod crash via AuthorizationPolicy with empty to or from entry in ambient mode | introduced 0.0.0-20260112152740-3af7534ca9a9, fixed 0.0.0-20261107225427-1556b352b64d | 0.0.0-20261107225427-1556b352b64d | 2026-12-04 |
| [GHSA-gf6w-6mxv-5fj4](https://github.com/advisories/GHSA-gf6w-6mxv-5fj4) (CVE-2026-145237) | MODERATE | Istio: Cross-cluster secret disclosure via spoofed CLUSTER_ID in multicluster istiod | introduced 0.0.0-20260112152740-3af7534ca9a9, fixed 0.0.0-20261107225448-c8e9b6aa7312 | 0.0.0-20261107225448-c8e9b6aa7312 | 2026-12-04 |
| [GHSA-w44g-8m76-8gc5](../../2026/12/GHSA-w44g-8m76-8gc5.md) (CVE-2026-144419) | HIGH | Istio: AuthorizationPolicy method rules are bypassed over HTTP/2 by changing the method case | introduced 0.0.0-20251015190908-65bd03319f07, fixed 0.0.0-20261020195841-fd5cd63c869d | 0.0.0-20261020195841-fd5cd63c869d | 2026-12-04 |
| [GHSA-7p2q-4xvg-vxc6](../../2026/12/GHSA-7p2q-4xvg-vxc6.md) (CVE-2026-144420) | HIGH | Istio: istiod crash (DoS) when a ServiceEntry claims an IP-addressed waypoint's address | introduced 0.0.0-20251015190908-65bd03319f07, fixed 0.0.0-20261019151659-6b4910717df4 | 0.0.0-20261019151659-6b4910717df4 | 2026-12-04 |
| [GHSA-qm8v-g4f9-qhjx](https://github.com/advisories/GHSA-qm8v-g4f9-qhjx) (CVE-2026-144418) | MODERATE | Istio: BackendTLSPolicy fails open to plaintext on sidecars when its CA reference is unresolved | introduced 0.0.0-20251015190908-65bd03319f07, fixed 0.0.0-20260916131226-4b210ceabf41 | 0.0.0-20260916131226-4b210ceabf41 | 2026-12-04 |
| [GHSA-fgw5-hp8f-xfhc](https://github.com/advisories/GHSA-fgw5-hp8f-xfhc) (CVE-2026-41413) | MODERATE | Istio: SSRF via RequestAuthentication jwksUri | introduced 0, fixed 0.0.0-20260410004459-189832a289c1 | 0.0.0-20260410004459-189832a289c1 | 2026-04-16 |
| [GHSA-9gcg-w975-3rjh](https://github.com/advisories/GHSA-9gcg-w975-3rjh) (CVE-2026-39350) | MODERATE | Istio: AuthorizationPolicy serviceAccounts regex injection via unescaped dots | introduced 0.0.0-20241024090207-0bf27d49ba4b, fixed 0.0.0-20260403004500-692e460c342d | 0.0.0-20260403004500-692e460c342d | 2026-04-16 |
| [GHSA-xwx5-5c9g-x68x](https://github.com/advisories/GHSA-xwx5-5c9g-x68x) (CVE-2022-31045) | MODERATE | Ill-formed headers may lead to unexpected behavior in Istio | introduced 0, fixed 1.12.18 | 1.12.18 | 2022-06-10 |
| [GHSA-xwx5-5c9g-x68x](https://github.com/advisories/GHSA-xwx5-5c9g-x68x) (CVE-2022-31045) | MODERATE | Ill-formed headers may lead to unexpected behavior in Istio | introduced 1.13.0, fixed 1.13.5 | 1.13.5 | 2022-06-10 |
| [GHSA-xwx5-5c9g-x68x](https://github.com/advisories/GHSA-xwx5-5c9g-x68x) (CVE-2022-31045) | MODERATE | Ill-formed headers may lead to unexpected behavior in Istio | introduced 1.14.0, fixed 1.14.1 | 1.14.1 | 2022-06-10 |
| [GHSA-vc7h-cmp3-4hw5](https://github.com/advisories/GHSA-vc7h-cmp3-4hw5) (CVE-2019-18817) | HIGH | Istio vulnerable to denial of service | introduced 1.3.0, fixed 1.3.5 | 1.3.5 | 2022-05-24 |
| [GHSA-6q5m-22mq-q2xv](https://github.com/advisories/GHSA-6q5m-22mq-q2xv) (CVE-2021-31920) (withdrawn) | MODERATE | Istio Authorization Bypass Vulnerability | introduced 0, fixed 1.8.6 | 1.8.6 | 2022-05-24 |
| [GHSA-6q5m-22mq-q2xv](https://github.com/advisories/GHSA-6q5m-22mq-q2xv) (CVE-2021-31920) (withdrawn) | MODERATE | Istio Authorization Bypass Vulnerability | introduced 1.9.0, fixed 1.9.5 | 1.9.5 | 2022-05-24 |
| [GHSA-qcvw-82hh-gq38](https://github.com/advisories/GHSA-qcvw-82hh-gq38) (CVE-2019-14993) | HIGH | Istio ReDoS Vulnerability | introduced 0, fixed 1.1.13 | 1.1.13 | 2022-05-24 |
| [GHSA-qcvw-82hh-gq38](https://github.com/advisories/GHSA-qcvw-82hh-gq38) (CVE-2019-14993) | HIGH | Istio ReDoS Vulnerability | introduced 1.2.0, fixed 1.2.4 | 1.2.4 | 2022-05-24 |
| [GHSA-856q-xv3c-7f2f](https://github.com/advisories/GHSA-856q-xv3c-7f2f) (CVE-2022-23635) | HIGH | Unauthenticated control plane denial of service attack in Istio | introduced 1.13.0, fixed 1.13.1; versions 1.13.0 | 1.13.1 | 2022-02-23 |
| [GHSA-856q-xv3c-7f2f](https://github.com/advisories/GHSA-856q-xv3c-7f2f) (CVE-2022-23635) | HIGH | Unauthenticated control plane denial of service attack in Istio | introduced 1.12.0, fixed 1.12.4 | 1.12.4 | 2022-02-23 |
| [GHSA-856q-xv3c-7f2f](https://github.com/advisories/GHSA-856q-xv3c-7f2f) (CVE-2022-23635) | HIGH | Unauthenticated control plane denial of service attack in Istio | introduced 0, fixed 1.11.7 | 1.11.7 | 2022-02-23 |
| [GHSA-6g5f-f5pm-mjrg](https://github.com/advisories/GHSA-6g5f-f5pm-mjrg) (CVE-2019-12243) | HIGH | Istio may not check inbound TCP connections against istio-policy | introduced 1.1.0, fixed 1.1.7 | 1.1.7 | 2022-02-15 |
| [GHSA-82mm-ffjr-h86c](https://github.com/advisories/GHSA-82mm-ffjr-h86c) (CVE-2020-16844) | MODERATE | Authorization bypass in Istio | introduced 1.5.0, fixed 1.5.9 | 1.5.9 | 2022-02-15 |
| [GHSA-82mm-ffjr-h86c](https://github.com/advisories/GHSA-82mm-ffjr-h86c) (CVE-2020-16844) | MODERATE | Authorization bypass in Istio | introduced 1.6.0, fixed 1.6.8 | 1.6.8 | 2022-02-15 |
| [GHSA-hqxw-mm44-gc4r](https://github.com/advisories/GHSA-hqxw-mm44-gc4r) (CVE-2021-39156) | HIGH | Istio Fragments in Path May Lead to Authorization Policy Bypass | introduced 0, fixed 1.9.8 | 1.9.8 | 2021-08-30 |
| [GHSA-hqxw-mm44-gc4r](https://github.com/advisories/GHSA-hqxw-mm44-gc4r) (CVE-2021-39156) | HIGH | Istio Fragments in Path May Lead to Authorization Policy Bypass | introduced 1.10.0, fixed 1.10.4 | 1.10.4 | 2021-08-30 |
| [GHSA-hqxw-mm44-gc4r](https://github.com/advisories/GHSA-hqxw-mm44-gc4r) (CVE-2021-39156) | HIGH | Istio Fragments in Path May Lead to Authorization Policy Bypass | introduced 1.11.0, fixed 1.11.1; versions 1.11.0 | 1.11.1 | 2021-08-30 |
| [GHSA-7774-7vr3-cc8j](https://github.com/advisories/GHSA-7774-7vr3-cc8j) (CVE-2021-39155) | HIGH | Authorization Policy Bypass Due to Case Insensitive Host Comparison | introduced 0, fixed 1.9.8 | 1.9.8 | 2021-08-30 |
| [GHSA-7774-7vr3-cc8j](https://github.com/advisories/GHSA-7774-7vr3-cc8j) (CVE-2021-39155) | HIGH | Authorization Policy Bypass Due to Case Insensitive Host Comparison | introduced 1.10.0, fixed 1.10.4 | 1.10.4 | 2021-08-30 |
| [GHSA-7774-7vr3-cc8j](https://github.com/advisories/GHSA-7774-7vr3-cc8j) (CVE-2021-39155) | HIGH | Authorization Policy Bypass Due to Case Insensitive Host Comparison | introduced 1.11.0, fixed 1.11.1; versions 1.11.0 | 1.11.1 | 2021-08-30 |
