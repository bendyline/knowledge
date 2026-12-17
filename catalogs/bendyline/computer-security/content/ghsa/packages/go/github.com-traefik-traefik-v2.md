---
id: "ghsa-package-go-github.com-traefik-traefik-v2"
title: "github.com/traefik/traefik/v2"
aliases:
  - "Go/github.com/traefik/traefik/v2"
  - "github.com/traefik/traefik/v2 (Go)"
  - "pkg:golang/github.com/traefik/traefik/v2"
  - "traefik"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/traefik/traefik/v2"
  advisories: 64
  high: 30
  critical: 4
  moderate: 28
  low: 2
  latest: "2026-11-30"
---

# github.com/traefik/traefik/v2

Security advisories reviewed by GitHub for the Go package github.com/traefik/traefik/v2: 64 advisories (4 critical, 30 high, 28 moderate, 2 low), most recently published 2026-11-30. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Ftraefik%2Ftraefik%2Fv2>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-hrpp-p4fc-wwf8](../../2026/11/GHSA-hrpp-p4fc-wwf8.md) | HIGH | Traefik: ForwardAuth authentication-server connection reuse allows cross-client NTLM/Negotiate impersonation | introduced 0, fixed 2.11.60 | 2.11.60 | 2026-11-30 |
| [GHSA-w4v4-9rw7-5326](https://github.com/advisories/GHSA-w4v4-9rw7-5326) (CVE-2026-88008) | HIGH | Traefik: Inconsistent Interpretation of HTTP Requests ('HTTP Request/Response Smuggling') and Incorrect Authorization | introduced 2.11.26, fixed 2.11.57 | 2.11.57 | 2026-09-10 |
| [GHSA-qqjf-53cj-pwvv](https://github.com/advisories/GHSA-qqjf-53cj-pwvv) (CVE-2026-88007) | CRITICAL | Traefik HTTP/3 Backend NTLM Connection Reuse | introduced 2.11.0, fixed 2.11.57 | 2.11.57 | 2026-09-10 |
| [GHSA-f52w-8j3h-j724](https://github.com/advisories/GHSA-f52w-8j3h-j724) (CVE-2026-88009) | HIGH | Traefik: Rootless HTTP/1 request-target routes as "/" but is forwarded verbatim, bypassing path-scoped routing, middleware guards and access logging | introduced 0, fixed 2.11.57 | 2.11.57 | 2026-09-10 |
| [GHSA-rf44-j88r-hh8c](https://github.com/advisories/GHSA-rf44-j88r-hh8c) (CVE-2026-88011) | MODERATE | Traefik: ForwardAuth identity spoofing via dot-form header alias | introduced 0, fixed 2.11.56 | 2.11.56 | 2026-09-10 |
| [GHSA-7ghq-v6jf-g56c](https://github.com/advisories/GHSA-7ghq-v6jf-g56c) (CVE-2026-88012) | MODERATE | Traefik: respondingTimeouts.readTimeout is not applied to HTTP/3, leaving slow-body uploads unbounded | introduced 2.8.2, fixed 2.11.56 | 2.11.56 | 2026-09-10 |
| [GHSA-x677-9fxg-v5c5](https://github.com/advisories/GHSA-x677-9fxg-v5c5) (CVE-2026-54763) | HIGH | Traefik: Incomplete fix for CVE-2026-33433 + CVE-2026-39858 cross-cohort: headerField underscore-variant identity spoofing in BasicAuth / DigestAuth / ForwardAuth | introduced 0, fixed 2.11.51 | 2.11.51 | 2026-08-06 |
| [GHSA-cxjq-mrr5-89rv](https://github.com/advisories/GHSA-cxjq-mrr5-89rv) (CVE-2026-65600) | CRITICAL | Traefik: Authentication Bypass via Path Traversal in ReplacePathRegex Middleware | introduced 0, fixed 2.11.52 | 2.11.52 | 2026-08-06 |
| [GHSA-62fc-8686-hfmq](https://github.com/advisories/GHSA-62fc-8686-hfmq) (CVE-2026-71325) | MODERATE | Traefik: \`allowCrossNamespace=false\` bypass via \`@kubernetescrd\` TraefikService backendRef | introduced 0, fixed 2.11.54 | 2.11.54 | 2026-08-06 |
| [GHSA-3q9r-p662-5j8m](https://github.com/advisories/GHSA-3q9r-p662-5j8m) (CVE-2026-54764) | MODERATE | Traefik: ForwardAuth middleware leaks X-Forwarded-Port spoofing via untrusted X-Forwarded-Proto when trustForwardHeader=false | introduced 0, fixed 2.11.51 | 2.11.51 | 2026-08-06 |
| [GHSA-3ccp-42pg-hgv6](https://github.com/advisories/GHSA-3ccp-42pg-hgv6) (CVE-2026-71324) | HIGH | Traefik: Cross-user response poisoning via proxied CONNECT on Traefik's shared backend keep-alive pool | introduced 0, fixed 2.11.53 | 2.11.53 | 2026-08-06 |
| [GHSA-rhg6-2vjh-j5qc](https://github.com/advisories/GHSA-rhg6-2vjh-j5qc) (withdrawn) | HIGH | Duplicate Advisory: Traefik: Authentication Bypass via Path Traversal in ReplacePathRegex Middleware | introduced 0, last_affected 2.11.51 |  | 2026-07-22 |
| [GHSA-3g6v-2r68-prfc](https://github.com/advisories/GHSA-3g6v-2r68-prfc) (CVE-2026-54761) | MODERATE | Traefik: Kubernetes Gateway crossProviderNamespaces bypass allows HTTPRoute outside the allowlist to expose internal Traefik services | introduced 0, last_affected 2.11.50 |  | 2026-06-17 |
| [GHSA-9cr8-q42q-g8m7](https://github.com/advisories/GHSA-9cr8-q42q-g8m7) (CVE-2026-53622) | HIGH | Traefik: HTTP/3 mTLS bypass via exact SNI TLSOptions lookup for wildcard and mixed-case hosts | introduced 0, fixed 2.11.51 | 2.11.51 | 2026-06-16 |
| [GHSA-5r4w-85f3-pw66](https://github.com/advisories/GHSA-5r4w-85f3-pw66) (CVE-2026-48491) | HIGH | Traefik: SNICheck ignores wildcard TLSOptions mappings, allowing domain-fronted mTLS bypass | introduced 0, fixed 2.11.48 | 2.11.48 | 2026-06-16 |
| [GHSA-xf64-8mw2-4gr2](https://github.com/advisories/GHSA-xf64-8mw2-4gr2) (CVE-2026-48020) | HIGH | Traefik has a StripPrefix Route-Level Auth Bypass via Path Normalization | introduced 0, fixed 2.11.48 | 2.11.48 | 2026-06-11 |
| [GHSA-96qj-4jj5-wcjc](https://github.com/advisories/GHSA-96qj-4jj5-wcjc) (CVE-2026-44774) | MODERATE | Traefik: Gateway API TraefikService backend accepts rest@internal, allowing unauthorized exposure of the REST provider despite providers.rest.insecure=false | introduced 0, fixed 2.11.46 | 2.11.46 | 2026-05-13 |
| [GHSA-p6hg-qh38-555r](https://github.com/advisories/GHSA-p6hg-qh38-555r) (CVE-2026-41181) | MODERATE | Traefik's errors middleware forwards Authorization and Cookie headers to separate error page service | introduced 0, fixed 2.11.44 | 2.11.44 | 2026-05-04 |
| [GHSA-6x2q-h3cr-8j2h](https://github.com/advisories/GHSA-6x2q-h3cr-8j2h) (CVE-2026-41263) | MODERATE | Traefik: A timing side-channel vulnerability allows for valid username enumeration via BasicAuth middleware | introduced 0, fixed 2.11.43 | 2.11.43 | 2026-04-24 |
| [GHSA-xhjw-95fp-8vgq](https://github.com/advisories/GHSA-xhjw-95fp-8vgq) (CVE-2026-41174) | MODERATE | Traefik Kubernetes CRD allows unauthorized cross-namespace middleware binding | introduced 0, fixed 2.11.43 | 2.11.43 | 2026-04-24 |
| [GHSA-6jwx-7vp4-9847](https://github.com/advisories/GHSA-6jwx-7vp4-9847) (CVE-2026-40912) | HIGH | Traefik has an StripPrefixRegex Middleware Authorization Bypass via Path/RawPath Desync | introduced 0, fixed 2.11.43 | 2.11.43 | 2026-04-24 |
| [GHSA-5m6w-wvh7-57vm](https://github.com/advisories/GHSA-5m6w-wvh7-57vm) (CVE-2026-39858) | HIGH | Traefik: Pre-authentication decision bypass due to forwarded alias spoofing | introduced 0, fixed 2.11.43 | 2.11.43 | 2026-04-24 |
| [GHSA-6384-m2mw-rf54](https://github.com/advisories/GHSA-6384-m2mw-rf54) (CVE-2026-35051) | HIGH | Traefik's ForwardAuth trustForwardHeader=false allows spoofed X-Forwarded-Prefix to bypass authentication | introduced 0, fixed 2.11.43 | 2.11.43 | 2026-04-24 |
| [GHSA-46wh-3698-f2cx](https://github.com/advisories/GHSA-46wh-3698-f2cx) | HIGH | Traefik: Deny Rule Bypass via Unauthenticated Malicious gRPC Requests in gRPC-Go Dependency (CVE-2026-33186) | introduced 0, fixed 2.11.42 | 2.11.42 | 2026-03-29 |
| [GHSA-qr99-7898-vr7c](https://github.com/advisories/GHSA-qr99-7898-vr7c) (CVE-2026-33433) | MODERATE | Traefik Vulnerable to BasicAuth/DigestAuth Identity Spoofing via Non-Canonical headerField | introduced 0, fixed 2.11.42 | 2.11.42 | 2026-03-27 |
| [GHSA-67jx-r9pv-98rj](https://github.com/advisories/GHSA-67jx-r9pv-98rj) (CVE-2026-32695) | MODERATE | Traefik has Knative Ingress Rule Injection that Allows Host Restriction Bypass | introduced 0, last_affected 2.11.42 |  | 2026-03-27 |
| [GHSA-g3hg-j4jv-cwfr](https://github.com/advisories/GHSA-g3hg-j4jv-cwfr) (CVE-2026-32595) | MODERATE | Traefik Affected by BasicAuth Middleware Timing Attack Allows Username Enumeration | introduced 0, fixed 2.11.41 | 2.11.41 | 2026-03-20 |
| [GHSA-wvvq-wgcr-9q48](https://github.com/advisories/GHSA-wvvq-wgcr-9q48) (CVE-2026-32305) | HIGH | Traefik has a Potential mTLS Bypass via Fragmented TLS ClientHello Causing Pre-SNI Sniff Fallback to Default Non-mTLS TLS Config | introduced 0, fixed 2.11.41 | 2.11.41 | 2026-03-20 |
| [GHSA-4hjq-9h5c-252j](https://github.com/advisories/GHSA-4hjq-9h5c-252j) | HIGH | Traefik: HTTP/2 frames can cause a running server to panic | introduced 0, fixed 2.11.40 | 2.11.40 | 2026-03-12 |
| [GHSA-8q2w-wr49-whqj](https://github.com/advisories/GHSA-8q2w-wr49-whqj) (CVE-2026-29777) | MODERATE | Traefik: kubernetes gateway rule injection via unescaped backticks in HTTPRoute match values | introduced 0, last_affected 2.11.40 |  | 2026-03-11 |
| [GHSA-92mv-8f8w-wq52](https://github.com/advisories/GHSA-92mv-8f8w-wq52) (CVE-2026-29054) | HIGH | traefik CVE-2024-45410 fix bypass: lowercase \`Connection\` tokens can delete traefik-managed forwarded identity headers (for example, \`X-Real-Ip\`) | introduced 2.11.9, fixed 2.11.38 | 2.11.38 | 2026-03-04 |
| [GHSA-xw98-5q62-jx94](https://github.com/advisories/GHSA-xw98-5q62-jx94) (CVE-2026-26999) | HIGH | Traefik: tcp router clears read deadlines before tls forwarding, enabling stalled handshakes (Slowloris DOS) | introduced 0, fixed 2.11.38 | 2.11.38 | 2026-03-04 |
| [GHSA-fw45-f5q2-2p4x](https://github.com/advisories/GHSA-fw45-f5q2-2p4x) (CVE-2026-26998) | MODERATE | Traefik has unbounded io.ReadAll on auth server response body that causes OOM DOS | introduced 0, fixed 2.11.38 | 2.11.38 | 2026-03-04 |
| [GHSA-gv8r-9rw9-9697](https://github.com/advisories/GHSA-gv8r-9rw9-9697) | HIGH | Traefik affected by TLS ClientAuth Bypass on HTTP/3 | introduced 0, fixed 2.11.37 | 2.11.37 | 2026-02-20 |
| [GHSA-cwjm-3f7h-9hwq](https://github.com/advisories/GHSA-cwjm-3f7h-9hwq) (CVE-2026-22045) | MODERATE | Traefik's ACME TLS-ALPN fast path lacks timeouts and close on handshake stall | introduced 0, fixed 2.11.35 | 2.11.35 | 2026-01-15 |
| [GHSA-gm3x-23wp-hc2c](https://github.com/advisories/GHSA-gm3x-23wp-hc2c) (CVE-2025-66490) | MODERATE | Path Normalization Bypass in Traefik Router + Middleware Rules | introduced 0, fixed 2.11.32 | 2.11.32 | 2025-12-08 |
| [GHSA-q6gg-9f92-r9wg](https://github.com/advisories/GHSA-q6gg-9f92-r9wg) (CVE-2025-54386) | HIGH | Traefik Client Plugin's Path Traversal Vulnerability Allows Arbitrary File Overwrite and Remote Code Execution | introduced 0, fixed 2.11.28 | 2.11.28 | 2025-08-01 |
| [GHSA-vrch-868g-9jx5](https://github.com/advisories/GHSA-vrch-868g-9jx5) (CVE-2025-47952) | LOW | Traefik allows path traversal using url encoding | introduced 0, fixed 2.11.25 | 2.11.25 | 2025-05-28 |
| [GHSA-6p68-w45g-48j7](https://github.com/advisories/GHSA-6p68-w45g-48j7) (CVE-2025-32431) | HIGH | Traefik has a possible vulnerability with its path matchers | introduced 0, fixed 2.11.23 | 2.11.23 | 2025-04-21 |
| [GHSA-5423-jcjm-2gpv](https://github.com/advisories/GHSA-5423-jcjm-2gpv) | CRITICAL | Traefik affected by Go HTTP Request Smuggling Vulnerability | introduced 0, fixed 2.11.24 | 2.11.24 | 2025-04-18 |
| [GHSA-3wqc-mwfx-672p](https://github.com/advisories/GHSA-3wqc-mwfx-672p) | HIGH | Traefik affected by Go oauth2/jws Improper Validation of Syntactic Correctness of Input vulnerability | introduced 0, fixed 2.11.24 | 2.11.24 | 2025-04-18 |
| [GHSA-hxr6-2p24-hf98](https://github.com/advisories/GHSA-hxr6-2p24-hf98) | MODERATE | Traefik affected by CVE-2024-53259 | introduced 0, fixed 2.11.15 | 2.11.15 | 2024-12-17 |
| [GHSA-h924-8g65-j9wg](https://github.com/advisories/GHSA-h924-8g65-j9wg) (CVE-2024-52003) | MODERATE | Traefik's X-Forwarded-Prefix Header still allows for Open Redirect | introduced 0, fixed 2.11.14 | 2.11.14 | 2024-12-02 |
| [GHSA-62c8-mh53-4cqv](https://github.com/advisories/GHSA-62c8-mh53-4cqv) (CVE-2024-45410) | CRITICAL | HTTP client can manipulate custom HTTP headers that are added by Traefik | introduced 0, fixed 2.11.9 | 2.11.9 | 2024-09-19 |
| [GHSA-gxrv-wf35-62w9](https://github.com/advisories/GHSA-gxrv-wf35-62w9) (CVE-2024-39321) | HIGH | Bypassing IP allow-lists in traefik via HTTP/3 early data requests in QUIC 0-RTT handshakes | introduced 0, fixed 2.11.6 | 2.11.6 | 2024-07-05 |
| [GHSA-rvj4-q8q5-8grf](https://github.com/advisories/GHSA-rvj4-q8q5-8grf) | MODERATE | ACME DNS: Azure Identity Libraries Elevation of Privilege Vulnerability | introduced 0, fixed 2.11.5 | 2.11.5 | 2024-06-20 |
| [GHSA-7jmw-8259-q9jx](https://github.com/advisories/GHSA-7jmw-8259-q9jx) | MODERATE | Traefik has unexpected behavior with IPv4-mapped IPv6 addresses | introduced 0, fixed 2.11.4 | 2.11.4 | 2024-06-11 |
| [GHSA-f7cq-5v43-8pwp](https://github.com/advisories/GHSA-f7cq-5v43-8pwp) | MODERATE | Traefik vulnerable to GO issue allowing malformed DNS message to cause infinite loop | introduced 0, fixed 2.11.3 | 2.11.3 | 2024-05-23 |
| [GHSA-7f4j-64p6-5h5v](https://github.com/advisories/GHSA-7f4j-64p6-5h5v) | MODERATE | Traefik affected by HTTP/2 CONTINUATION flood in net/http | introduced 0, fixed 2.11.2 | 2.11.2 | 2024-04-15 |
| [GHSA-4vwx-54mw-vqfw](https://github.com/advisories/GHSA-4vwx-54mw-vqfw) (CVE-2024-28869) | HIGH | Traefik vulnerable to denial of service with Content-length header | introduced 0, fixed 2.11.2 | 2.11.2 | 2024-04-12 |
| [GHSA-6fwg-jrfw-ff7p](https://github.com/advisories/GHSA-6fwg-jrfw-ff7p) (CVE-2023-47633) | HIGH | Traefik docker container using 100% CPU | introduced 0, fixed 2.10.6 | 2.10.6 | 2023-12-05 |
| [GHSA-8g85-whqh-cr2f](https://github.com/advisories/GHSA-8g85-whqh-cr2f) (CVE-2023-47124) | MODERATE | Traefik vulnerable to potential DDoS via ACME HTTPChallenge | introduced 0, fixed 2.10.6 | 2.10.6 | 2023-12-05 |
| [GHSA-fvhj-4qfh-q2hm](https://github.com/advisories/GHSA-fvhj-4qfh-q2hm) (CVE-2023-47106) | MODERATE | Traefik incorrectly processes fragment in the URL, leads to Authorization Bypass | introduced 0, fixed 2.10.6 | 2.10.6 | 2023-12-05 |
| [GHSA-7hj9-rv74-5g92](https://github.com/advisories/GHSA-7hj9-rv74-5g92) (CVE-2023-29013) | HIGH | Traefik HTTP header parsing could cause a denial of service | introduced 0, fixed 2.9.10 | 2.9.10 | 2023-04-11 |
| [GHSA-7hj9-rv74-5g92](https://github.com/advisories/GHSA-7hj9-rv74-5g92) (CVE-2023-29013) | HIGH | Traefik HTTP header parsing could cause a denial of service | introduced 2.10.0-rc1, fixed 2.10.0-rc2; versions 2.10.0-rc1 | 2.10.0-rc2 | 2023-04-11 |
| [GHSA-h2ph-vhm7-g4hp](https://github.com/advisories/GHSA-h2ph-vhm7-g4hp) (CVE-2022-23469) | LOW | Traefik may display authorization header in the debug logs | introduced 0, fixed 2.9.6 | 2.9.6 | 2022-12-08 |
| [GHSA-468w-8x39-gj5v](https://github.com/advisories/GHSA-468w-8x39-gj5v) (CVE-2022-46153) | MODERATE | Traefik routes exposed with an empty TLSOption | introduced 0, fixed 2.9.6 | 2.9.6 | 2022-12-08 |
| [GHSA-c6hx-pjc3-7fqr](https://github.com/advisories/GHSA-c6hx-pjc3-7fqr) (CVE-2022-39271) | HIGH | Traefik HTTP/2 connections management could cause a denial of service | introduced 0, fixed 2.8.8 | 2.8.8 | 2022-10-10 |
| [GHSA-c6hx-pjc3-7fqr](https://github.com/advisories/GHSA-c6hx-pjc3-7fqr) (CVE-2022-39271) | HIGH | Traefik HTTP/2 connections management could cause a denial of service | introduced 2.9.0-rc1, fixed 2.9.0-rc5 | 2.9.0-rc5 | 2022-10-10 |
| [GHSA-hrhx-6h34-j5hc](https://github.com/advisories/GHSA-hrhx-6h34-j5hc) (CVE-2022-23632) | HIGH | Skip the router TLS configuration when the host header is an FQDN | introduced 0, fixed 2.6.1 | 2.6.1 | 2022-02-16 |
| [GHSA-6qq8-5wq3-86rp](https://github.com/advisories/GHSA-6qq8-5wq3-86rp) (CVE-2020-15129) | MODERATE | Traefik vulnerable to Open Redirect via handling of X-Forwarded-Prefix header | introduced 0, fixed 2.3.0-rc6 | 2.3.0-rc6 | 2022-02-11 |
| [GHSA-6qq8-5wq3-86rp](https://github.com/advisories/GHSA-6qq8-5wq3-86rp) (CVE-2020-15129) | MODERATE | Traefik vulnerable to Open Redirect via handling of X-Forwarded-Prefix header | introduced 2.3.0-rc1, fixed 2.3.0-rc6 | 2.3.0-rc6 | 2022-02-11 |
| [GHSA-q9mp-79cp-9g8j](https://github.com/advisories/GHSA-q9mp-79cp-9g8j) (CVE-2019-20894) | HIGH | Improper Authentication | introduced 0, fixed 2.2.2 | 2.2.2 | 2021-09-02 |
| [GHSA-m697-4v8f-55qg](https://github.com/advisories/GHSA-m697-4v8f-55qg) (CVE-2021-32813) | MODERATE | Header dropping in traefik | introduced 0, fixed 2.4.13 | 2.4.13 | 2021-08-05 |
