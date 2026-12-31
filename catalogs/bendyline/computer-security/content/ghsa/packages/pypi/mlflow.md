---
id: "ghsa-package-pypi-mlflow"
title: "mlflow"
aliases:
  - "PyPI/mlflow"
  - "mlflow (PyPI)"
  - "pkg:pypi/mlflow"
ghsaPackage:
  ecosystem: "PyPI"
  name: "mlflow"
  advisories: 92
  high: 52
  moderate: 15
  critical: 23
  low: 2
  latest: "2026-12-11"
---

# mlflow

Security advisories reviewed by GitHub for the PyPI package mlflow: 92 advisories (23 critical, 52 high, 15 moderate, 2 low), most recently published 2026-12-11. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=mlflow>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-28fh-3wp4-rx6v](../../2026/12/GHSA-28fh-3wp4-rx6v.md) (CVE-2026-150441) | HIGH | MLflow has authorization bypass through writable mlflow.artifactLocation trace tag | introduced 3.7.0, fixed 3.18.0 | 3.18.0 | 2026-12-11 |
| [GHSA-m65p-9j7q-6w33](../../2026/10/GHSA-m65p-9j7q-6w33.md) (CVE-2026-116690) | HIGH | MLflow vulnerable to arbitrary file read on unauthenticated servers via prompt model version source | introduced 3.10.0, fixed 3.17.0 | 3.17.0 | 2026-10-27 |
| [GHSA-j7qq-vr8c-xvw3](https://github.com/advisories/GHSA-j7qq-vr8c-xvw3) (CVE-2026-116691) | MODERATE | MLflow CrewAI autologging records LLM provider API keys in logged trace spans | introduced 2.19.0, fixed 3.17.0 | 3.17.0 | 2026-10-27 |
| [GHSA-26p8-2jq9-3vq9](../../2026/10/GHSA-26p8-2jq9-3vq9.md) (CVE-2026-116692) | CRITICAL | MLflow vulnerable to remote code execution on unauthenticated servers via third-party scorer deserialization importing caller-placed artifact modules | introduced 3.12.0rc0, fixed 3.17.0 | 3.17.0 | 2026-10-27 |
| [GHSA-2wqp-q3c6-ccj5](https://github.com/advisories/GHSA-2wqp-q3c6-ccj5) (CVE-2026-115886) | MODERATE | MLflow: SSRF on unauthenticated MLflow servers via third-party scorer kwargs in the scorer invoke, register, and GenAI evaluate endpoints | introduced 3.12.0rc0, fixed 3.17.0 | 3.17.0 | 2026-10-23 |
| [GHSA-wqmh-qccw-pqwf](../../2026/10/GHSA-wqmh-qccw-pqwf.md) (CVE-2026-53995) | HIGH | MLflow FileStore trace IDs allow path traversal and arbitrary file writes | introduced 0, fixed 3.18.0 | 3.18.0 | 2026-10-20 |
| [GHSA-q5f3-5gj6-hmj7](https://github.com/advisories/GHSA-q5f3-5gj6-hmj7) (CVE-2026-96775) | HIGH | MLflow: DSPy non-pkl model loading bypasses the pickle deserialization control | introduced 3.9.0, fixed 3.13.0 | 3.13.0 | 2026-09-23 |
| [GHSA-gqvg-gmmx-x4hm](https://github.com/advisories/GHSA-gqvg-gmmx-x4hm) | HIGH | MLFLOW_ALLOW_PICKLE_DESERIALIZATION=False safety control bypassed by mlflow.statsmodels flavor — RCE via crafted model artifact | introduced 2.1.0, fixed 3.15.0 | 3.15.0 | 2026-09-01 |
| [GHSA-gqch-g4w5-7qcw](https://github.com/advisories/GHSA-gqch-g4w5-7qcw) (CVE-2026-69148) | HIGH | MLflow: CreateModelVersion source validation does not check READ permission on referenced run_id | introduced 0, fixed 3.15.0 | 3.15.0 | 2026-08-17 |
| [GHSA-7gwp-5pfp-969j](https://github.com/advisories/GHSA-7gwp-5pfp-969j) (CVE-2026-64849) (known exploited: [CVE-2026-64849](../../../kev/2026/CVE-2026-64849.md)) | HIGH | MLflow: Unauthenticated full-read SSRF in webhook delivery: \_validate_webhook_url bypassed via unvalidated HTTP redirects (and DNS rebinding) | introduced 3.10.0, fixed 3.15.0 | 3.15.0 | 2026-08-17 |
| [GHSA-h7x2-h6g9-p789](https://github.com/advisories/GHSA-h7x2-h6g9-p789) (CVE-2026-71211) | HIGH | MLflow AI Gateway permits SSRF through an unvalidated api_base | introduced 3.13.0, last_affected 3.15.2 |  | 2026-08-05 |
| [GHSA-2cm6-r77w-6g96](https://github.com/advisories/GHSA-2cm6-r77w-6g96) (CVE-2026-8147) | HIGH | MLflow: trace API endpoints lack proper authorization validators | introduced 2.14.0rc0, fixed 3.13.0rc0 | 3.13.0rc0 | 2026-07-02 |
| [GHSA-5qmp-p3c4-72qj](https://github.com/advisories/GHSA-5qmp-p3c4-72qj) (CVE-2026-10803) | LOW | MLflow: Deterministic sampling in dataset digest enables predictable collisions | introduced 0, fixed 3.10.1 | 3.10.1 | 2026-06-04 |
| [GHSA-g35p-px32-whv6](https://github.com/advisories/GHSA-g35p-px32-whv6) (CVE-2026-4035) | CRITICAL | MLflow: Environment variable injection in AI Gateway secrets enables server-side credential exfiltration | introduced 0, fixed 3.11.0 | 3.11.0 | 2026-06-03 |
| [GHSA-r5m9-wm49-959f](https://github.com/advisories/GHSA-r5m9-wm49-959f) (CVE-2026-3198) | MODERATE | MLflow: Any authenticated user can enumerate all gateway secrets, endpoints, and model definitions | introduced 0, fixed 3.11.0rc0 | 3.11.0rc0 | 2026-06-02 |
| [GHSA-8c7q-86fq-vvmh](https://github.com/advisories/GHSA-8c7q-86fq-vvmh) (CVE-2026-2651) | CRITICAL | MLflow allows unauthorized access to multipart upload endpoints when the \`--serve-artifacts\` mode is enabled | introduced 0, fixed 3.10.0 | 3.10.0 | 2026-05-26 |
| [GHSA-w5xq-c4pf-ghq7](https://github.com/advisories/GHSA-w5xq-c4pf-ghq7) (CVE-2026-2734) | MODERATE | MLflow authenticated users can enumerate any registered model versions due to lack of per-model permissions checks | introduced 0, fixed 3.10.0 | 3.10.0 | 2026-05-21 |
| [GHSA-67c5-x5mf-rppq](https://github.com/advisories/GHSA-67c5-x5mf-rppq) (CVE-2026-2611) | CRITICAL | MLflow: Improper Origin Validation in MLflow Assistant /ajax-api Endpoints Enables Browser-Mediated Local Command Execution | introduced 3.9.0, fixed 3.10.0; versions 3.9.0 | 3.10.0 | 2026-05-19 |
| [GHSA-f2m9-wcf4-cwwx](https://github.com/advisories/GHSA-f2m9-wcf4-cwwx) (CVE-2026-4137) | HIGH | MLFlow Creates a Temporary File With Insecure Permissions | introduced 1.26.0, fixed 3.11.0 | 3.11.0 | 2026-05-18 |
| [GHSA-75cm-x2w3-8mgf](https://github.com/advisories/GHSA-75cm-x2w3-8mgf) (CVE-2026-2652) | HIGH | MLflow: unauthenticated access to certain FastAPI routes | introduced 0, fixed 3.11.0 | 3.11.0 | 2026-05-15 |
| [GHSA-42h5-h8qh-vv9v](https://github.com/advisories/GHSA-42h5-h8qh-vv9v) (CVE-2026-2614) | HIGH | MLflow allows an unauthenticated remote attacker to read arbitrary files from the server's filesystem | introduced 0, fixed 3.10.0 | 3.10.0 | 2026-05-11 |
| [GHSA-65h7-c7c4-mghx](https://github.com/advisories/GHSA-65h7-c7c4-mghx) (CVE-2026-2393) | HIGH | MLflow Has a Server-Side Request Forgery (SSRF) Vulnerability | introduced 0, fixed 3.9.0 | 3.9.0 | 2026-05-11 |
| [GHSA-46r5-x6jq-v8g6](https://github.com/advisories/GHSA-46r5-x6jq-v8g6) (CVE-2026-33866) | MODERATE | MLflow is vulnerable to an authorization bypass affecting the AJAX endpoint | introduced 0, fixed 3.11.0rc0 | 3.11.0rc0 | 2026-04-07 |
| [GHSA-fh64-r2vc-xvhr](https://github.com/advisories/GHSA-fh64-r2vc-xvhr) (CVE-2026-33865) | MODERATE | MLflow is vulnerable to Stored Cross-Site Scripting (XSS) caused by unsafe parsing of YAML-based MLmodel artifacts in its web interface | introduced 0, fixed 3.11.1 | 3.11.1 | 2026-04-07 |
| [GHSA-7qhf-v65m-g5f3](https://github.com/advisories/GHSA-7qhf-v65m-g5f3) (CVE-2026-0545) | CRITICAL | mlflow: FastAPI job endpoints under \`/ajax-api/3.0/jobs/\*\` are not protected by authentication or authorization | introduced 0, last_affected 3.10.1 |  | 2026-04-03 |
| [GHSA-rvhj-8chj-8v3c](https://github.com/advisories/GHSA-rvhj-8chj-8v3c) (CVE-2026-0596) | CRITICAL | Mlflow: Command Injection when serving models with enable_mlserver=True | introduced 0, fixed 3.9.0 | 3.9.0 | 2026-03-31 |
| [GHSA-r23q-823p-vmf7](https://github.com/advisories/GHSA-r23q-823p-vmf7) (CVE-2025-15379) | CRITICAL | MLflow Command Injection vulnerability | introduced 0, fixed 3.8.1 | 3.8.1 | 2026-03-30 |
| [GHSA-vhcx-3pq2-4fvc](https://github.com/advisories/GHSA-vhcx-3pq2-4fvc) (CVE-2025-15036) | CRITICAL | MLFlow path traversal vulnerability | introduced 0, fixed 3.9.0rc0 | 3.9.0rc0 | 2026-03-30 |
| [GHSA-g6pg-52vf-843h](https://github.com/advisories/GHSA-g6pg-52vf-843h) (CVE-2025-15381) | HIGH | MLFlow allows Tracing + Assessments Access | introduced 0, last_affected 3.8.1 |  | 2026-03-27 |
| [GHSA-fhff-qmm8-h2fp](https://github.com/advisories/GHSA-fhff-qmm8-h2fp) (CVE-2025-15031) | HIGH | Arbitrary file write via tar traversal in mlflow | introduced 0, fixed 3.9.0rc0 | 3.9.0rc0 | 2026-03-19 |
| [GHSA-xch3-2f9x-wh9f](https://github.com/advisories/GHSA-xch3-2f9x-wh9f) (CVE-2025-14287) | HIGH | MLflow has a command injection in mlflow/sagemaker/\_\_init\_\_.py | introduced 0, fixed 3.8.0rc0 | 3.8.0rc0 | 2026-03-16 |
| [GHSA-gq3w-7jj3-x7gr](https://github.com/advisories/GHSA-gq3w-7jj3-x7gr) (CVE-2026-2635) | CRITICAL | MLflow Use of Default Password Authentication Bypass Vulnerability | introduced 0, fixed 3.8.0rc0 | 3.8.0rc0 | 2026-02-21 |
| [GHSA-q2r8-vmq7-fpx2](https://github.com/advisories/GHSA-q2r8-vmq7-fpx2) (CVE-2026-2033) | HIGH | MLflow Tracking Server Artifact Handler Directory Traversal Remote Code Execution Vulnerability | introduced 0, fixed 3.8.0rc0 | 3.8.0rc0 | 2026-02-21 |
| [GHSA-4x5p-f36r-mxxr](https://github.com/advisories/GHSA-4x5p-f36r-mxxr) (CVE-2025-10279) | HIGH | mlflow Creates of Temporary File in Directory with Insecure Permissions | introduced 0, fixed 3.4.0rc0 | 3.4.0rc0 | 2026-02-02 |
| [GHSA-pgqp-8h46-6x4j](https://github.com/advisories/GHSA-pgqp-8h46-6x4j) (CVE-2025-14279) | HIGH | MLFlow is vulnerable to DNS rebinding attacks due to a lack of Origin header validation | introduced 0, fixed 3.5.0 | 3.5.0 | 2026-01-12 |
| [GHSA-5cvj-7rg6-jggj](https://github.com/advisories/GHSA-5cvj-7rg6-jggj) (CVE-2025-11201) | HIGH | MLflow Tracking Server Model Creation Directory Traversal Remote Code Execution Vulnerability | introduced 3.0.0rc0, fixed 3.0.0 | 3.0.0 | 2025-10-29 |
| [GHSA-5cvj-7rg6-jggj](https://github.com/advisories/GHSA-5cvj-7rg6-jggj) (CVE-2025-11201) | HIGH | MLflow Tracking Server Model Creation Directory Traversal Remote Code Execution Vulnerability | introduced 0, fixed 2.22.4 | 2.22.4 | 2025-10-29 |
| [GHSA-6xj8-rrqx-r4cv](https://github.com/advisories/GHSA-6xj8-rrqx-r4cv) (CVE-2025-11200) | HIGH | MLflow Weak Password Requirements Authentication Bypass Vulnerability | introduced 0, fixed 2.22.0rc0 | 2.22.0rc0 | 2025-10-29 |
| [GHSA-wxj7-3fx5-pp9m](https://github.com/advisories/GHSA-wxj7-3fx5-pp9m) (CVE-2025-52967) | MODERATE | MLFlow SSRF via gateway_proxy_handler | introduced 3.0.0rc0, fixed 3.1.0 | 3.1.0 | 2025-06-23 |
| [GHSA-wxj7-3fx5-pp9m](https://github.com/advisories/GHSA-wxj7-3fx5-pp9m) (CVE-2025-52967) | MODERATE | MLFlow SSRF via gateway_proxy_handler | introduced 0, fixed 2.22.2 | 2.22.2 | 2025-06-23 |
| [GHSA-4rj2-9gcx-5qhx](https://github.com/advisories/GHSA-4rj2-9gcx-5qhx) (CVE-2025-1474) | LOW | MLflow has Weak Password Requirements | introduced 0, fixed 2.19.0 | 2.19.0 | 2025-03-20 |
| [GHSA-969w-gqqr-g6j3](https://github.com/advisories/GHSA-969w-gqqr-g6j3) (CVE-2025-1473) | MODERATE | MLflow Cross-Site Request Forgery (CSRF) vulnerability | introduced 2.17.0, fixed 2.20.3 | 2.20.3 | 2025-03-20 |
| [GHSA-49m6-vrr9-2cqm](https://github.com/advisories/GHSA-49m6-vrr9-2cqm) (CVE-2025-0453) | MODERATE | MLflow Uncontrolled Resource Consumption vulnerability | introduced 0, last_affected 2.17.2 |  | 2025-03-20 |
| [GHSA-4rqf-8pfm-p36r](https://github.com/advisories/GHSA-4rqf-8pfm-p36r) (CVE-2024-8859) | HIGH | MLflow has a Local File Read/Path Traversal in dbfs | introduced 0, fixed 2.17.0rc0 | 2.17.0rc0 | 2025-03-20 |
| [GHSA-q3gw-8236-5jw4](https://github.com/advisories/GHSA-q3gw-8236-5jw4) (CVE-2024-6838) | MODERATE | MLflow Uncontrolled Resource Consumption vulnerability | introduced 0, last_affected 2.13.2 |  | 2025-03-20 |
| [GHSA-qpgc-w4mg-6v92](https://github.com/advisories/GHSA-qpgc-w4mg-6v92) (CVE-2024-27134) | HIGH | MLflow's excessive directory permissions allow local privilege escalation | introduced 0, fixed 2.16.0 | 2.16.0 | 2024-11-25 |
| [GHSA-8f8q-q2j7-7j2m](https://github.com/advisories/GHSA-8f8q-q2j7-7j2m) (CVE-2024-3099) | MODERATE | Undefined Behavior in mlflow | introduced 0, fixed 2.11.3 | 2.11.3 | 2024-06-06 |
| [GHSA-j46q-5pxx-8vmw](https://github.com/advisories/GHSA-j46q-5pxx-8vmw) (CVE-2024-2928) | HIGH | Local File Inclusion in mlflow | introduced 0, fixed 2.11.3 | 2.11.3 | 2024-06-06 |
| [GHSA-5q6c-ffvg-xcm9](https://github.com/advisories/GHSA-5q6c-ffvg-xcm9) (CVE-2024-0520) | CRITICAL | Remote code execution in mlflow | introduced 0, fixed 2.9.0 | 2.9.0 | 2024-06-06 |
| [GHSA-cv6c-7963-wxcg](https://github.com/advisories/GHSA-cv6c-7963-wxcg) (CVE-2024-37060) | HIGH | MLFlow unsafe deserialization | introduced 1.27.0, last_affected 2.14.1 |  | 2024-06-04 |
| [GHSA-cwgg-w6mp-w9hg](https://github.com/advisories/GHSA-cwgg-w6mp-w9hg) (CVE-2024-37058) | HIGH | MLFlow unsafe deserialization | introduced 2.5.0, last_affected 2.14.1 |  | 2024-06-04 |
| [GHSA-j8mg-pqc5-x9gj](https://github.com/advisories/GHSA-j8mg-pqc5-x9gj) (CVE-2024-37057) | HIGH | MLFlow unsafe deserialization | introduced 2.0.0rc0, last_affected 2.14.1 |  | 2024-06-04 |
| [GHSA-pqcv-qw2r-r859](https://github.com/advisories/GHSA-pqcv-qw2r-r859) (CVE-2024-37061) | HIGH | MLFlow improper input validation | introduced 1.11.0, last_affected 2.13.1 |  | 2024-06-04 |
| [GHSA-wf7f-8fxf-xfxc](https://github.com/advisories/GHSA-wf7f-8fxf-xfxc) (CVE-2024-37059) | HIGH | MLFlow unsafe deserialization | introduced 0.5.0, last_affected 3.4.0 |  | 2024-06-04 |
| [GHSA-43c4-9qgj-x742](https://github.com/advisories/GHSA-43c4-9qgj-x742) (CVE-2024-37053) | HIGH | MLFlow unsafe deserialization | introduced 1.1.0, last_affected 2.14.1 |  | 2024-06-04 |
| [GHSA-76cg-cfhx-373f](https://github.com/advisories/GHSA-76cg-cfhx-373f) (CVE-2024-37052) | HIGH | MLFlow unsafe deserialization | introduced 1.1.0, last_affected 2.14.1 |  | 2024-06-04 |
| [GHSA-7p8j-qv6x-f4g4](https://github.com/advisories/GHSA-7p8j-qv6x-f4g4) (CVE-2024-37056) | HIGH | MLFlow unsafe deserialization | introduced 1.23.0, last_affected 2.14.1 |  | 2024-06-04 |
| [GHSA-ghv6-9r9j-wh4j](https://github.com/advisories/GHSA-ghv6-9r9j-wh4j) (CVE-2024-37054) | HIGH | MLFlow unsafe deserialization | introduced 0.9.0, last_affected 2.14.1 |  | 2024-06-04 |
| [GHSA-x38x-g6gr-jqff](https://github.com/advisories/GHSA-x38x-g6gr-jqff) (CVE-2024-37055) | HIGH | MLFlow unsafe deserialization | introduced 1.24.0, last_affected 2.14.1 |  | 2024-06-04 |
| [GHSA-p4jx-q62p-x5jr](https://github.com/advisories/GHSA-p4jx-q62p-x5jr) (CVE-2024-4263) | MODERATE | MLflow allows low privilege users to delete any artifact | introduced 0, fixed 2.10.1 | 2.10.1 | 2024-05-16 |
| [GHSA-rfqq-wq6w-72jm](https://github.com/advisories/GHSA-rfqq-wq6w-72jm) (CVE-2024-3848) | HIGH | MLflow has a Local File Read/Path Traversal bypass | introduced 2.9.2, fixed 2.12.1 | 2.12.1 | 2024-05-16 |
| [GHSA-hq88-wg7q-gp4g](https://github.com/advisories/GHSA-hq88-wg7q-gp4g) (CVE-2024-3573) | CRITICAL | mlflow vulnerable to Path Traversal | introduced 0, fixed 2.10.0 | 2.10.0 | 2024-04-16 |
| [GHSA-5mvj-wmgj-7q8c](https://github.com/advisories/GHSA-5mvj-wmgj-7q8c) (CVE-2024-1560) | HIGH | mlflow vulnerable to Path Traversal | introduced 0, last_affected 2.9.2 |  | 2024-04-16 |
| [GHSA-f42m-mvfv-cgw5](https://github.com/advisories/GHSA-f42m-mvfv-cgw5) (CVE-2024-1593) | HIGH | mlflow vulnerable to Path Traversal | introduced 0, last_affected 2.9.2 |  | 2024-04-16 |
| [GHSA-j62r-wxqq-f3gf](https://github.com/advisories/GHSA-j62r-wxqq-f3gf) (CVE-2024-1558) | HIGH | mlflow vulnerable to Path Traversal | introduced 0, fixed 2.12.1 | 2.12.1 | 2024-04-16 |
| [GHSA-m49c-5c52-6696](https://github.com/advisories/GHSA-m49c-5c52-6696) (CVE-2024-1594) | HIGH | mlflow vulnerable to Path Traversal | introduced 0, last_affected 2.9.2 |  | 2024-04-16 |
| [GHSA-f82r-jj5r-6g97](https://github.com/advisories/GHSA-f82r-jj5r-6g97) (CVE-2024-1483) | HIGH | mlflow Path Traversal vulnerability | introduced 0, fixed 2.12.1 | 2.12.1 | 2024-04-16 |
| [GHSA-3v79-q7ph-j75h](https://github.com/advisories/GHSA-3v79-q7ph-j75h) (CVE-2024-27133) | CRITICAL | MLFlow Cross-site Scripting vulnerability leads to client-side Remote Code Execution | introduced 0, fixed 2.10.0 | 2.10.0 | 2024-02-24 |
| [GHSA-6749-m5cp-6cg7](https://github.com/advisories/GHSA-6749-m5cp-6cg7) (CVE-2024-27132) | CRITICAL | Cross-site Scripting in MLFlow | introduced 0, fixed 2.10.0 | 2.10.0 | 2024-02-24 |
| [GHSA-59v3-898r-qwhj](https://github.com/advisories/GHSA-59v3-898r-qwhj) (CVE-2023-6974) | CRITICAL | MLflow Server-Side Request Forgery (SSRF) | introduced 0, fixed 2.9.2 | 2.9.2 | 2023-12-20 |
| [GHSA-5r3q-93q3-f978](https://github.com/advisories/GHSA-5r3q-93q3-f978) (CVE-2023-6909) | HIGH | MLflow Path Traversal Vulnerability | introduced 0, fixed 2.9.2 | 2.9.2 | 2023-12-20 |
| [GHSA-hh8p-p8mp-gqhm](https://github.com/advisories/GHSA-hh8p-p8mp-gqhm) (CVE-2023-6975) | CRITICAL | MLFlow Path Traversal Vulnerability | introduced 0, fixed 2.9.2 | 2.9.2 | 2023-12-20 |
| [GHSA-qg8p-32gr-gh6x](https://github.com/advisories/GHSA-qg8p-32gr-gh6x) (CVE-2023-6977) | HIGH | MLflow Local File Disclosure Vulnerability | introduced 0, fixed 2.9.2 | 2.9.2 | 2023-12-20 |
| [GHSA-wv8q-4f85-2p8p](https://github.com/advisories/GHSA-wv8q-4f85-2p8p) (CVE-2023-6976) | HIGH | MLflow Path Traversal Vulnerability | introduced 0, fixed 2.9.2 | 2.9.2 | 2023-12-20 |
| [GHSA-hvc6-42vf-jhf8](https://github.com/advisories/GHSA-hvc6-42vf-jhf8) (CVE-2023-6940) | HIGH | mlflow Command Injection vulnerability | introduced 0, fixed 2.9.2 | 2.9.2 | 2023-12-19 |
| [GHSA-554w-xh4j-8w64](https://github.com/advisories/GHSA-554w-xh4j-8w64) (CVE-2023-6831) | CRITICAL | Path traversal in MLflow | introduced 0, fixed 2.9.2 | 2.9.2 | 2023-12-15 |
| [GHSA-v945-r3rc-6fjm](https://github.com/advisories/GHSA-v945-r3rc-6fjm) (CVE-2023-6753) | HIGH | Path traversal in MLflow | introduced 0, fixed 2.9.2 | 2.9.2 | 2023-12-13 |
| [GHSA-cxfr-5q3r-2rc2](https://github.com/advisories/GHSA-cxfr-5q3r-2rc2) (CVE-2023-6709) | HIGH | Jinja2 template injection in mlflow | introduced 0, fixed 2.9.2 | 2.9.2 | 2023-12-12 |
| [GHSA-vwhf-3v6x-wff8](https://github.com/advisories/GHSA-vwhf-3v6x-wff8) (CVE-2023-6568) | MODERATE | Cross-site Scripting (XSS) in MLflow | introduced 0, fixed 2.9.0 | 2.9.0 | 2023-12-07 |
| [GHSA-wqxf-447m-6f5f](https://github.com/advisories/GHSA-wqxf-447m-6f5f) (CVE-2023-43472) | HIGH | Information exposure in MLflow | introduced 0, fixed 2.9.0 | 2.9.0 | 2023-12-05 |
| [GHSA-4qq5-mxxx-m6gg](https://github.com/advisories/GHSA-4qq5-mxxx-m6gg) (CVE-2023-6014) | CRITICAL | MLflow authentication requirement bypass can allow a user to arbitrarily create an account | introduced 0, fixed 2.8.0 | 2.8.0 | 2023-11-16 |
| [GHSA-5p3h-7fwh-92rc](https://github.com/advisories/GHSA-5p3h-7fwh-92rc) (CVE-2023-6018) | CRITICAL | Remote Code Execution due to Full Controled File Write in mlflow | introduced 0, fixed 2.9.2 | 2.9.2 | 2023-11-16 |
| [GHSA-f798-qm4r-23r5](https://github.com/advisories/GHSA-f798-qm4r-23r5) (CVE-2023-6015) | CRITICAL | MLflow allowed arbitrary files to be PUT onto the server | introduced 0, fixed 2.8.1 | 2.8.1 | 2023-11-16 |
| [GHSA-ffw3-6378-cqgp](https://github.com/advisories/GHSA-ffw3-6378-cqgp) (CVE-2023-4033) | HIGH | mlflow vulnerable to OS Command Injection | introduced 0, fixed 2.6.0 | 2.6.0 | 2023-08-01 |
| [GHSA-fmxj-6h9g-6vw3](https://github.com/advisories/GHSA-fmxj-6h9g-6vw3) (CVE-2023-3765) | CRITICAL | MLflow Path Traversal vulnerability | introduced 0, fixed 2.5.0 | 2.5.0 | 2023-07-19 |
| [GHSA-wjq3-7jxx-whj9](https://github.com/advisories/GHSA-wjq3-7jxx-whj9) (CVE-2023-2780) | CRITICAL | mlflow Path Traversal vulnerability | introduced 0, fixed 2.3.0 | 2.3.0 | 2023-05-17 |
| [GHSA-wc6j-5g83-xfm6](https://github.com/advisories/GHSA-wc6j-5g83-xfm6) (CVE-2023-30172) | HIGH | mflow vulnerable to directory traversal | introduced 0, fixed 2.0.0rc0 | 2.0.0rc0 | 2023-05-11 |
| [GHSA-83fm-w79m-64r5](https://github.com/advisories/GHSA-83fm-w79m-64r5) | CRITICAL | Remote file access vulnerability in \`mlflow server\` and \`mlflow ui\` CLIs | introduced 0, fixed 2.3.1 | 2.3.1 | 2023-05-01 |
| [GHSA-x422-6qhv-p29g](https://github.com/advisories/GHSA-x422-6qhv-p29g) (CVE-2023-2356) | HIGH | Relative path traversal in mlflow | introduced 0, fixed 2.3.1 | 2.3.1 | 2023-04-28 |
| [GHSA-wp72-7hj9-5265](https://github.com/advisories/GHSA-wp72-7hj9-5265) (CVE-2023-1176) | MODERATE | Remote file existence check vulnerability in \`mlflow server\` and \`mlflow ui\` CLIs | introduced 0, fixed 2.2.1 | 2.2.1 | 2023-03-24 |
| [GHSA-xg73-94fp-g449](https://github.com/advisories/GHSA-xg73-94fp-g449) (CVE-2023-1177) | CRITICAL | mlflow is vulnerable to remote file access in \`mlflow server\` and \`mlflow ui\` CLIs | introduced 0, fixed 2.2.1 | 2.2.1 | 2023-03-24 |
| [GHSA-vqj2-4v8m-8vrq](https://github.com/advisories/GHSA-vqj2-4v8m-8vrq) (CVE-2022-0736) | HIGH | Insecure Temporary File in mlflow | introduced 0, fixed 1.23.1 | 1.23.1 | 2022-02-24 |
