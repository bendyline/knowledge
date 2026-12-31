---
id: "ghsa-package-go-github.com-minio-minio"
title: "github.com/minio/minio"
aliases:
  - "Go/github.com/minio/minio"
  - "github.com/minio/minio (Go)"
  - "pkg:golang/github.com/minio/minio"
  - "minio"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/minio/minio"
  advisories: 15
  moderate: 3
  high: 10
  critical: 2
  latest: "2026-05-05"
---

# github.com/minio/minio

Security advisories reviewed by GitHub for the Go package github.com/minio/minio: 15 advisories (2 critical, 10 high, 3 moderate), most recently published 2026-05-05. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fminio%2Fminio>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-xh8f-g2qw-gcm7](https://github.com/advisories/GHSA-xh8f-g2qw-gcm7) (CVE-2026-42600) | MODERATE | MinIO vulnerable to Path Traversal via msgpack Body in \`ReadMultiple\` Storage-REST Endpoint | introduced 0.0.0-20220724015452, fixed 0.0.0-20260414213245 | 0.0.0-20260414213245 | 2026-05-05 |
| [GHSA-hv4r-mvr4-25vw](https://github.com/advisories/GHSA-hv4r-mvr4-25vw) (CVE-2026-41145) | HIGH | MinIO has an Unauthenticated Object Write via Query-String Credential Signature Bypass in Unsigned-Trailer Uploads | introduced 0.0.0-20230506025312-76913a9fd5c6, last_affected 0.0.0-20260212201848-7aac2a2c5b7c |  | 2026-04-14 |
| [GHSA-9c4q-hq6p-c237](https://github.com/advisories/GHSA-9c4q-hq6p-c237) (CVE-2026-40344) | HIGH | MinIO has an Unauthenticated Object Write via Missing Signature Verification in Unsigned-Trailer Uploads | introduced 0.0.0-20230506025312-76913a9fd5c6, last_affected 0.0.0-20260212201848-7aac2a2c5b7c |  | 2026-04-14 |
| [GHSA-h749-fxx7-pwpg](https://github.com/advisories/GHSA-h749-fxx7-pwpg) (CVE-2026-39414) | HIGH | MinIO affected a DoS via Unbounded Memory Allocation in S3 Select CSV Parsing | introduced 0.0.0-20180815103019-7c14cdb60e53 |  | 2026-04-09 |
| [GHSA-3rh2-v3gr-35p9](https://github.com/advisories/GHSA-3rh2-v3gr-35p9) (CVE-2026-34204) | HIGH | MinIO is Vulnerable to SSE Metadata Injection via Replication Headers | introduced 0.0.0-20240328174456-468a9fae83e9, last_affected 0.0.0-20260212201848-7aac2a2c5b7c |  | 2026-03-27 |
| [GHSA-jv87-32hw-hh99](https://github.com/advisories/GHSA-jv87-32hw-hh99) (CVE-2026-33419) | CRITICAL | MinIO LDAP login brute-force via user enumeration and missing rate limit | introduced 0, last_affected 0.0.0-20260212201848-7aac2a2c5b7c |  | 2026-03-20 |
| [GHSA-5cx5-wh4m-82fh](https://github.com/advisories/GHSA-5cx5-wh4m-82fh) (CVE-2026-33322) | CRITICAL | MinIO has JWT Algorithm Confusion in OIDC Authentication | introduced 0, last_affected 0.0.0-20260212201848-7aac2a2c5b7c |  | 2026-03-19 |
| [GHSA-jjjj-jwhf-8rgr](https://github.com/advisories/GHSA-jjjj-jwhf-8rgr) (CVE-2025-62506) | HIGH | MinIO is Vulnerable to Privilege Escalation via Session Policy Bypass in Service Accounts and STS | introduced 0, fixed 0.0.0-20251015170045-c1a49490c78e | 0.0.0-20251015170045-c1a49490c78e | 2025-10-16 |
| [GHSA-wg47-6jq2-q2hh](https://github.com/advisories/GHSA-wg47-6jq2-q2hh) (CVE-2025-31489) | HIGH | MinIO performs incomplete signature validation for unsigned-trailer uploads | introduced 0, fixed 0.0.0-20250403145552-8c70975283f9 | 0.0.0-20250403145552-8c70975283f9 | 2025-04-04 |
| [GHSA-wc79-7x8x-2p58](https://github.com/advisories/GHSA-wc79-7x8x-2p58) (CVE-2025-27414) | MODERATE | MinIO allows an SFTP authentication bypass due to improperly trusted SSH key | introduced 0.0.0-20240605075113-91e1487de457, fixed 0.0.0-20250227184332-4c71f1b4ec0f | 0.0.0-20250227184332-4c71f1b4ec0f | 2025-03-03 |
| [GHSA-cwq8-g58r-32hg](https://github.com/advisories/GHSA-cwq8-g58r-32hg) (CVE-2024-55949) | HIGH | MinIO vulnerable to privilege escalation in IAM import API | introduced 0.0.0-20220623162515-580d9db85e04, fixed 0.0.0-20241213221912-68b004a48f41 | 0.0.0-20241213221912-68b004a48f41 | 2024-12-16 |
| [GHSA-95fr-cm4m-q5p9](https://github.com/advisories/GHSA-95fr-cm4m-q5p9) (CVE-2024-36107) | MODERATE | MinIO information disclosure vulnerability | introduced 0, fixed 0.0.0-20240527191746-e0fe7cc39172 | 0.0.0-20240527191746-e0fe7cc39172 | 2024-05-29 |
| [GHSA-xx8w-mq23-29g4](https://github.com/advisories/GHSA-xx8w-mq23-29g4) (CVE-2024-24747) | HIGH | Minio unsafe default: Access keys inherit \`admin\` of root user, allowing privilege escalation | introduced 0, fixed 0.0.0-20240131185645-0ae4915a9391 | 0.0.0-20240131185645-0ae4915a9391 | 2024-02-01 |
| [GHSA-w23q-4hw3-2pp6](https://github.com/advisories/GHSA-w23q-4hw3-2pp6) (CVE-2023-28433) | HIGH | Minio vulnerable to Privilege Escalation on Windows via Path separator manipulation | introduced 0, fixed 0.0.0-202303200735 | 0.0.0-202303200735 | 2023-09-06 |
| [GHSA-2pxw-r47w-4p8c](https://github.com/advisories/GHSA-2pxw-r47w-4p8c) (CVE-2023-28434) (known exploited: [CVE-2023-28434](../../../kev/2023/CVE-2023-28434.md)) | HIGH | MinIO: Privilege Escalation on Linux/MacOS | introduced 0, fixed 0.0.0-20230320041520-67f4ba154a27 | 0.0.0-20230320041520-67f4ba154a27 | 2023-09-05 |
