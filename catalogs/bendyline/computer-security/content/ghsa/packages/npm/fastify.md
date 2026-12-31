---
id: "ghsa-package-npm-fastify"
title: "fastify"
aliases:
  - "npm/fastify"
  - "fastify (npm)"
  - "pkg:npm/fastify"
ghsaPackage:
  ecosystem: "npm"
  name: "fastify"
  advisories: 20
  low: 2
  moderate: 8
  high: 10
  latest: "2026-10-22"
---

# fastify

Security advisories reviewed by GitHub for the npm package fastify: 20 advisories (10 high, 8 moderate, 2 low), most recently published 2026-10-22. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=fastify>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-389g-gv7q-r4x8](https://github.com/advisories/GHSA-389g-gv7q-r4x8) (CVE-2026-107832) | LOW | fastify is vulnerable to header validation bypass via case-sensitive propertyNames | introduced 5.12.2, fixed 5.12.6 | 5.12.6 | 2026-10-22 |
| [GHSA-4mh8-r7rc-xpvc](https://github.com/advisories/GHSA-4mh8-r7rc-xpvc) (CVE-2026-92081) | MODERATE | fastify vulnerable to Denial of Service via unhandled exception on HTTP/2 trailer responses | introduced 0, fixed 5.12.5 | 5.12.5 | 2026-09-30 |
| [GHSA-667r-xxjv-c9mm](https://github.com/advisories/GHSA-667r-xxjv-c9mm) (CVE-2026-84504) | HIGH | fastify vulnerable to request body replacement via an async validation result collision | introduced 0, fixed 5.12.2 | 5.12.2 | 2026-09-30 |
| [GHSA-p68q-wchp-6fh7](https://github.com/advisories/GHSA-p68q-wchp-6fh7) (CVE-2026-76169) | HIGH | fastify vulnerable to authentication bypass via malformed URLs reaching encapsulated not-found handlers | introduced 4.0.0, fixed 5.12.2 | 5.12.2 | 2026-09-30 |
| [GHSA-hwr6-493r-vm6h](https://github.com/advisories/GHSA-hwr6-493r-vm6h) (CVE-2026-84469) | HIGH | fastify vulnerable to request validation bypass via skipped boolean false schemas | introduced 0, fixed 5.12.2 | 5.12.2 | 2026-09-30 |
| [GHSA-9q9j-q6p8-xq58](https://github.com/advisories/GHSA-9q9j-q6p8-xq58) (CVE-2026-84428) | HIGH | fastify vulnerable to header validation bypass via incomplete schema case normalization | introduced 0, fixed 5.12.2 | 5.12.2 | 2026-09-30 |
| [GHSA-3m5p-2c4r-xxw2](https://github.com/advisories/GHSA-3m5p-2c4r-xxw2) (CVE-2026-16732) | MODERATE | fastify vulnerable to X-Forwarded-\* spoofing under trustProxy hop-count | introduced 5.8.3, fixed 5.12.1 | 5.12.1 | 2026-09-02 |
| [GHSA-w2qp-rph6-63g4](https://github.com/advisories/GHSA-w2qp-rph6-63g4) (CVE-2026-18504) | MODERATE | fastify vulnerable to schema validation bypass via root primitive coercion mismatch | introduced 0, fixed 5.12.1 | 5.12.1 | 2026-09-02 |
| [GHSA-247c-9743-5963](https://github.com/advisories/GHSA-247c-9743-5963) (CVE-2026-33806) | HIGH | Fastify has a Body Schema Validation Bypass via Leading Space in Content-Type Header | introduced 5.3.2, fixed 5.8.5 | 5.8.5 | 2026-04-15 |
| [GHSA-444r-cwp2-x5xf](https://github.com/advisories/GHSA-444r-cwp2-x5xf) (CVE-2026-3635) | MODERATE | fastify: request.protocol and request.host Spoofable via X-Forwarded-Proto/Host from Untrusted Connections | introduced 0, fixed 5.8.3 | 5.8.3 | 2026-03-25 |
| [GHSA-573f-x89g-hqp9](https://github.com/advisories/GHSA-573f-x89g-hqp9) (CVE-2026-3419) | MODERATE | Fastify's Missing End Anchor in "subtypeNameReg" Allows Malformed Content-Types to Pass Validation | introduced 5.7.2, fixed 5.8.1 | 5.8.1 | 2026-03-05 |
| [GHSA-mrq3-vjjr-p77c](https://github.com/advisories/GHSA-mrq3-vjjr-p77c) (CVE-2026-25224) | LOW | Fastify Vulnerable to DoS via Unbounded Memory Allocation in sendWebStream | introduced 0, fixed 5.7.3 | 5.7.3 | 2026-02-02 |
| [GHSA-jx2c-rxcm-jvmq](https://github.com/advisories/GHSA-jx2c-rxcm-jvmq) (CVE-2026-25223) | HIGH | Fastify's Content-Type header tab character allows body validation bypass | introduced 0, fixed 5.7.2 | 5.7.2 | 2026-02-02 |
| [GHSA-mg2h-6x62-wpwc](https://github.com/advisories/GHSA-mg2h-6x62-wpwc) (CVE-2025-32442) | HIGH | Fastify vulnerable to invalid content-type parsing, which could lead to validation bypass | introduced 5.0.0, fixed 5.3.2 | 5.3.2 | 2025-04-18 |
| [GHSA-mg2h-6x62-wpwc](https://github.com/advisories/GHSA-mg2h-6x62-wpwc) (CVE-2025-32442) | HIGH | Fastify vulnerable to invalid content-type parsing, which could lead to validation bypass | introduced 4.29.0, fixed 4.29.1; versions 4.29.0 | 4.29.1 | 2025-04-18 |
| [GHSA-3fjj-p79j-c9hh](https://github.com/advisories/GHSA-3fjj-p79j-c9hh) (CVE-2022-41919) | MODERATE | Fastify: Incorrect Content-Type parsing can lead to CSRF attack | introduced 4.0.0, fixed 4.10.2 | 4.10.2 | 2022-11-21 |
| [GHSA-3fjj-p79j-c9hh](https://github.com/advisories/GHSA-3fjj-p79j-c9hh) (CVE-2022-41919) | MODERATE | Fastify: Incorrect Content-Type parsing can lead to CSRF attack | introduced 3.0.0, fixed 3.29.4 | 3.29.4 | 2022-11-21 |
| [GHSA-455w-c45v-86rg](https://github.com/advisories/GHSA-455w-c45v-86rg) (CVE-2022-39288) | HIGH | fastify vulnerable to denial of service via malicious Content-Type | introduced 4.0.0, fixed 4.8.1 | 4.8.1 | 2022-10-11 |
| [GHSA-xw5p-hw6r-2j98](https://github.com/advisories/GHSA-xw5p-hw6r-2j98) (CVE-2020-8192) | MODERATE | Denial of service in fastify | introduced 0, fixed 2.15.1 | 2.15.1 | 2020-08-05 |
| [GHSA-mq6c-fh97-4gwv](https://github.com/advisories/GHSA-mq6c-fh97-4gwv) (CVE-2018-3711) | HIGH | Denial of Service vulnerability with large JSON payloads in fastify | introduced 0, fixed 0.38.0 | 0.38.0 | 2018-07-18 |
