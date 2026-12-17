---
id: "ghsa-package-crates-io-rustls"
title: "rustls"
aliases:
  - "crates.io/rustls"
  - "rustls (crates.io)"
  - "pkg:cargo/rustls"
ghsaPackage:
  ecosystem: "crates.io"
  name: "rustls"
  advisories: 14
  low: 6
  moderate: 4
  high: 4
  latest: "2026-10-27"
---

# rustls

Security advisories reviewed by GitHub for the crates.io package rustls: 14 advisories (4 high, 4 moderate, 6 low), most recently published 2026-10-27. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=crates.io&q=rustls>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-vp88-798v-h67f](https://github.com/advisories/GHSA-vp88-798v-h67f) | LOW | rustls: ECH rejection can expose buffered application data to authenticated outer server before \`ech_required\` alert | introduced 0.23.44, fixed 0.23.46 | 0.23.46 | 2026-10-27 |
| [GHSA-vp88-798v-h67f](https://github.com/advisories/GHSA-vp88-798v-h67f) | LOW | rustls: ECH rejection can expose buffered application data to authenticated outer server before \`ech_required\` alert | introduced 0.24.0-dev.1, fixed 0.24.0-dev.2 | 0.24.0-dev.2 | 2026-10-27 |
| [GHSA-w44r-93j7-qv28](https://github.com/advisories/GHSA-w44r-93j7-qv28) | LOW | rustls: An unauthenticated ServerHello poisons the per-name key-exchange record, so later ClientHellos carry only a classical X25519 share | introduced 0, fixed 0.23.46 | 0.23.46 | 2026-10-27 |
| [GHSA-w44r-93j7-qv28](https://github.com/advisories/GHSA-w44r-93j7-qv28) | LOW | rustls: An unauthenticated ServerHello poisons the per-name key-exchange record, so later ClientHellos carry only a classical X25519 share | introduced 0.24.0-dev.1, fixed 0.24.0-dev.2 | 0.24.0-dev.2 | 2026-10-27 |
| [GHSA-c8m5-c952-6cm4](https://github.com/advisories/GHSA-c8m5-c952-6cm4) | MODERATE | Rustls: Session Debug formatting exposes TLS master secrets and resumption PSKs | introduced 0, fixed 0.23.46 | 0.23.46 | 2026-10-27 |
| [GHSA-c8m5-c952-6cm4](https://github.com/advisories/GHSA-c8m5-c952-6cm4) | MODERATE | Rustls: Session Debug formatting exposes TLS master secrets and resumption PSKs | introduced 0.24.0-dev.1, fixed 0.24.0-dev.2 | 0.24.0-dev.2 | 2026-10-27 |
| [GHSA-h2v8-394m-p7vv](https://github.com/advisories/GHSA-h2v8-394m-p7vv) | LOW | Rustls: Brotli certificate decompression can allocate an attacker-controlled amount of memory up to 1 GiB before authentication. | introduced 0, fixed 0.23.46 | 0.23.46 | 2026-10-27 |
| [GHSA-h2v8-394m-p7vv](https://github.com/advisories/GHSA-h2v8-394m-p7vv) | LOW | Rustls: Brotli certificate decompression can allocate an attacker-controlled amount of memory up to 1 GiB before authentication. | introduced 0.24.0-dev.1, fixed 0.24.0-dev.2 | 0.24.0-dev.2 | 2026-10-27 |
| [GHSA-2mjx-qc3c-rqvc](https://github.com/advisories/GHSA-2mjx-qc3c-rqvc) | MODERATE | Rustls: TLS 1.3 handshake messages incorrectly accepted across encryption level boundaries | introduced 0.23.13, fixed 0.23.45 | 0.23.45 | 2026-10-05 |
| [GHSA-qg5g-gv98-5ffh](https://github.com/advisories/GHSA-qg5g-gv98-5ffh) | MODERATE | rustls network-reachable panic in \`Acceptor:\:accept\` | introduced 0.23.13, fixed 0.23.18 | 0.23.18 | 2024-11-25 |
| [GHSA-6g7w-8wpp-frhj](https://github.com/advisories/GHSA-6g7w-8wpp-frhj) (CVE-2024-32650) | HIGH | Denial of Service Vulnerability in Rustls Library | introduced 0.23.0, fixed 0.23.5 | 0.23.5 | 2024-04-19 |
| [GHSA-6g7w-8wpp-frhj](https://github.com/advisories/GHSA-6g7w-8wpp-frhj) (CVE-2024-32650) | HIGH | Denial of Service Vulnerability in Rustls Library | introduced 0.22.0, fixed 0.22.4 | 0.22.4 | 2024-04-19 |
| [GHSA-6g7w-8wpp-frhj](https://github.com/advisories/GHSA-6g7w-8wpp-frhj) (CVE-2024-32650) | HIGH | Denial of Service Vulnerability in Rustls Library | introduced 0.21.0, fixed 0.21.11 | 0.21.11 | 2024-04-19 |
| [GHSA-6g7w-8wpp-frhj](https://github.com/advisories/GHSA-6g7w-8wpp-frhj) (CVE-2024-32650) | HIGH | Denial of Service Vulnerability in Rustls Library | versions 0.20 |  | 2024-04-19 |
