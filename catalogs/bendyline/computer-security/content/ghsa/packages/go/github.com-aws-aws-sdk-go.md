---
id: "ghsa-package-go-github.com-aws-aws-sdk-go"
title: "github.com/aws/aws-sdk-go"
aliases:
  - "Go/github.com/aws/aws-sdk-go"
  - "github.com/aws/aws-sdk-go (Go)"
  - "pkg:golang/github.com/aws/aws-sdk-go"
  - "aws-sdk-go"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/aws/aws-sdk-go"
  advisories: 4
  moderate: 3
  low: 1
  latest: "2022-12-28"
---

# github.com/aws/aws-sdk-go

Security advisories reviewed by GitHub for the Go package github.com/aws/aws-sdk-go: 4 advisories (3 moderate, 1 low), most recently published 2022-12-28. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Faws%2Faws-sdk-go>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-6jvc-q2x7-pchv](https://github.com/advisories/GHSA-6jvc-q2x7-pchv) (CVE-2022-2582) | MODERATE | AWS S3 Crypto SDK sends an unencrypted hash of the plaintext alongside the ciphertext as a metadata field | introduced 0, fixed 1.34.0 | 1.34.0 | 2022-12-28 |
| [GHSA-f5pg-7wfw-84q9](https://github.com/advisories/GHSA-f5pg-7wfw-84q9) (CVE-2020-8911) | MODERATE | CBC padding oracle issue in AWS S3 Crypto SDK for golang | introduced 0, fixed 1.34.0 | 1.34.0 | 2022-02-11 |
| [GHSA-76wf-9vgp-pj7w](https://github.com/advisories/GHSA-76wf-9vgp-pj7w) (withdrawn) | MODERATE | Duplicate Advisory: Unencrypted md5 plaintext hash in metadata in AWS S3 Crypto SDK for golang | introduced 0, fixed 1.34.0 | 1.34.0 | 2022-02-11 |
| [GHSA-7f33-f4f5-xwgw](https://github.com/advisories/GHSA-7f33-f4f5-xwgw) (CVE-2020-8912) | LOW | In-band key negotiation issue in AWS S3 Crypto SDK for golang | introduced 0, fixed 1.34.0 | 1.34.0 | 2022-02-11 |
