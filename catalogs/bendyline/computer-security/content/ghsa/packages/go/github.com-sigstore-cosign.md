---
id: "ghsa-package-go-github.com-sigstore-cosign"
title: "github.com/sigstore/cosign"
aliases:
  - "Go/github.com/sigstore/cosign"
  - "github.com/sigstore/cosign (Go)"
  - "pkg:golang/github.com/sigstore/cosign"
  - "cosign"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/sigstore/cosign"
  advisories: 8
  moderate: 4
  low: 3
  high: 1
  latest: "2026-04-08"
---

# github.com/sigstore/cosign

Security advisories reviewed by GitHub for the Go package github.com/sigstore/cosign: 8 advisories (1 high, 4 moderate, 3 low), most recently published 2026-04-08. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fsigstore%2Fcosign>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-w6c6-c85g-mmv6](https://github.com/advisories/GHSA-w6c6-c85g-mmv6) (CVE-2026-39395) | MODERATE | Cosign's verify-blob-attestation reports false positive when payload parsing fails | introduced 0, last_affected 1.13.6 |  | 2026-04-08 |
| [GHSA-wfqv-66vq-46rm](https://github.com/advisories/GHSA-wfqv-66vq-46rm) (CVE-2026-24122) | LOW | Cosign considered signatures valid with expired intermediate certificates when transparency log verification is skipped | introduced 0, fixed 3.0.5 | 3.0.5 | 2026-02-19 |
| [GHSA-95pr-fxf5-86gv](https://github.com/advisories/GHSA-95pr-fxf5-86gv) (CVE-2024-29903) | MODERATE | Cosign malicious artifacts can cause machine-wide DoS | introduced 0, last_affected 2.2.3 |  | 2024-04-11 |
| [GHSA-88jx-383q-w4qc](https://github.com/advisories/GHSA-88jx-383q-w4qc) (CVE-2024-29902) | MODERATE | Cosign malicious attachments can cause system-wide denial of service | introduced 0, last_affected 2.2.3 |  | 2024-04-11 |
| [GHSA-vfp6-jrw2-99g9](https://github.com/advisories/GHSA-vfp6-jrw2-99g9) (CVE-2023-46737) | LOW | Cosign vulnerable to possible endless data attack from attacker-controlled registry | introduced 0, fixed 1.13.2 | 1.13.2 | 2023-11-08 |
| [GHSA-8gw7-4j42-w388](https://github.com/advisories/GHSA-8gw7-4j42-w388) (CVE-2022-36056) | MODERATE | Cosign bundle can be crafted to successfully verify a blob even if the embedded rekorBundle does not reference the given signature | introduced 0, fixed 1.12.0 | 1.12.0 | 2022-09-16 |
| [GHSA-vjxv-45g9-9296](https://github.com/advisories/GHSA-vjxv-45g9-9296) (CVE-2022-35929) | HIGH | cosign's \`cosign verify-attestaton --type\` can report a false positive if any attestation exists | introduced 0, fixed 1.10.1 | 1.10.1 | 2022-08-10 |
| [GHSA-ccxc-vr6p-4858](https://github.com/advisories/GHSA-ccxc-vr6p-4858) (CVE-2022-23649) | LOW | Improper Certificate Validation in Cosign | introduced 0, fixed 1.5.2 | 1.5.2 | 2022-02-22 |
