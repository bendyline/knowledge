---
id: "ghsa-package-pypi-starlette"
title: "starlette"
aliases:
  - "PyPI/starlette"
  - "starlette (PyPI)"
  - "pkg:pypi/starlette"
ghsaPackage:
  ecosystem: "PyPI"
  name: "starlette"
  advisories: 12
  high: 8
  moderate: 4
  latest: "2026-06-15"
---

# starlette

Security advisories reviewed by GitHub for the PyPI package starlette: 12 advisories (8 high, 4 moderate), most recently published 2026-06-15. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=starlette>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-82w8-qh3p-5jfq](https://github.com/advisories/GHSA-82w8-qh3p-5jfq) (CVE-2026-54283) | HIGH | Starlette: request.form() limits silently ignored for application/x-www-form-urlencoded enable DoS | introduced 0.4.1, fixed 1.3.1 | 1.3.1 | 2026-06-15 |
| [GHSA-wqp7-x3pw-xc5r](https://github.com/advisories/GHSA-wqp7-x3pw-xc5r) (CVE-2026-48818) | HIGH | Starlette: SSRF and NTLM credential theft via UNC paths in StaticFiles on Windows | introduced 0, fixed 1.1.0 | 1.1.0 | 2026-06-15 |
| [GHSA-x746-7m8f-x49c](https://github.com/advisories/GHSA-x746-7m8f-x49c) (CVE-2026-48817) | MODERATE | Starlette: Arbitrary HTTP method dispatched to \`HTTPEndpoint\` attributes via \`getattr\` | introduced 0, fixed 1.1.0 | 1.1.0 | 2026-06-15 |
| [GHSA-86qp-5c8j-p5mr](https://github.com/advisories/GHSA-86qp-5c8j-p5mr) (CVE-2026-48710) (known exploited: [CVE-2026-48710](../../../kev/2026/CVE-2026-48710.md)) | MODERATE | Starlette has missing Host header validation that poisons request.url.path, bypassing path-based security checks | introduced 0, fixed 1.0.1 | 1.0.1 | 2026-06-04 |
| [GHSA-7f5h-v6xp-fcq8](https://github.com/advisories/GHSA-7f5h-v6xp-fcq8) (CVE-2025-62727) | HIGH | Starlette vulnerable to O(n^2) DoS via Range header merging in \`\`starlette.responses.FileResponse\`\` | introduced 0.39.0, fixed 0.49.1 | 0.49.1 | 2025-10-28 |
| [GHSA-2c2j-9gv5-cj73](https://github.com/advisories/GHSA-2c2j-9gv5-cj73) (CVE-2025-54121) | MODERATE | Starlette has possible denial-of-service vector when parsing large files in multipart forms | introduced 0, fixed 0.47.2 | 0.47.2 | 2025-07-21 |
| [GHSA-f96h-pmfr-66vw](https://github.com/advisories/GHSA-f96h-pmfr-66vw) (CVE-2024-47874) | HIGH | Starlette Denial of service (DoS) via multipart/form-data | introduced 0, fixed 0.40.0 | 0.40.0 | 2024-10-15 |
| [GHSA-93gm-qmq6-w238](https://github.com/advisories/GHSA-93gm-qmq6-w238) (withdrawn) | HIGH | Duplicate Advisory: Starlette Content-Type Header ReDoS | introduced 0, fixed 0.36.2 | 0.36.2 | 2024-02-05 |
| [GHSA-qj8w-rv5x-2v9h](https://github.com/advisories/GHSA-qj8w-rv5x-2v9h) (withdrawn) | HIGH | Duplicate Advisory: Starlette vulnerable to directory traversal | introduced 0.13.5, fixed 0.27.0 | 0.27.0 | 2023-06-01 |
| [GHSA-v5gw-mw7f-84px](https://github.com/advisories/GHSA-v5gw-mw7f-84px) (CVE-2023-29159) | MODERATE | Starlette has Path Traversal vulnerability in StaticFiles | introduced 0.13.5, fixed 0.27.0 | 0.27.0 | 2023-05-17 |
| [GHSA-3qj8-93xh-pwh2](https://github.com/advisories/GHSA-3qj8-93xh-pwh2) (withdrawn) | HIGH | Duplicate Advisory: Starlette allows an unauthenticated and remote attacker to specify any number of form fields or files | introduced 0, fixed 0.25.0 | 0.25.0 | 2023-04-21 |
| [GHSA-74m5-2c7w-9w3x](https://github.com/advisories/GHSA-74m5-2c7w-9w3x) (CVE-2023-30798) | HIGH | MultipartParser denial of service with too many fields or files | introduced 0, fixed 0.25.0 | 0.25.0 | 2023-02-14 |
