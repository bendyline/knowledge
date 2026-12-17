---
id: "ghsa-package-pypi-langroid"
title: "langroid"
aliases:
  - "PyPI/langroid"
  - "langroid (PyPI)"
  - "pkg:pypi/langroid"
ghsaPackage:
  ecosystem: "PyPI"
  name: "langroid"
  advisories: 11
  critical: 6
  high: 5
  latest: "2026-07-06"
---

# langroid

Security advisories reviewed by GitHub for the PyPI package langroid: 11 advisories (6 critical, 5 high), most recently published 2026-07-06. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=langroid>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-2pq5-3q89-j7cc](https://github.com/advisories/GHSA-2pq5-3q89-j7cc) (CVE-2026-55615) | CRITICAL | Langroid: Neo4jChatAgent executes LLM-generated Cypher without validation (prompt-to-Cypher injection; config-conditional RCE), mirroring the SQLChatAgent bug fixed in CVE-2026-25879 | introduced 0, fixed 0.65.5 | 0.65.5 | 2026-07-06 |
| [GHSA-gjgq-w2m6-wr5q](https://github.com/advisories/GHSA-gjgq-w2m6-wr5q) (CVE-2026-54771) | HIGH | Langroid: handle_message() executes user-supplied tool JSON without sender verification | introduced 0, fixed 0.65.3 | 0.65.3 | 2026-07-06 |
| [GHSA-q9p7-wqxg-mrhc](https://github.com/advisories/GHSA-q9p7-wqxg-mrhc) (CVE-2026-54769) | CRITICAL | Langroid: Sandbox Escape to Remote Code Execution via Incomplete \`eval()\` Mitigation in TableChatAgent | introduced 0, fixed 0.65.2 | 0.65.2 | 2026-07-06 |
| [GHSA-6xc5-4r68-67fc](https://github.com/advisories/GHSA-6xc5-4r68-67fc) (CVE-2026-54760) | CRITICAL | Langroid: SQLChatAgent dangerous-function blocklist can be bypassed with quoted or schema-qualified pg_read_file calls | introduced 0, fixed 0.65.1 | 0.65.1 | 2026-07-06 |
| [GHSA-pmch-g965-grmr](https://github.com/advisories/GHSA-pmch-g965-grmr) (CVE-2026-50180) | HIGH | Langroid: SQLChatAgent \_validate_query blocklist misses pg_read_file family enabling arbitrary file read | introduced 0, fixed 0.64.0 | 0.64.0 | 2026-07-02 |
| [GHSA-fg23-3346-88f5](https://github.com/advisories/GHSA-fg23-3346-88f5) (CVE-2026-50181) | HIGH | Langroid: Path traversal in the file tools allows read/write outside configured current directory | introduced 0, fixed 0.64.0 | 0.64.0 | 2026-07-02 |
| [GHSA-mxfr-6hcw-j9rq](https://github.com/advisories/GHSA-mxfr-6hcw-j9rq) (CVE-2026-25879) | CRITICAL | Langroid has Prompt to SQL Injection, Leading to RCE | introduced 0, fixed 0.63.0 | 0.63.0 | 2026-05-27 |
| [GHSA-x34r-63hx-w57f](https://github.com/advisories/GHSA-x34r-63hx-w57f) (CVE-2026-25481) | CRITICAL | Langroid has WAF Bypass Leading to RCE in TableChatAgent | introduced 0, fixed 0.59.32 | 0.59.32 | 2026-02-02 |
| [GHSA-22c2-9gwg-mj59](https://github.com/advisories/GHSA-22c2-9gwg-mj59) (CVE-2025-46725) | HIGH | Langroid has a Code Injection vulnerability in LanceDocChatAgent through vector_store | introduced 0, fixed 0.53.15 | 0.53.15 | 2025-05-20 |
| [GHSA-jqq5-wc57-f8hj](https://github.com/advisories/GHSA-jqq5-wc57-f8hj) (CVE-2025-46724) | CRITICAL | Langroid has a Code Injection vulnerability in TableChatAgent | introduced 0, fixed 0.53.15 | 0.53.15 | 2025-05-20 |
| [GHSA-pw95-88fg-3j6f](https://github.com/advisories/GHSA-pw95-88fg-3j6f) (CVE-2025-46726) | HIGH | Langroid Allows XXE Injection via XMLToolMessage | introduced 0, fixed 0.53.4 | 0.53.4 | 2025-05-05 |
