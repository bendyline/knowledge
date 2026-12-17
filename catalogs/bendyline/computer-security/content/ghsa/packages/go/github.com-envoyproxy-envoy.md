---
id: "ghsa-package-go-github.com-envoyproxy-envoy"
title: "github.com/envoyproxy/envoy"
aliases:
  - "Go/github.com/envoyproxy/envoy"
  - "github.com/envoyproxy/envoy (Go)"
  - "pkg:golang/github.com/envoyproxy/envoy"
  - "envoy"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/envoyproxy/envoy"
  advisories: 37
  moderate: 26
  high: 6
  low: 4
  critical: 1
  latest: "2026-03-10"
---

# github.com/envoyproxy/envoy

Security advisories reviewed by GitHub for the Go package github.com/envoyproxy/envoy: 37 advisories (1 critical, 6 high, 26 moderate, 4 low), most recently published 2026-03-10. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fenvoyproxy%2Fenvoy>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-c23c-rp3m-vpg3](https://github.com/advisories/GHSA-c23c-rp3m-vpg3) (CVE-2026-26330) | MODERATE | Envoy's global rate limit may crash when the response phase limit is enabled and the response phase request is failed directly | versions 1.37.0 |  | 2026-03-10 |
| [GHSA-c23c-rp3m-vpg3](https://github.com/advisories/GHSA-c23c-rp3m-vpg3) (CVE-2026-26330) | MODERATE | Envoy's global rate limit may crash when the response phase limit is enabled and the response phase request is failed directly | introduced 1.36.0, last_affected 1.36.4 |  | 2026-03-10 |
| [GHSA-84xm-r438-86px](https://github.com/advisories/GHSA-84xm-r438-86px) (CVE-2026-26311) | MODERATE | Envoy: HTTP - filter chain execution on reset streams causing UAF crash | versions 1.37.0 |  | 2026-03-10 |
| [GHSA-84xm-r438-86px](https://github.com/advisories/GHSA-84xm-r438-86px) (CVE-2026-26311) | MODERATE | Envoy: HTTP - filter chain execution on reset streams causing UAF crash | introduced 1.36.0, last_affected 1.36.4 |  | 2026-03-10 |
| [GHSA-84xm-r438-86px](https://github.com/advisories/GHSA-84xm-r438-86px) (CVE-2026-26311) | MODERATE | Envoy: HTTP - filter chain execution on reset streams causing UAF crash | introduced 1.35.0, last_affected 1.35.8 |  | 2026-03-10 |
| [GHSA-84xm-r438-86px](https://github.com/advisories/GHSA-84xm-r438-86px) (CVE-2026-26311) | MODERATE | Envoy: HTTP - filter chain execution on reset streams causing UAF crash | introduced 0, last_affected 1.34.12 |  | 2026-03-10 |
| [GHSA-56cj-wgg3-x943](https://github.com/advisories/GHSA-56cj-wgg3-x943) (CVE-2026-26309) | MODERATE | Envoy affected by off-by-one write in JsonEscaper:\:escapeString() | versions 1.37.0 |  | 2026-03-10 |
| [GHSA-56cj-wgg3-x943](https://github.com/advisories/GHSA-56cj-wgg3-x943) (CVE-2026-26309) | MODERATE | Envoy affected by off-by-one write in JsonEscaper:\:escapeString() | introduced 1.36.0, last_affected 1.36.4 |  | 2026-03-10 |
| [GHSA-56cj-wgg3-x943](https://github.com/advisories/GHSA-56cj-wgg3-x943) (CVE-2026-26309) | MODERATE | Envoy affected by off-by-one write in JsonEscaper:\:escapeString() | introduced 1.35.0, last_affected 1.35.8 |  | 2026-03-10 |
| [GHSA-56cj-wgg3-x943](https://github.com/advisories/GHSA-56cj-wgg3-x943) (CVE-2026-26309) | MODERATE | Envoy affected by off-by-one write in JsonEscaper:\:escapeString() | introduced 0, last_affected 1.34.12 |  | 2026-03-10 |
| [GHSA-ghc4-35x6-crw5](https://github.com/advisories/GHSA-ghc4-35x6-crw5) (CVE-2026-26308) | HIGH | Envoy has RBAC Header Validation Bypass via Multi-Value Header Concatenation | introduced 1.37.0, fixed 1.37.1; versions 1.37.0 | 1.37.1 | 2026-03-10 |
| [GHSA-ghc4-35x6-crw5](https://github.com/advisories/GHSA-ghc4-35x6-crw5) (CVE-2026-26308) | HIGH | Envoy has RBAC Header Validation Bypass via Multi-Value Header Concatenation | introduced 1.36.0, fixed 1.36.5 | 1.36.5 | 2026-03-10 |
| [GHSA-ghc4-35x6-crw5](https://github.com/advisories/GHSA-ghc4-35x6-crw5) (CVE-2026-26308) | HIGH | Envoy has RBAC Header Validation Bypass via Multi-Value Header Concatenation | introduced 1.35.0, fixed 1.35.9 | 1.35.9 | 2026-03-10 |
| [GHSA-ghc4-35x6-crw5](https://github.com/advisories/GHSA-ghc4-35x6-crw5) (CVE-2026-26308) | HIGH | Envoy has RBAC Header Validation Bypass via Multi-Value Header Concatenation | introduced 0, fixed 1.34.13 | 1.34.13 | 2026-03-10 |
| [GHSA-3cw6-2j68-868p](https://github.com/advisories/GHSA-3cw6-2j68-868p) (CVE-2026-26310) | MODERATE | Envoy vulnerable to crash for scoped ip address during DNS | versions 1.37.0 |  | 2026-03-10 |
| [GHSA-3cw6-2j68-868p](https://github.com/advisories/GHSA-3cw6-2j68-868p) (CVE-2026-26310) | MODERATE | Envoy vulnerable to crash for scoped ip address during DNS | introduced 1.36.0, last_affected 1.36.4 |  | 2026-03-10 |
| [GHSA-3cw6-2j68-868p](https://github.com/advisories/GHSA-3cw6-2j68-868p) (CVE-2026-26310) | MODERATE | Envoy vulnerable to crash for scoped ip address during DNS | introduced 1.35.0, last_affected 1.35.8 |  | 2026-03-10 |
| [GHSA-3cw6-2j68-868p](https://github.com/advisories/GHSA-3cw6-2j68-868p) (CVE-2026-26310) | MODERATE | Envoy vulnerable to crash for scoped ip address during DNS | introduced 0, last_affected 1.34.12 |  | 2026-03-10 |
| [GHSA-rwjg-c3h2-f57p](https://github.com/advisories/GHSA-rwjg-c3h2-f57p) (CVE-2025-66220) | MODERATE | Envoy's TLS certificate matcher for \`match_typed_subject_alt_names\` may incorrectly treat certificates containing an embedded null byte | introduced 1.36.0, fixed 1.36.3 | 1.36.3 | 2025-12-05 |
| [GHSA-rwjg-c3h2-f57p](https://github.com/advisories/GHSA-rwjg-c3h2-f57p) (CVE-2025-66220) | MODERATE | Envoy's TLS certificate matcher for \`match_typed_subject_alt_names\` may incorrectly treat certificates containing an embedded null byte | introduced 1.35.0, fixed 1.35.7 | 1.35.7 | 2025-12-05 |
| [GHSA-rwjg-c3h2-f57p](https://github.com/advisories/GHSA-rwjg-c3h2-f57p) (CVE-2025-66220) | MODERATE | Envoy's TLS certificate matcher for \`match_typed_subject_alt_names\` may incorrectly treat certificates containing an embedded null byte | introduced 1.34.0, fixed 1.34.11 | 1.34.11 | 2025-12-05 |
| [GHSA-rwjg-c3h2-f57p](https://github.com/advisories/GHSA-rwjg-c3h2-f57p) (CVE-2025-66220) | MODERATE | Envoy's TLS certificate matcher for \`match_typed_subject_alt_names\` may incorrectly treat certificates containing an embedded null byte | introduced 0, fixed 1.33.13 | 1.33.13 | 2025-12-05 |
| [GHSA-rj35-4m94-77jh](https://github.com/advisories/GHSA-rj35-4m94-77jh) (CVE-2025-64763) | LOW | Envoy forwards early CONNECT data in TCP proxy mode | introduced 1.36.0, fixed 1.36.3 | 1.36.3 | 2025-12-05 |
| [GHSA-rj35-4m94-77jh](https://github.com/advisories/GHSA-rj35-4m94-77jh) (CVE-2025-64763) | LOW | Envoy forwards early CONNECT data in TCP proxy mode | introduced 1.35.0, fixed 1.35.7 | 1.35.7 | 2025-12-05 |
| [GHSA-rj35-4m94-77jh](https://github.com/advisories/GHSA-rj35-4m94-77jh) (CVE-2025-64763) | LOW | Envoy forwards early CONNECT data in TCP proxy mode | introduced 1.34.0, fixed 1.34.11 | 1.34.11 | 2025-12-05 |
| [GHSA-rj35-4m94-77jh](https://github.com/advisories/GHSA-rj35-4m94-77jh) (CVE-2025-64763) | LOW | Envoy forwards early CONNECT data in TCP proxy mode | introduced 0, fixed 1.33.13 | 1.33.13 | 2025-12-05 |
| [GHSA-mp85-7mrq-r866](https://github.com/advisories/GHSA-mp85-7mrq-r866) (CVE-2025-64527) | MODERATE | Envoy crashes when JWT authentication is configured with the remote JWKS fetching | introduced 1.36.0, fixed 1.36.3 | 1.36.3 | 2025-12-05 |
| [GHSA-mp85-7mrq-r866](https://github.com/advisories/GHSA-mp85-7mrq-r866) (CVE-2025-64527) | MODERATE | Envoy crashes when JWT authentication is configured with the remote JWKS fetching | introduced 1.35.0, fixed 1.35.7 | 1.35.7 | 2025-12-05 |
| [GHSA-mp85-7mrq-r866](https://github.com/advisories/GHSA-mp85-7mrq-r866) (CVE-2025-64527) | MODERATE | Envoy crashes when JWT authentication is configured with the remote JWKS fetching | introduced 1.34.0, fixed 1.34.11 | 1.34.11 | 2025-12-05 |
| [GHSA-mp85-7mrq-r866](https://github.com/advisories/GHSA-mp85-7mrq-r866) (CVE-2025-64527) | MODERATE | Envoy crashes when JWT authentication is configured with the remote JWKS fetching | introduced 0, fixed 1.33.13 | 1.33.13 | 2025-12-05 |
| [GHSA-g9vw-6pvx-7gmw](https://github.com/advisories/GHSA-g9vw-6pvx-7gmw) (CVE-2025-54588) | HIGH | Envoy: Race condition in Dynamic Forward Proxy leads to use-after-free and segmentation faults | introduced 1.35.0, fixed 1.35.1; versions 1.35.0 | 1.35.1 | 2025-09-15 |
| [GHSA-g9vw-6pvx-7gmw](https://github.com/advisories/GHSA-g9vw-6pvx-7gmw) (CVE-2025-54588) | HIGH | Envoy: Race condition in Dynamic Forward Proxy leads to use-after-free and segmentation faults | introduced 1.34.0, fixed 1.34.5 | 1.34.5 | 2025-09-15 |
| [GHSA-cf3q-gqg7-3fm9](https://github.com/advisories/GHSA-cf3q-gqg7-3fm9) (CVE-2025-30157) | MODERATE | Envoy crashes when HTTP ext_proc processes local replies | introduced 0, fixed 1.30.10 | 1.30.10 | 2025-03-21 |
| [GHSA-cf3q-gqg7-3fm9](https://github.com/advisories/GHSA-cf3q-gqg7-3fm9) (CVE-2025-30157) | MODERATE | Envoy crashes when HTTP ext_proc processes local replies | introduced 1.31.0, fixed 1.31.6 | 1.31.6 | 2025-03-21 |
| [GHSA-cf3q-gqg7-3fm9](https://github.com/advisories/GHSA-cf3q-gqg7-3fm9) (CVE-2025-30157) | MODERATE | Envoy crashes when HTTP ext_proc processes local replies | introduced 1.32.0, fixed 1.32.4 | 1.32.4 | 2025-03-21 |
| [GHSA-cf3q-gqg7-3fm9](https://github.com/advisories/GHSA-cf3q-gqg7-3fm9) (CVE-2025-30157) | MODERATE | Envoy crashes when HTTP ext_proc processes local replies | introduced 1.33.0, fixed 1.33.1 | 1.33.1 | 2025-03-21 |
| [GHSA-2wmf-p7f8-w42h](https://github.com/advisories/GHSA-2wmf-p7f8-w42h) (CVE-2019-9901) | CRITICAL | EnvoyProxy Envoy Missing HTTP URL path normalization | introduced 0, fixed 1.9.1 | 1.9.1 | 2022-05-24 |
