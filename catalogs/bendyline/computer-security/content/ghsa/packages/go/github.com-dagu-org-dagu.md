---
id: "ghsa-package-go-github.com-dagu-org-dagu"
title: "github.com/dagu-org/dagu"
aliases:
  - "Go/github.com/dagu-org/dagu"
  - "github.com/dagu-org/dagu (Go)"
  - "pkg:golang/github.com/dagu-org/dagu"
  - "dagu"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/dagu-org/dagu"
  advisories: 4
  high: 2
  critical: 2
  latest: "2026-03-19"
---

# github.com/dagu-org/dagu

Security advisories reviewed by GitHub for the Go package github.com/dagu-org/dagu: 4 advisories (2 critical, 2 high), most recently published 2026-03-19. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fdagu-org%2Fdagu>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-ph8x-4jfv-v9v8](https://github.com/advisories/GHSA-ph8x-4jfv-v9v8) (CVE-2026-33344) | HIGH | Dagu has an incomplete fix for CVE-2026-27598: path traversal via %2F-encoded slashes in locateDAG | introduced 1.30.4-0.20260221021317-e2ed589105d7, fixed 1.30.4-0.20260319093346-7d07fda8f9de | 1.30.4-0.20260319093346-7d07fda8f9de | 2026-03-19 |
| [GHSA-m4q3-457p-hh2x](https://github.com/advisories/GHSA-m4q3-457p-hh2x) (CVE-2026-31886) | CRITICAL | Dagu: Path Traversal via \`dagRunId\` in Inline DAG Execution | introduced 0, last_affected 2.2.4 |  | 2026-03-13 |
| [GHSA-6v48-fcq6-ff23](https://github.com/advisories/GHSA-6v48-fcq6-ff23) (CVE-2026-27598) | HIGH | Dagu: Path traversal in DAG creation allows arbitrary YAML file write outside DAGs directory | introduced 0, last_affected 1.16.7 |  | 2026-02-24 |
| [GHSA-6qr9-g2xw-cw92](https://github.com/advisories/GHSA-6qr9-g2xw-cw92) | CRITICAL | Dagu affected by unauthenticated RCE via inline DAG spec in default configuration | introduced 0, last_affected 1.30.3 |  | 2026-02-19 |
