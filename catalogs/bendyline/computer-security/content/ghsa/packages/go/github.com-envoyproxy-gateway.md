---
id: "ghsa-package-go-github.com-envoyproxy-gateway"
title: "github.com/envoyproxy/gateway"
aliases:
  - "Go/github.com/envoyproxy/gateway"
  - "github.com/envoyproxy/gateway (Go)"
  - "pkg:golang/github.com/envoyproxy/gateway"
  - "gateway"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/envoyproxy/gateway"
  advisories: 19
  high: 5
  critical: 2
  moderate: 12
  latest: "2026-07-16"
---

# github.com/envoyproxy/gateway

Security advisories reviewed by GitHub for the Go package github.com/envoyproxy/gateway: 19 advisories (2 critical, 5 high, 12 moderate), most recently published 2026-07-16. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fenvoyproxy%2Fgateway>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-22xc-xg2r-9j7v](https://github.com/advisories/GHSA-22xc-xg2r-9j7v) (CVE-2026-53714) | HIGH | Envoy Gateway: xDS Control Plane Information Disclosure when operating in GatewayNamespaceMode | introduced 1.8.0-rc.0, fixed 1.8.1 | 1.8.1 | 2026-07-16 |
| [GHSA-22xc-xg2r-9j7v](https://github.com/advisories/GHSA-22xc-xg2r-9j7v) (CVE-2026-53714) | HIGH | Envoy Gateway: xDS Control Plane Information Disclosure when operating in GatewayNamespaceMode | introduced 0, fixed 1.7.4 | 1.7.4 | 2026-07-16 |
| [GHSA-wcrf-9vrr-854f](https://github.com/advisories/GHSA-wcrf-9vrr-854f) (CVE-2026-53713) | CRITICAL | Envoy Gateway: Authentication Bypass via Improper Input Validation in EnvoyExtensionPolicy Lua Allows Secret Disclosure | introduced 1.8.0-rc.0, fixed 1.8.1 | 1.8.1 | 2026-07-16 |
| [GHSA-wcrf-9vrr-854f](https://github.com/advisories/GHSA-wcrf-9vrr-854f) (CVE-2026-53713) | CRITICAL | Envoy Gateway: Authentication Bypass via Improper Input Validation in EnvoyExtensionPolicy Lua Allows Secret Disclosure | introduced 0, fixed 1.7.4 | 1.7.4 | 2026-07-16 |
| [GHSA-8fv2-88gg-hm7q](https://github.com/advisories/GHSA-8fv2-88gg-hm7q) (CVE-2026-53715) | MODERATE | Envoy Gateway: Wasm cache ServeHTTP reads mappingPath2Cache without lock | introduced 1.8.0-rc.0, fixed 1.8.1 | 1.8.1 | 2026-07-16 |
| [GHSA-8fv2-88gg-hm7q](https://github.com/advisories/GHSA-8fv2-88gg-hm7q) (CVE-2026-53715) | MODERATE | Envoy Gateway: Wasm cache ServeHTTP reads mappingPath2Cache without lock | introduced 0, fixed 1.7.4 | 1.7.4 | 2026-07-16 |
| [GHSA-h7pq-86h8-rp5x](https://github.com/advisories/GHSA-h7pq-86h8-rp5x) (CVE-2026-53717) | MODERATE | Envoy Gateway: OCI layer extraction allocates make(\[\]byte, h.Size) from untrusted tar header | introduced 1.8.0-rc.0, fixed 1.8.1 | 1.8.1 | 2026-07-16 |
| [GHSA-h7pq-86h8-rp5x](https://github.com/advisories/GHSA-h7pq-86h8-rp5x) (CVE-2026-53717) | MODERATE | Envoy Gateway: OCI layer extraction allocates make(\[\]byte, h.Size) from untrusted tar header | introduced 0, fixed 1.7.4 | 1.7.4 | 2026-07-16 |
| [GHSA-m2v6-2jmh-4c68](https://github.com/advisories/GHSA-m2v6-2jmh-4c68) (CVE-2026-53719) | MODERATE | Envoy Gateway: Nil-dereference when SecurityPolicy targets TCPRoute without spec.authorization | introduced 1.8.0-rc.0, fixed 1.8.1 | 1.8.1 | 2026-07-16 |
| [GHSA-m2v6-2jmh-4c68](https://github.com/advisories/GHSA-m2v6-2jmh-4c68) (CVE-2026-53719) | MODERATE | Envoy Gateway: Nil-dereference when SecurityPolicy targets TCPRoute without spec.authorization | introduced 0, fixed 1.7.4 | 1.7.4 | 2026-07-16 |
| [GHSA-cxpq-8v7q-cg56](https://github.com/advisories/GHSA-cxpq-8v7q-cg56) (CVE-2026-53716) | MODERATE | Envoy Gateway: Wasm HTTP fetch decompresses gzip without output-size limit | introduced 1.8.0-rc.0, fixed 1.8.1 | 1.8.1 | 2026-07-16 |
| [GHSA-cxpq-8v7q-cg56](https://github.com/advisories/GHSA-cxpq-8v7q-cg56) (CVE-2026-53716) | MODERATE | Envoy Gateway: Wasm HTTP fetch decompresses gzip without output-size limit | introduced 0, fixed 1.7.4 | 1.7.4 | 2026-07-16 |
| [GHSA-fcrp-7gc2-93g7](https://github.com/advisories/GHSA-fcrp-7gc2-93g7) (CVE-2026-53718) | MODERATE | Envoy Gateway custom backendRef cross-namespace ReferenceGrant bypass | introduced 1.8.0-rc.0, fixed 1.8.1 | 1.8.1 | 2026-07-16 |
| [GHSA-fcrp-7gc2-93g7](https://github.com/advisories/GHSA-fcrp-7gc2-93g7) (CVE-2026-53718) | MODERATE | Envoy Gateway custom backendRef cross-namespace ReferenceGrant bypass | introduced 0, fixed 1.7.4 | 1.7.4 | 2026-07-16 |
| [GHSA-xrwg-mqj6-6m22](https://github.com/advisories/GHSA-xrwg-mqj6-6m22) (CVE-2026-22771) | HIGH | Envoy Extension Policy lua scripts injection causes arbitrary command execution | introduced 1.6.0-rc.0, fixed 1.6.2 | 1.6.2 | 2026-01-13 |
| [GHSA-xrwg-mqj6-6m22](https://github.com/advisories/GHSA-xrwg-mqj6-6m22) (CVE-2026-22771) | HIGH | Envoy Extension Policy lua scripts injection causes arbitrary command execution | introduced 0, fixed 1.5.7 | 1.5.7 | 2026-01-13 |
| [GHSA-mf24-chxh-hmvj](https://github.com/advisories/GHSA-mf24-chxh-hmvj) (CVE-2025-25294) | MODERATE | Envoy Gateway Log Injection Vulnerability | introduced 0, fixed 1.2.7 | 1.2.7 | 2025-03-06 |
| [GHSA-mf24-chxh-hmvj](https://github.com/advisories/GHSA-mf24-chxh-hmvj) (CVE-2025-25294) | MODERATE | Envoy Gateway Log Injection Vulnerability | introduced 1.3.0-rc.1, fixed 1.3.1 | 1.3.1 | 2025-03-06 |
| [GHSA-j777-63hf-hx76](https://github.com/advisories/GHSA-j777-63hf-hx76) (CVE-2025-24030) | HIGH | Envoy Admin Interface Exposed through prometheus metrics endpoint | introduced 0, fixed 1.2.6 | 1.2.6 | 2025-01-23 |
