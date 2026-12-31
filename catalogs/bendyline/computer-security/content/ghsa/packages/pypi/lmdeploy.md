---
id: "ghsa-package-pypi-lmdeploy"
title: "lmdeploy"
aliases:
  - "PyPI/lmdeploy"
  - "lmdeploy (PyPI)"
  - "pkg:pypi/lmdeploy"
ghsaPackage:
  ecosystem: "PyPI"
  name: "lmdeploy"
  advisories: 10
  high: 6
  critical: 2
  moderate: 2
  latest: "2026-09-18"
---

# lmdeploy

Security advisories reviewed by GitHub for the PyPI package lmdeploy: 10 advisories (2 critical, 6 high, 2 moderate), most recently published 2026-09-18. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=lmdeploy>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-39wr-7q6h-cf68](https://github.com/advisories/GHSA-39wr-7q6h-cf68) (CVE-2026-123818) | HIGH | LMDeploy has an SSRF bypass | introduced 0.12.3, fixed 0.15.0 | 0.15.0 | 2026-09-18 |
| [GHSA-3hmm-rh5q-gwwr](https://github.com/advisories/GHSA-3hmm-rh5q-gwwr) (CVE-2026-33625) | HIGH | LMDeploy vulnerable to arbitrary code execution via eval() of untrusted quant_dtype in model config loading | introduced 0.12.1, fixed 0.12.3 | 0.12.3 | 2026-09-18 |
| [GHSA-2vh9-42vm-xmv2](https://github.com/advisories/GHSA-2vh9-42vm-xmv2) (CVE-2025-66455) | CRITICAL | LMDeploy has Remote Code Execution by Pickle Deserialization via handle_zmq_recv in lmdeploy/lmdeploy/pytorch/disagg/conn/engine_conn.py | introduced 0.9.2, fixed 0.16.0 | 0.16.0 | 2026-09-18 |
| [GHSA-5h8j-6crg-7rmw](https://github.com/advisories/GHSA-5h8j-6crg-7rmw) (CVE-2025-59953) | CRITICAL | LMdeploy has Remote Code Execution by Pickle Deserialization via zmq_rpc.call_and_response() in InterLM/lmdeploy | introduced 0.9.1, fixed 0.10.2 | 0.10.2 | 2026-09-16 |
| [GHSA-9xq9-36w5-q796](https://github.com/advisories/GHSA-9xq9-36w5-q796) (CVE-2026-46517) | HIGH | lmdeploy: Hardcoded trust_remote_code=True is an implicit unsafe remote-code load path with no user opt-out | introduced 0, fixed 0.13.0 | 0.13.0 | 2026-05-21 |
| [GHSA-m549-qq94-fvhg](https://github.com/advisories/GHSA-m549-qq94-fvhg) (CVE-2026-46432) | HIGH | LMDeploy: Arbitrary code execution via hardcoded trust_remote_code=True in lmdeploy model initialization | introduced 0, fixed 0.13.0 | 0.13.0 | 2026-05-21 |
| [GHSA-6w67-hwm5-92mq](https://github.com/advisories/GHSA-6w67-hwm5-92mq) (CVE-2026-33626) | HIGH | LMDeploy has Server-Side Request Forgery (SSRF) via Vision-Language Image Loading | introduced 0, last_affected 0.12.2 |  | 2026-04-21 |
| [GHSA-9pf3-7rrr-x5jh](https://github.com/advisories/GHSA-9pf3-7rrr-x5jh) (CVE-2025-67729) | HIGH | lmdeploy vulnerable to Arbitrary Code Execution via Insecure Deserialization in torch.load() | introduced 0, fixed 0.11.1 | 0.11.1 | 2025-12-26 |
| [GHSA-jfvg-qm4p-473x](https://github.com/advisories/GHSA-jfvg-qm4p-473x) (CVE-2025-3163) | MODERATE | InternLM LMDeploy code injection vulnerability | introduced 0, last_affected 0.7.1 |  | 2025-04-03 |
| [GHSA-7vc5-mjwp-c8fq](https://github.com/advisories/GHSA-7vc5-mjwp-c8fq) (CVE-2025-3162) | MODERATE | LMDeploy Improper Input Validation Vulnerability | introduced 0, last_affected 0.7.1 |  | 2025-04-03 |
