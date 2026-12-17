---
id: "ghsa-package-pypi-gpustack"
title: "gpustack"
aliases:
  - "PyPI/gpustack"
  - "gpustack (PyPI)"
  - "pkg:pypi/gpustack"
ghsaPackage:
  ecosystem: "PyPI"
  name: "gpustack"
  advisories: 3
  high: 1
  critical: 2
  latest: "2026-11-10"
---

# gpustack

Security advisories reviewed by GitHub for the PyPI package gpustack: 3 advisories (2 critical, 1 high), most recently published 2026-11-10. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=gpustack>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-3hch-x692-6qj3](../../2026/11/GHSA-3hch-x692-6qj3.md) (CVE-2026-103002) | HIGH | GPUStack: Missing authorization on several cluster and resource endpoints allows cross-user access and cluster takeover | introduced 2.2.0, fixed 2.2.2 | 2.2.2 | 2026-11-10 |
| [GHSA-62m9-f875-rqw6](../../2026/11/GHSA-62m9-f875-rqw6.md) (CVE-2026-102894) | CRITICAL | GPUStack: SAML callback trusts an unverified SAMLResponse, allowing authentication bypass and account takeover | introduced 0.7.1, fixed 2.2.2 | 2.2.2 | 2026-11-10 |
| [GHSA-gj9m-f8ph-pmhr](../../2026/11/GHSA-gj9m-f8ph-pmhr.md) (CVE-2026-102895) (known exploited: [CVE-2026-102895](../../../kev/2026/CVE-2026-102895.md)) | CRITICAL | GPUStack: Authentication bypass via trusted loopback source (reverse-proxy TCP peer or X-GPUStack-Real-IP header) grants unauthenticated admin | introduced 0, fixed 2.2.0 | 2.2.0 | 2026-11-09 |
