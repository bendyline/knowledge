---
id: "ghsa-package-go-github.com-traefik-traefik"
title: "github.com/traefik/traefik"
aliases:
  - "Go/github.com/traefik/traefik"
  - "github.com/traefik/traefik (Go)"
  - "pkg:golang/github.com/traefik/traefik"
  - "traefik"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/traefik/traefik"
  advisories: 34
  moderate: 17
  critical: 2
  high: 14
  low: 1
  latest: "2026-09-22"
---

# github.com/traefik/traefik

Security advisories reviewed by GitHub for the Go package github.com/traefik/traefik: 34 advisories (2 critical, 14 high, 17 moderate, 1 low), most recently published 2026-09-22. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Ftraefik%2Ftraefik>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-8fcf-v89g-xpg6](https://github.com/advisories/GHSA-8fcf-v89g-xpg6) (CVE-2026-88010) | MODERATE | Traefik: BasicAuth singleflight coalescing reintroduces an unauthenticated username-enumeration timing oracle | introduced 0 |  | 2026-09-22 |
| [GHSA-cxjq-mrr5-89rv](https://github.com/advisories/GHSA-cxjq-mrr5-89rv) (CVE-2026-65600) | CRITICAL | Traefik: Authentication Bypass via Path Traversal in ReplacePathRegex Middleware | introduced 0, last_affected 1.7.34 |  | 2026-08-06 |
| [GHSA-62fc-8686-hfmq](https://github.com/advisories/GHSA-62fc-8686-hfmq) (CVE-2026-71325) | MODERATE | Traefik: \`allowCrossNamespace=false\` bypass via \`@kubernetescrd\` TraefikService backendRef | introduced 0, last_affected 1.7.34 |  | 2026-08-06 |
| [GHSA-3q9r-p662-5j8m](https://github.com/advisories/GHSA-3q9r-p662-5j8m) (CVE-2026-54764) | MODERATE | Traefik: ForwardAuth middleware leaks X-Forwarded-Port spoofing via untrusted X-Forwarded-Proto when trustForwardHeader=false | introduced 0, last_affected 1.7.34 |  | 2026-08-06 |
| [GHSA-3ccp-42pg-hgv6](https://github.com/advisories/GHSA-3ccp-42pg-hgv6) (CVE-2026-71324) | HIGH | Traefik: Cross-user response poisoning via proxied CONNECT on Traefik's shared backend keep-alive pool | introduced 0, last_affected 1.7.34 |  | 2026-08-06 |
| [GHSA-6mxq-jr92-3h2r](https://github.com/advisories/GHSA-6mxq-jr92-3h2r) (withdrawn) | MODERATE | Duplicate Advisory: Traefik Gateway API HTTPRoute BackendRef ExtensionRef Namespace Confusion | introduced 3.7.0 |  | 2026-07-22 |
| [GHSA-7m3p-wc52-rmc6](https://github.com/advisories/GHSA-7m3p-wc52-rmc6) (withdrawn) | MODERATE | Duplicate Advisory: Traefik CRD IngressRouteTCP ServersTransport Cross-Provider Namespace Bypass | introduced 3.6.0, last_affected 3.6.22 |  | 2026-07-22 |
| [GHSA-pvrg-q6jw-42p7](https://github.com/advisories/GHSA-pvrg-q6jw-42p7) (withdrawn) | HIGH | Duplicate Advisory: Traefik vulnerable to HTTP/2 request causing denial of service | introduced 0, fixed 2.10.5 | 2.10.5 | 2026-06-23 |
| [GHSA-3g6v-2r68-prfc](https://github.com/advisories/GHSA-3g6v-2r68-prfc) (CVE-2026-54761) | MODERATE | Traefik: Kubernetes Gateway crossProviderNamespaces bypass allows HTTPRoute outside the allowlist to expose internal Traefik services | introduced 0, last_affected 1.7.34 |  | 2026-06-17 |
| [GHSA-9cr8-q42q-g8m7](https://github.com/advisories/GHSA-9cr8-q42q-g8m7) (CVE-2026-53622) | HIGH | Traefik: HTTP/3 mTLS bypass via exact SNI TLSOptions lookup for wildcard and mixed-case hosts | introduced 0, last_affected 1.7.34 |  | 2026-06-16 |
| [GHSA-96qj-4jj5-wcjc](https://github.com/advisories/GHSA-96qj-4jj5-wcjc) (CVE-2026-44774) | MODERATE | Traefik: Gateway API TraefikService backend accepts rest@internal, allowing unauthorized exposure of the REST provider despite providers.rest.insecure=false | introduced 0, last_affected 1.7.34 |  | 2026-05-13 |
| [GHSA-6x2q-h3cr-8j2h](https://github.com/advisories/GHSA-6x2q-h3cr-8j2h) (CVE-2026-41263) | MODERATE | Traefik: A timing side-channel vulnerability allows for valid username enumeration via BasicAuth middleware | introduced 0, last_affected 1.7.34 |  | 2026-04-24 |
| [GHSA-xhjw-95fp-8vgq](https://github.com/advisories/GHSA-xhjw-95fp-8vgq) (CVE-2026-41174) | MODERATE | Traefik Kubernetes CRD allows unauthorized cross-namespace middleware binding | introduced 0, last_affected 1.7.34 |  | 2026-04-24 |
| [GHSA-6jwx-7vp4-9847](https://github.com/advisories/GHSA-6jwx-7vp4-9847) (CVE-2026-40912) | HIGH | Traefik has an StripPrefixRegex Middleware Authorization Bypass via Path/RawPath Desync | introduced 0, last_affected 1.7.34 |  | 2026-04-24 |
| [GHSA-5m6w-wvh7-57vm](https://github.com/advisories/GHSA-5m6w-wvh7-57vm) (CVE-2026-39858) | HIGH | Traefik: Pre-authentication decision bypass due to forwarded alias spoofing | introduced 0, last_affected 1.7.34 |  | 2026-04-24 |
| [GHSA-6384-m2mw-rf54](https://github.com/advisories/GHSA-6384-m2mw-rf54) (CVE-2026-35051) | HIGH | Traefik's ForwardAuth trustForwardHeader=false allows spoofed X-Forwarded-Prefix to bypass authentication | introduced 0, last_affected 1.7.34 |  | 2026-04-24 |
| [GHSA-g3hg-j4jv-cwfr](https://github.com/advisories/GHSA-g3hg-j4jv-cwfr) (CVE-2026-32595) | MODERATE | Traefik Affected by BasicAuth Middleware Timing Attack Allows Username Enumeration | introduced 0, last_affected 1.7.34 |  | 2026-03-20 |
| [GHSA-wvvq-wgcr-9q48](https://github.com/advisories/GHSA-wvvq-wgcr-9q48) (CVE-2026-32305) | HIGH | Traefik has a Potential mTLS Bypass via Fragmented TLS ClientHello Causing Pre-SNI Sniff Fallback to Default Non-mTLS TLS Config | introduced 0, last_affected 1.7.34 |  | 2026-03-20 |
| [GHSA-8q2w-wr49-whqj](https://github.com/advisories/GHSA-8q2w-wr49-whqj) (CVE-2026-29777) | MODERATE | Traefik: kubernetes gateway rule injection via unescaped backticks in HTTPRoute match values | introduced 0, last_affected 1.7.34 |  | 2026-03-11 |
| [GHSA-gv8r-9rw9-9697](https://github.com/advisories/GHSA-gv8r-9rw9-9697) | HIGH | Traefik affected by TLS ClientAuth Bypass on HTTP/3 | introduced 0, last_affected 1.7.34 |  | 2026-02-20 |
| [GHSA-gm3x-23wp-hc2c](https://github.com/advisories/GHSA-gm3x-23wp-hc2c) (CVE-2025-66490) | MODERATE | Path Normalization Bypass in Traefik Router + Middleware Rules | introduced 0, last_affected 1.7.34 |  | 2025-12-08 |
| [GHSA-vrch-868g-9jx5](https://github.com/advisories/GHSA-vrch-868g-9jx5) (CVE-2025-47952) | LOW | Traefik allows path traversal using url encoding | introduced 0, last_affected 1.7.34 |  | 2025-05-28 |
| [GHSA-6p68-w45g-48j7](https://github.com/advisories/GHSA-6p68-w45g-48j7) (CVE-2025-32431) | HIGH | Traefik has a possible vulnerability with its path matchers | introduced 0, last_affected 1.7.34 |  | 2025-04-21 |
| [GHSA-62c8-mh53-4cqv](https://github.com/advisories/GHSA-62c8-mh53-4cqv) (CVE-2024-45410) | CRITICAL | HTTP client can manipulate custom HTTP headers that are added by Traefik | introduced 0, fixed 2.11.9 | 2.11.9 | 2024-09-19 |
| [GHSA-7jmw-8259-q9jx](https://github.com/advisories/GHSA-7jmw-8259-q9jx) | MODERATE | Traefik has unexpected behavior with IPv4-mapped IPv6 addresses | introduced 0, fixed 2.11.4 | 2.11.4 | 2024-06-11 |
| [GHSA-f7cq-5v43-8pwp](https://github.com/advisories/GHSA-f7cq-5v43-8pwp) | MODERATE | Traefik vulnerable to GO issue allowing malformed DNS message to cause infinite loop | introduced 0, last_affected 1.7.34 |  | 2024-05-23 |
| [GHSA-4vwx-54mw-vqfw](https://github.com/advisories/GHSA-4vwx-54mw-vqfw) (CVE-2024-28869) | HIGH | Traefik vulnerable to denial of service with Content-length header | introduced 0, fixed 2.11.2 | 2.11.2 | 2024-04-12 |
| [GHSA-7v4p-328v-8v5g](https://github.com/advisories/GHSA-7v4p-328v-8v5g) (CVE-2023-54365) | HIGH | Traefik vulnerable to HTTP/2 request causing denial of service | introduced 0, fixed 2.10.5 | 2.10.5 | 2023-10-17 |
| [GHSA-7v4p-328v-8v5g](https://github.com/advisories/GHSA-7v4p-328v-8v5g) (CVE-2023-54365) | HIGH | Traefik vulnerable to HTTP/2 request causing denial of service | introduced 3.0.0-beta1, fixed 3.0.0-beta4 | 3.0.0-beta4 | 2023-10-17 |
| [GHSA-r3fq-cmmw-cpmm](https://github.com/advisories/GHSA-r3fq-cmmw-cpmm) (CVE-2019-12452) | HIGH | Containous Traefik Exposes Password Hashes | introduced 1.7.0, fixed 1.7.12 | 1.7.12 | 2022-05-24 |
| [GHSA-2cjc-rgmp-x649](https://github.com/advisories/GHSA-2cjc-rgmp-x649) (CVE-2018-15598) | HIGH | Traefik Missing Authentication | introduced 1.6.0, fixed 1.6.6 | 1.6.6 | 2022-05-13 |
| [GHSA-6qq8-5wq3-86rp](https://github.com/advisories/GHSA-6qq8-5wq3-86rp) (CVE-2020-15129) | MODERATE | Traefik vulnerable to Open Redirect via handling of X-Forwarded-Prefix header | introduced 1.5.0-rc5, fixed 1.7.26 | 1.7.26 | 2022-02-11 |
| [GHSA-7h6j-2268-fhcm](https://github.com/advisories/GHSA-7h6j-2268-fhcm) (CVE-2020-9321) | MODERATE | Traefik has an Improper Certificate Handling issue | introduced 0, fixed 2.1.4 | 2.1.4 | 2021-09-02 |
| [GHSA-m697-4v8f-55qg](https://github.com/advisories/GHSA-m697-4v8f-55qg) (CVE-2021-32813) | MODERATE | Header dropping in traefik | introduced 0, last_affected 1.7.30 |  | 2021-08-05 |
