---
id: "ghsa-package-go-github.com-smallstep-certificates"
title: "github.com/smallstep/certificates"
aliases:
  - "Go/github.com/smallstep/certificates"
  - "github.com/smallstep/certificates (Go)"
  - "pkg:golang/github.com/smallstep/certificates"
  - "certificates"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/smallstep/certificates"
  advisories: 4
  low: 1
  critical: 2
  moderate: 1
  latest: "2026-04-10"
---

# github.com/smallstep/certificates

Security advisories reviewed by GitHub for the Go package github.com/smallstep/certificates: 4 advisories (2 critical, 1 moderate, 1 low), most recently published 2026-04-10. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fsmallstep%2Fcertificates>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-9qq8-cgcv-qmc9](https://github.com/advisories/GHSA-9qq8-cgcv-qmc9) (CVE-2026-40097) | LOW | Step CA affected by an index out of bounds panic in TPM attestation EKU validation | introduced 0.24.0, fixed 0.30.0 | 0.30.0 | 2026-04-10 |
| [GHSA-q4r8-xm5f-56gw](https://github.com/advisories/GHSA-q4r8-xm5f-56gw) (CVE-2026-30836) | CRITICAL | step-ca has Unauthenticated Certificate Issuance via SCEP UpdateReq (MessageType=18) | introduced 0, fixed 0.30.0 | 0.30.0 | 2026-03-19 |
| [GHSA-h8cp-697h-8c8p](https://github.com/advisories/GHSA-h8cp-697h-8c8p) (CVE-2025-44005) | CRITICAL | Step CA Has Authorization Bypass in ACME and SCEP Provisioners | introduced 0, fixed 0.29.0 | 0.29.0 | 2025-12-03 |
| [GHSA-j7c9-79x7-8hpr](https://github.com/advisories/GHSA-j7c9-79x7-8hpr) (CVE-2025-66406) | MODERATE | step-ca Has Improper Authorization Check for SSH Certificate Revocation | introduced 0, fixed 0.29.0 | 0.29.0 | 2025-12-03 |
