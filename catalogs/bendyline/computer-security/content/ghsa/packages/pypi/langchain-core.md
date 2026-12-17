---
id: "ghsa-package-pypi-langchain-core"
title: "langchain-core"
aliases:
  - "PyPI/langchain-core"
  - "langchain-core (PyPI)"
  - "pkg:pypi/langchain-core"
ghsaPackage:
  ecosystem: "PyPI"
  name: "langchain-core"
  advisories: 15
  high: 5
  moderate: 6
  low: 2
  critical: 2
  latest: "2026-05-08"
---

# langchain-core

Security advisories reviewed by GitHub for the PyPI package langchain-core: 15 advisories (2 critical, 5 high, 6 moderate, 2 low), most recently published 2026-05-08. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=langchain-core>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-pjwx-r37v-7724](https://github.com/advisories/GHSA-pjwx-r37v-7724) (CVE-2026-44843) | HIGH | LangChain vulnerable to unsafe deserialization of attacker-controlled objects through overly broad \`load()\` allowlists | introduced 1.0.0, fixed 1.3.3 | 1.3.3 | 2026-05-08 |
| [GHSA-pjwx-r37v-7724](https://github.com/advisories/GHSA-pjwx-r37v-7724) (CVE-2026-44843) | HIGH | LangChain vulnerable to unsafe deserialization of attacker-controlled objects through overly broad \`load()\` allowlists | introduced 0, fixed 0.3.85 | 0.3.85 | 2026-05-08 |
| [GHSA-926x-3r5x-gfhw](https://github.com/advisories/GHSA-926x-3r5x-gfhw) (CVE-2026-40087) | MODERATE | LangChain has incomplete f-string validation in prompt templates | introduced 0, fixed 0.3.84 | 0.3.84 | 2026-04-08 |
| [GHSA-926x-3r5x-gfhw](https://github.com/advisories/GHSA-926x-3r5x-gfhw) (CVE-2026-40087) | MODERATE | LangChain has incomplete f-string validation in prompt templates | introduced 1.0.0a1, fixed 1.2.28 | 1.2.28 | 2026-04-08 |
| [GHSA-qh6h-p6c9-ff54](https://github.com/advisories/GHSA-qh6h-p6c9-ff54) (CVE-2026-34070) | HIGH | LangChain Core has Path Traversal vulnerabilites in legacy \`load_prompt\` functions | introduced 0, fixed 1.2.22 | 1.2.22 | 2026-03-27 |
| [GHSA-2g6r-c272-w58r](https://github.com/advisories/GHSA-2g6r-c272-w58r) (CVE-2026-26013) | LOW | LangChain affected by SSRF via image_url token counting in ChatOpenAI.get_num_tokens_from_messages | introduced 0, fixed 1.2.11 | 1.2.11 | 2026-02-11 |
| [GHSA-c67j-w6g6-q2cm](https://github.com/advisories/GHSA-c67j-w6g6-q2cm) (CVE-2025-68664) | CRITICAL | LangChain serialization injection vulnerability enables secret extraction in dumps/loads APIs | introduced 1.0.0, fixed 1.2.5 | 1.2.5 | 2025-12-23 |
| [GHSA-c67j-w6g6-q2cm](https://github.com/advisories/GHSA-c67j-w6g6-q2cm) (CVE-2025-68664) | CRITICAL | LangChain serialization injection vulnerability enables secret extraction in dumps/loads APIs | introduced 0, fixed 0.3.81 | 0.3.81 | 2025-12-23 |
| [GHSA-6qv9-48xg-fc7f](https://github.com/advisories/GHSA-6qv9-48xg-fc7f) (CVE-2025-65106) | HIGH | LangChain Vulnerable to Template Injection via Attribute Access in Prompt Templates | introduced 1.0.0, fixed 1.0.7 | 1.0.7 | 2025-11-20 |
| [GHSA-6qv9-48xg-fc7f](https://github.com/advisories/GHSA-6qv9-48xg-fc7f) (CVE-2025-65106) | HIGH | LangChain Vulnerable to Template Injection via Attribute Access in Prompt Templates | introduced 0, fixed 0.3.80 | 0.3.80 | 2025-11-20 |
| [GHSA-5chr-fjjv-38qv](https://github.com/advisories/GHSA-5chr-fjjv-38qv) (CVE-2024-10940) | MODERATE | langchain-core allows unauthorized users to read arbitrary files from the host file system | introduced 0.1.17, fixed 0.1.53 | 0.1.53 | 2025-03-20 |
| [GHSA-5chr-fjjv-38qv](https://github.com/advisories/GHSA-5chr-fjjv-38qv) (CVE-2024-10940) | MODERATE | langchain-core allows unauthorized users to read arbitrary files from the host file system | introduced 0.2.0, fixed 0.2.43 | 0.2.43 | 2025-03-20 |
| [GHSA-5chr-fjjv-38qv](https://github.com/advisories/GHSA-5chr-fjjv-38qv) (CVE-2024-10940) | MODERATE | langchain-core allows unauthorized users to read arbitrary files from the host file system | introduced 0.3.0, fixed 0.3.15 | 0.3.15 | 2025-03-20 |
| [GHSA-q84m-rmw3-4382](https://github.com/advisories/GHSA-q84m-rmw3-4382) (CVE-2024-1455) | MODERATE | LangChain's XMLOutputParser vulnerable to XML Entity Expansion | introduced 0, fixed 0.1.35 | 0.1.35 | 2024-03-26 |
| [GHSA-h59x-p739-982c](https://github.com/advisories/GHSA-h59x-p739-982c) (CVE-2024-28088) | LOW | LangChain directory traversal vulnerability | introduced 0, fixed 0.1.30 | 0.1.30 | 2024-03-04 |
