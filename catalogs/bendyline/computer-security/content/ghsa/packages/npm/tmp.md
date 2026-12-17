---
id: "ghsa-package-npm-tmp"
title: "tmp"
aliases:
  - "npm/tmp"
  - "tmp (npm)"
  - "pkg:npm/tmp"
ghsaPackage:
  ecosystem: "npm"
  name: "tmp"
  advisories: 3
  high: 2
  low: 1
  latest: "2026-06-15"
---

# tmp

Security advisories reviewed by GitHub for the npm package tmp: 3 advisories (2 high, 1 low), most recently published 2026-06-15. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=tmp>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-7c78-jf6q-g5cm](https://github.com/advisories/GHSA-7c78-jf6q-g5cm) (CVE-2026-49982) | HIGH | tmp: Type-confusion bypass of \_assertPath allows path traversal via non-string prefix/postfix/template | introduced 0.2.6, fixed 0.2.7 | 0.2.7 | 2026-06-15 |
| [GHSA-ph9p-34f9-6g65](https://github.com/advisories/GHSA-ph9p-34f9-6g65) (CVE-2026-44705) | HIGH | tmp has Path Traversal via unsanitized prefix/postfix that enables directory escape | introduced 0, fixed 0.2.6 | 0.2.6 | 2026-05-27 |
| [GHSA-52f5-9888-hmc6](https://github.com/advisories/GHSA-52f5-9888-hmc6) (CVE-2025-54798) | LOW | tmp allows arbitrary temporary file / directory write via symbolic link \`dir\` parameter | introduced 0, fixed 0.2.4 | 0.2.4 | 2025-08-06 |
