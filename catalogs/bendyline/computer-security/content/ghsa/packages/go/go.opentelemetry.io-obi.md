---
id: "ghsa-package-go-go.opentelemetry.io-obi"
title: "go.opentelemetry.io/obi"
aliases:
  - "Go/go.opentelemetry.io/obi"
  - "go.opentelemetry.io/obi (Go)"
  - "pkg:golang/go.opentelemetry.io/obi"
  - "obi"
ghsaPackage:
  ecosystem: "Go"
  name: "go.opentelemetry.io/obi"
  advisories: 11
  high: 4
  moderate: 6
  low: 1
  latest: "2026-05-18"
---

# go.opentelemetry.io/obi

Security advisories reviewed by GitHub for the Go package go.opentelemetry.io/obi: 11 advisories (4 high, 6 moderate, 1 low), most recently published 2026-05-18. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=go.opentelemetry.io%2Fobi>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-43g7-cwr8-q3jh](https://github.com/advisories/GHSA-43g7-cwr8-q3jh) (CVE-2026-45686) | HIGH | OpenTelemetry eBPF Instrumentation: Memcached payload length overflow can crash OBI | introduced 0.7.0, fixed 0.9.0 | 0.9.0 | 2026-05-18 |
| [GHSA-j8p6-96vp-f3r9](https://github.com/advisories/GHSA-j8p6-96vp-f3r9) (CVE-2026-45685) | HIGH | OpenTelemetry eBPF Instrumentation: MongoDB parser panics on malformed wire messages | introduced 0, fixed 0.9.0 | 0.9.0 | 2026-05-18 |
| [GHSA-vvmg-8mjr-g6q3](https://github.com/advisories/GHSA-vvmg-8mjr-g6q3) (CVE-2026-45684) | MODERATE | OpenTelemetry eBPF Instrumentation: Log enricher writev path can overread and overwrite user buffers | introduced 0.7.0, fixed 0.9.0 | 0.9.0 | 2026-05-18 |
| [GHSA-962q-hwm5-52x5](https://github.com/advisories/GHSA-962q-hwm5-52x5) (CVE-2026-45682) | MODERATE | OpenTelemetry eBPF Instrumentation: CappedConcurrentHashMap leaks keys after removals | introduced 0, fixed 0.9.0 | 0.9.0 | 2026-05-18 |
| [GHSA-fjq3-ffvr-vm46](https://github.com/advisories/GHSA-fjq3-ffvr-vm46) (CVE-2026-45683) | LOW | OpenTelemetry eBPF Instrumentation: Java TLS ioctl kprobe allows kernel memory disclosure | introduced 0, fixed 0.9.0 | 0.9.0 | 2026-05-18 |
| [GHSA-r6c9-g6q5-qrf9](https://github.com/advisories/GHSA-r6c9-g6q5-qrf9) (CVE-2026-45681) | MODERATE | OpenTelemetry eBPF Instrumentation: CPU-mismatch fallback uses 256-byte buffer with 8KB size | introduced 0, fixed 0.9.0 | 0.9.0 | 2026-05-18 |
| [GHSA-89c6-vpcj-7vj4](https://github.com/advisories/GHSA-89c6-vpcj-7vj4) (CVE-2026-45680) | MODERATE | OpenTelemetry eBPF Instrumentation: Unbounded BPF internal metrics replay can exhaust CPU | introduced 0, fixed 0.9.0 | 0.9.0 | 2026-05-18 |
| [GHSA-pgvv-q3wf-mm9m](https://github.com/advisories/GHSA-pgvv-q3wf-mm9m) (CVE-2026-45678) | HIGH | OpenTelemetry eBPF Instrumentation: Postgres BIND parsing can panic on malformed payloads | introduced 0, fixed 0.9.0 | 0.9.0 | 2026-05-18 |
| [GHSA-8rrq-wcg8-cv5q](https://github.com/advisories/GHSA-8rrq-wcg8-cv5q) (CVE-2026-45679) | MODERATE | OpenTelemetry eBPF Instrumentation: Redis error text is exported in span status messages | introduced 0, fixed 0.9.0 | 0.9.0 | 2026-05-18 |
| [GHSA-wp73-mwgf-4jq9](https://github.com/advisories/GHSA-wp73-mwgf-4jq9) (CVE-2026-45676) | MODERATE | OpenTelemetry eBPF Instrumentation: Unsafe fastelf parsing allows malformed ELF to crash agent | introduced 0, fixed 0.9.0 | 0.9.0 | 2026-05-18 |
| [GHSA-8gmg-3w2q-65f4](https://github.com/advisories/GHSA-8gmg-3w2q-65f4) (CVE-2026-41433) | HIGH | OpenTelemetry eBPF Instrumentation: Privileged Java agent injection allows arbitrary host file overwrite via untrusted TMPDIR | introduced 0.4.0, fixed 0.8.0 | 0.8.0 | 2026-04-17 |
