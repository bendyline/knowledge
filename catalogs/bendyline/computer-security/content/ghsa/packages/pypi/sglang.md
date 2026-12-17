---
id: "ghsa-package-pypi-sglang"
title: "sglang"
aliases:
  - "PyPI/sglang"
  - "sglang (PyPI)"
  - "pkg:pypi/sglang"
ghsaPackage:
  ecosystem: "PyPI"
  name: "sglang"
  advisories: 10
  low: 2
  critical: 5
  moderate: 2
  high: 1
  latest: "2026-06-04"
---

# sglang

Security advisories reviewed by GitHub for the PyPI package sglang: 10 advisories (5 critical, 1 high, 2 moderate, 2 low), most recently published 2026-06-04. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=sglang>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-jrcc-j37m-v8fg](https://github.com/advisories/GHSA-jrcc-j37m-v8fg) (CVE-2026-10775) | LOW | SGLang is Vulnerable to DoS via the data_hash Function | introduced 0, last_affected 0.5.11 |  | 2026-06-04 |
| [GHSA-m2jr-x4gq-5rmj](https://github.com/advisories/GHSA-m2jr-x4gq-5rmj) (CVE-2026-10300) | LOW | SGLang: Reachable Assertion via lora_path in LoRAManager enables remote Denial of Dervice | introduced 0, last_affected 0.5.10.post1 |  | 2026-06-02 |
| [GHSA-36m8-w8qf-g76p](https://github.com/advisories/GHSA-36m8-w8qf-g76p) (CVE-2026-7304) | CRITICAL | SGLang: Unauthenticated RCE via --enable-custom-logit-processor | introduced 0.4.1.post7, last_affected 0.5.12 |  | 2026-05-18 |
| [GHSA-gwv6-pq6m-p3rq](https://github.com/advisories/GHSA-gwv6-pq6m-p3rq) (CVE-2026-7301) | CRITICAL | SGLanG: Multimodal scheduler deserializes untrusted pickle data on 0.0.0.0 ROUTER socket | introduced 0.5.5, last_affected 0.5.12 |  | 2026-05-18 |
| [GHSA-qwrp-wghp-94q2](https://github.com/advisories/GHSA-qwrp-wghp-94q2) (CVE-2026-7302) | CRITICAL | SGLang's multimodal generation runtime has an unauthenticated path traversal vulnerability | introduced 0.5.5, last_affected 0.5.12 |  | 2026-05-18 |
| [GHSA-6m5f-673f-5vh7](https://github.com/advisories/GHSA-6m5f-673f-5vh7) (CVE-2026-7669) | MODERATE | SGLang has an Improper Input Validation/Injection Issue | introduced 0, last_affected 0.5.9 |  | 2026-05-03 |
| [GHSA-hvwj-8w5g-28rg](https://github.com/advisories/GHSA-hvwj-8w5g-28rg) (CVE-2026-3989) | HIGH | SGLangs \`replay_request_dump.py\` contains an insecure pickle.load() without validation and proper deserialization | introduced 0, fixed 0.5.10 | 0.5.10 | 2026-03-12 |
| [GHSA-jx93-g359-86wm](https://github.com/advisories/GHSA-jx93-g359-86wm) (CVE-2026-3060) | CRITICAL | SGLang's encoder parallel disaggregation system is vulnerable to unauthenticated remote code execution through the disaggregation module | introduced 0, fixed 0.5.10 | 0.5.10 | 2026-03-12 |
| [GHSA-rgq9-fqf5-fv58](https://github.com/advisories/GHSA-rgq9-fqf5-fv58) (CVE-2026-3059) | CRITICAL | SGLang's multimodal generation module is vulnerable to unauthenticated remote code execution through the ZMQ broker | introduced 0, fixed 0.5.10 | 0.5.10 | 2026-03-12 |
| [GHSA-9w53-xr52-mwgj](https://github.com/advisories/GHSA-9w53-xr52-mwgj) (CVE-2025-10164) | MODERATE | SGLang Remote Code Execution Vulnerability via Unsafe Deserialization in update_weights_from_tensor | introduced 0, fixed 0.5.4 | 0.5.4 | 2025-09-09 |
