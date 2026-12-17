---
id: "ghsa-package-swifturl-github.com-vapor-jwt-kit"
title: "github.com/vapor/jwt-kit"
aliases:
  - "SwiftURL/github.com/vapor/jwt-kit"
  - "github.com/vapor/jwt-kit (SwiftURL)"
  - "pkg:swift/github.com/vapor/jwt-kit"
  - "jwt-kit"
ghsaPackage:
  ecosystem: "SwiftURL"
  name: "github.com/vapor/jwt-kit"
  advisories: 3
  high: 2
  moderate: 1
  latest: "2026-12-02"
---

# github.com/vapor/jwt-kit

Security advisories reviewed by GitHub for the SwiftURL package github.com/vapor/jwt-kit: 3 advisories (2 high, 1 moderate), most recently published 2026-12-02. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=SwiftURL&q=github.com%2Fvapor%2Fjwt-kit>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-hfm2-66rr-3mcf](../../2026/12/GHSA-hfm2-66rr-3mcf.md) (CVE-2026-142550) | HIGH | JWTKit: Unauthenticated denial of service when parsing malicious JWT headers | introduced 0, fixed 5.8.0 | 5.8.0 | 2026-12-02 |
| [GHSA-pfgx-7g34-46fm](https://github.com/advisories/GHSA-pfgx-7g34-46fm) (CVE-2026-142549) | MODERATE | JWTKit: X.509 validation time controlled by unauthenticated JWT payload (certificate expiration bypass) | introduced 0, fixed 5.8.0 | 5.8.0 | 2026-12-02 |
| [GHSA-gxx9-vxm7-hgrq](../../2026/12/GHSA-gxx9-vxm7-hgrq.md) (CVE-2026-142551) | HIGH | JWTKit: Missing aud validation in Apple/Google/Microsoft identity tokens can enable cross-client authentication bypass | introduced 4.0.0, fixed 5.8.0 | 5.8.0 | 2026-12-02 |
