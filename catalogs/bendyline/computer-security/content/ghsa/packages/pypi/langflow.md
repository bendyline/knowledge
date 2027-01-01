---
id: "ghsa-package-pypi-langflow"
title: "langflow"
aliases:
  - "PyPI/langflow"
  - "langflow (PyPI)"
  - "pkg:pypi/langflow"
ghsaPackage:
  ecosystem: "PyPI"
  name: "langflow"
  advisories: 48
  critical: 17
  moderate: 7
  high: 20
  low: 4
  latest: "2026-10-07"
---

# langflow

Security advisories reviewed by GitHub for the PyPI package langflow: 48 advisories (17 critical, 20 high, 7 moderate, 4 low), most recently published 2026-10-07. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=langflow>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-w794-rj3p-xv45](../../2026/10/GHSA-w794-rj3p-xv45.md) (CVE-2026-105697) | CRITICAL | Langflow: OS command injection (RCE) via arbitrary command in MCP stdio server configuration | introduced 1.1.2, fixed 1.10.3 | 1.10.3 | 2026-10-07 |
| [GHSA-gh98-4phw-6fmw](https://github.com/advisories/GHSA-gh98-4phw-6fmw) (CVE-2026-105698) | MODERATE | Langflow : Cross-user flow access and vertex execution via deprecated /api/v1/build/\{flow_id\}/vertices endpoints | introduced 1.0.0, fixed 1.10.1 | 1.10.1 | 2026-10-07 |
| [GHSA-4hmc-cfm3-w43c](../../2026/10/GHSA-4hmc-cfm3-w43c.md) (CVE-2026-105699) | HIGH | Langflow has Authenticated Cross-Project File Disclosure via Unscoped MCP Resource Handlers | introduced 1.6.8, fixed 1.9.1 | 1.9.1 | 2026-10-07 |
| [GHSA-4f6c-2vvp-gw82](../../2026/10/GHSA-4f6c-2vvp-gw82.md) (CVE-2026-105741) | HIGH | Langflow: IP Spoofing Bypass via \`X-Forwarded-For\` Allowing Remote Configuration Write | introduced 1.5.0, fixed 1.10.3 | 1.10.3 | 2026-10-07 |
| [GHSA-j8f7-x8jm-wmm4](https://github.com/advisories/GHSA-j8f7-x8jm-wmm4) | MODERATE | Langflow: SSRF in URL-taking components (protection disabled by default / warn-only, not applied to RSS, SearXNG, Web Search, Home Assistant, Glean, Docling) | introduced 0, fixed 1.10.3 | 1.10.3 | 2026-10-06 |
| [GHSA-8qpj-27x8-pwpq](../../2026/10/GHSA-8qpj-27x8-pwpq.md) (CVE-2026-10561) | CRITICAL | Langflow: PythonREPLComponent executes unsandboxed Python code, enabling authenticated RCE and privilege escalation | introduced 0, fixed 1.10.1 | 1.10.1 | 2026-10-06 |
| [GHSA-jxw3-mjmx-3pqm](../../2026/10/GHSA-jxw3-mjmx-3pqm.md) (CVE-2026-9205) | CRITICAL | Langflow: Weak Fernet Key via random.seed() | introduced 0, fixed 1.10.1 | 1.10.1 | 2026-10-05 |
| [GHSA-cf6m-vc3m-7cgm](../../2026/10/GHSA-cf6m-vc3m-7cgm.md) (CVE-2026-8505) | CRITICAL | Langflow: Unauthenticated Flow Execution via Webhook Authentication Bypass | introduced 1.7.0, fixed 1.9.1 | 1.9.1 | 2026-10-05 |
| [GHSA-w584-2h2r-2hvf](../../2026/10/GHSA-w584-2h2r-2hvf.md) (CVE-2026-51886) | HIGH | Langflow: Title Authenticated Remote Code Execution in validate_code via Malicious Decorators Description | introduced 1.7.2, fixed 1.10.1 | 1.10.1 | 2026-10-05 |
| [GHSA-9fpm-3445-2vx4](../../2026/10/GHSA-9fpm-3445-2vx4.md) (CVE-2026-7700) | HIGH | Langflow: Prompt injection in Langflow Smart Transform can lead to code execution | introduced 1.3.0, fixed 1.10.3 | 1.10.3 | 2026-10-05 |
| [GHSA-qqw9-2vj9-hx7r](https://github.com/advisories/GHSA-qqw9-2vj9-hx7r) (withdrawn) | HIGH | Duplicate Advisory: Title Authenticated Remote Code Execution in validate_code via Malicious Decorators Description | introduced 1.7.2 |  | 2026-10-02 |
| [GHSA-9pw3-x84f-xcwf](https://github.com/advisories/GHSA-9pw3-x84f-xcwf) (withdrawn) | HIGH | Duplicate Advisory: Langflow: Weak Fernet Key via random.seed() | introduced 0, last_affected 1.10.0 |  | 2026-08-05 |
| [GHSA-9cc5-j3qq-69gv](https://github.com/advisories/GHSA-9cc5-j3qq-69gv) (withdrawn) | CRITICAL | Duplicate Advisory: Unauthenticated Flow Execution via Webhook Authentication Bypass | introduced 1.7.0, last_affected 1.9.0 |  | 2026-07-17 |
| [GHSA-v798-mcc6-2m3m](https://github.com/advisories/GHSA-v798-mcc6-2m3m) (CVE-2026-7873) | CRITICAL | Langflow: Code Injection Vulnerability in Code Validation Endpoint | introduced 1.0.0, fixed 1.10.1.rc0 | 1.10.1.rc0 | 2026-06-30 |
| [GHSA-ccv6-r384-xp75](https://github.com/advisories/GHSA-ccv6-r384-xp75) (CVE-2026-55447) | CRITICAL | Langflow: BaseFileComponent-based nodes arbitrary file read with RCE exploit | introduced 0, fixed 1.9.2 | 1.9.2 | 2026-06-19 |
| [GHSA-qwqc-p3q8-wcg9](https://github.com/advisories/GHSA-qwqc-p3q8-wcg9) (CVE-2026-55446) | HIGH | Langflow: Unauthenticated DoS through multipart form boundary file upload | introduced 0, fixed 1.0.19 | 1.0.19 | 2026-06-19 |
| [GHSA-7hw8-6q6r-4276](https://github.com/advisories/GHSA-7hw8-6q6r-4276) (CVE-2026-55423) | MODERATE | Langflow: Logout button does not clear session | introduced 0, fixed 1.7.0 | 1.7.0 | 2026-06-19 |
| [GHSA-qrpv-q767-xqq2](https://github.com/advisories/GHSA-qrpv-q767-xqq2) (CVE-2026-55255) (known exploited: [CVE-2026-55255](../../../kev/2026/CVE-2026-55255.md)) | HIGH | Langflow: IDOR Vulnerability in \`/api/v1/responses\` Endpoint Allows Authenticated Attackers to Access Another User's Flow | introduced 0, fixed 1.9.1 | 1.9.1 | 2026-06-19 |
| [GHSA-x223-p2gf-v735](https://github.com/advisories/GHSA-x223-p2gf-v735) (CVE-2026-55450) | CRITICAL | Langflow: Unauthenticated file upload leads to DoS (space exhaustion) and information leak | introduced 0, fixed 1.9.1 | 1.9.1 | 2026-06-17 |
| [GHSA-rcjh-r59h-gq37](https://github.com/advisories/GHSA-rcjh-r59h-gq37) (CVE-2026-48520) | MODERATE | Langflow: Unauthenticated Shareable Playground arbitrary local or S3 file read | introduced 0, fixed 1.10.0 | 1.10.0 | 2026-06-16 |
| [GHSA-v5ff-9q35-q26f](https://github.com/advisories/GHSA-v5ff-9q35-q26f) (CVE-2026-48519) | CRITICAL | Langflow: Unauthenticated RCE in Shareable Playgrounds | introduced 0, fixed 1.9.2 | 1.9.2 | 2026-06-16 |
| [GHSA-79ph-745m-6wxq](https://github.com/advisories/GHSA-79ph-745m-6wxq) (CVE-2026-42867) | MODERATE | Langflow: Path Traversal in Knowledge Bases API via Creation Endpoint | introduced 0, fixed 1.9.0 | 1.9.0 | 2026-06-16 |
| [GHSA-9c59-2mvc-vfr8](https://github.com/advisories/GHSA-9c59-2mvc-vfr8) (CVE-2026-33760) | HIGH | Langflow: IDOR/BOLA in Monitor API — Missing Ownership Enforcement on 7 Endpoints | introduced 0, fixed 1.9.0 | 1.9.0 | 2026-06-16 |
| [GHSA-9whx-c884-c68q](https://github.com/advisories/GHSA-9whx-c884-c68q) (CVE-2026-42048) | CRITICAL | Langflow Knowledge Bases API is Vulnerable to Path Traversal | introduced 0, fixed 1.9.0 | 1.9.0 | 2026-05-05 |
| [GHSA-hhxr-7j22-694r](https://github.com/advisories/GHSA-hhxr-7j22-694r) (withdrawn) | LOW | Duplicate Advisory: Prompt injection in Langflow Smart Transform can lead to code execution | introduced 1.3.0 |  | 2026-05-03 |
| [GHSA-9jpj-cph8-w449](https://github.com/advisories/GHSA-9jpj-cph8-w449) (CVE-2026-6598) | LOW | Langflow: Cleartext Storage of Authentication Settings in Project Creation Endpoint | introduced 0, fixed 1.9.1 | 1.9.1 | 2026-04-20 |
| [GHSA-v66p-f7x3-4794](https://github.com/advisories/GHSA-v66p-f7x3-4794) (CVE-2026-6599) | LOW | Langflow vulnerable to injection | introduced 0, last_affected 1.8.3 |  | 2026-04-20 |
| [GHSA-5jjf-wcvf-923w](https://github.com/advisories/GHSA-5jjf-wcvf-923w) (CVE-2026-6597) | LOW | Langflow has an Information Leak through Incomplete API Key Redaction | introduced 0, last_affected 1.8.3 |  | 2026-04-20 |
| [GHSA-8c4j-f57c-35cf](https://github.com/advisories/GHSA-8c4j-f57c-35cf) (CVE-2026-34046) | HIGH | Langflow: Authenticated Users Can Read, Modify, and Delete Any Flow via Missing Ownership Check | introduced 0, fixed 1.5.1 | 1.5.1 | 2026-03-27 |
| [GHSA-v8hw-mh8c-jxfc](https://github.com/advisories/GHSA-v8hw-mh8c-jxfc) (CVE-2026-33873) | CRITICAL | Langflow has Authenticated Code Execution in Agentic Assistant Validation | introduced 0, fixed 1.9.0 | 1.9.0 | 2026-03-26 |
| [GHSA-ph9w-r52h-28p7](https://github.com/advisories/GHSA-ph9w-r52h-28p7) (CVE-2026-33497) | HIGH | langflow: /profile_pictures/\{folder_name\}/\{file_name\} endpoint file reading | introduced 0, fixed 1.7.1 | 1.7.1 | 2026-03-20 |
| [GHSA-7grx-3xcx-2xv5](https://github.com/advisories/GHSA-7grx-3xcx-2xv5) (CVE-2026-33484) | HIGH | langflow has Unauthenticated IDOR on Image Downloads | introduced 1.0.0, fixed 1.9.0 | 1.9.0 | 2026-03-20 |
| [GHSA-g2j9-7rj2-gm6c](https://github.com/advisories/GHSA-g2j9-7rj2-gm6c) (CVE-2026-33309) | CRITICAL | Langflow has an Arbitrary File Write (RCE) via v2 API | introduced 1.2.0, fixed 1.9.0 | 1.9.0 | 2026-03-19 |
| [GHSA-rf6x-r45m-xv3w](https://github.com/advisories/GHSA-rf6x-r45m-xv3w) (CVE-2026-33053) | HIGH | Langflow is Missing Ownership Verification in API Key Deletion (IDOR) | introduced 0, fixed 1.9.0 | 1.9.0 | 2026-03-18 |
| [GHSA-vwmf-pq79-vjvx](https://github.com/advisories/GHSA-vwmf-pq79-vjvx) (CVE-2026-33017) (known exploited: [CVE-2026-33017](../../../kev/2026/CVE-2026-33017.md)) | CRITICAL | Unauthenticated Remote Code Execution in Langflow via Public Flow Build Endpoint | introduced 0, fixed 1.9.0 | 1.9.0 | 2026-03-17 |
| [GHSA-3645-fxcv-hqr4](https://github.com/advisories/GHSA-3645-fxcv-hqr4) (CVE-2026-27966) | CRITICAL | Langflow has Remote Code Execution in CSV Agent | introduced 0, last_affected 1.8.0rc2 |  | 2026-02-27 |
| [GHSA-g22f-v6f7-2hrh](https://github.com/advisories/GHSA-g22f-v6f7-2hrh) (CVE-2026-0770) (known exploited: [CVE-2026-0770](../../../kev/2026/CVE-2026-0770.md)) | HIGH | Langflow affected by Remote Code Execution via validate_code() exec() | introduced 0, last_affected 1.7.3 |  | 2026-01-23 |
| [GHSA-c5cp-vx83-jhqx](https://github.com/advisories/GHSA-c5cp-vx83-jhqx) (CVE-2026-21445) | HIGH | Langflow Missing Authentication on Critical API Endpoints | introduced 0, fixed 1.7.1 | 1.7.1 | 2026-01-02 |
| [GHSA-f43r-cc68-gpx4](https://github.com/advisories/GHSA-f43r-cc68-gpx4) (CVE-2025-68478) | HIGH | External Control of File Name or Path in Langflow | introduced 0, fixed 1.7.1 | 1.7.1 | 2025-12-19 |
| [GHSA-5993-7p27-66g5](https://github.com/advisories/GHSA-5993-7p27-66g5) (CVE-2025-68477) | HIGH | Langflow vulnerable to Server-Side Request Forgery | introduced 0, fixed 1.7.1 | 1.7.1 | 2025-12-19 |
| [GHSA-577h-p2hh-v4mv](https://github.com/advisories/GHSA-577h-p2hh-v4mv) (CVE-2025-34291) (known exploited: [CVE-2025-34291](../../../kev/2026/CVE-2025-34291.md)) | CRITICAL | Langflow CORS misconfiguration enables Account Takeover and RCE | introduced 0, fixed 1.7.0 | 1.7.0 | 2025-12-06 |
| [GHSA-4gv9-mp8m-592r](https://github.com/advisories/GHSA-4gv9-mp8m-592r) (CVE-2025-57760) | HIGH | Langflow Vulnerable to Privilege Escalation via CLI Superuser Creation (Post-RCE) | introduced 0, fixed 1.5.1 | 1.5.1 | 2025-08-25 |
| [GHSA-rvqx-wpfh-mfx7](https://github.com/advisories/GHSA-rvqx-wpfh-mfx7) (CVE-2025-3248) (known exploited: [CVE-2025-3248](../../../kev/2025/CVE-2025-3248.md)) | CRITICAL | Langflow Unauth RCE | introduced 0, fixed 1.3.0 | 1.3.0 | 2025-06-17 |
| [GHSA-c995-4fw3-j39m](https://github.com/advisories/GHSA-c995-4fw3-j39m) (withdrawn) | CRITICAL | Duplicate Advisory: Langflow Vulnerable to Code Injection via the \`/api/v1/validate/code\` endpoint | introduced 0, fixed 1.3.0 | 1.3.0 | 2025-04-07 |
| [GHSA-5p5r-57fx-pmfr](https://github.com/advisories/GHSA-5p5r-57fx-pmfr) (CVE-2024-48061) | MODERATE | Langflow vulnerable to remote code execution | introduced 0, last_affected 1.0.18 |  | 2024-11-05 |
| [GHSA-56m6-4mhw-h3g5](https://github.com/advisories/GHSA-56m6-4mhw-h3g5) (CVE-2024-42835) | HIGH | langflow has vulnerability in PythonCodeTool component | introduced 0, last_affected 1.0.12 |  | 2024-10-31 |
| [GHSA-355v-2rjx-fpx7](https://github.com/advisories/GHSA-355v-2rjx-fpx7) (CVE-2024-9277) | MODERATE | Inefficient Regular Expression Complexity in langflow | introduced 0, last_affected 1.0.18 |  | 2024-09-27 |
| [GHSA-qg33-x2c5-6p44](https://github.com/advisories/GHSA-qg33-x2c5-6p44) (CVE-2024-37014) | HIGH | Langflow remote code execution vulnerability | introduced 0, fixed 1.0.15 | 1.0.15 | 2024-06-10 |
