---
id: "ghsa-package-pypi-orjson"
title: "orjson"
aliases:
  - "PyPI/orjson"
  - "orjson (PyPI)"
  - "pkg:pypi/orjson"
ghsaPackage:
  ecosystem: "PyPI"
  name: "orjson"
  advisories: 6
  high: 4
  moderate: 1
  critical: 1
  latest: "2026-12-10"
---

# orjson

Security advisories reviewed by GitHub for the PyPI package orjson: 6 advisories (1 critical, 4 high, 1 moderate), most recently published 2026-12-10. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=orjson>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-gxwc-9pfr-x84p](../../2026/12/GHSA-gxwc-9pfr-x84p.md) (CVE-2026-111186) | HIGH | orjson: Heap buffer overflow in orjson.dumps() when serializing strings followed by numbers | introduced 3.12.0, last_affected 3.13.0 |  | 2026-12-10 |
| [GHSA-xx49-6mph-j9xm](https://github.com/advisories/GHSA-xx49-6mph-j9xm) (CVE-2026-111189) | MODERATE | orjson: Use-after-free in orjson.loads() when decoding a released memoryview | introduced 3.5.0, last_affected 3.13.0 |  | 2026-12-10 |
| [GHSA-8w9h-qcf8-jg86](../../2026/12/GHSA-8w9h-qcf8-jg86.md) (CVE-2026-111182) | HIGH | orjson can reuse the wrong JSON object key after a hash collision | introduced 2.0.10, last_affected 3.13.0 |  | 2026-12-10 |
| [GHSA-x24x-6cph-g679](../../2026/12/GHSA-x24x-6cph-g679.md) (CVE-2026-120506) | CRITICAL | orjson: compact serializer can write past the output buffer when closing nested arrays | introduced 3.10.6, last_affected 3.13.0 |  | 2026-12-08 |
| [GHSA-hx9q-6w63-j58v](https://github.com/advisories/GHSA-hx9q-6w63-j58v) (CVE-2025-67221) | HIGH | orjson does not limit recursion for deeply nested JSON documents | introduced 0, fixed 3.11.6 | 3.11.6 | 2026-01-22 |
| [GHSA-pwr2-4v36-6qpr](https://github.com/advisories/GHSA-pwr2-4v36-6qpr) (CVE-2024-27454) | HIGH | orjson does not limit recursion for deeply nested JSON documents | introduced 0, fixed 3.9.15 | 3.9.15 | 2024-02-26 |
