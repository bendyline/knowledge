---
id: "ghsa-package-go-github.com-forgekeep-nebula-mesh"
title: "github.com/forgekeep/nebula-mesh"
aliases:
  - "Go/github.com/forgekeep/nebula-mesh"
  - "github.com/forgekeep/nebula-mesh (Go)"
  - "pkg:golang/github.com/forgekeep/nebula-mesh"
  - "nebula-mesh"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/forgekeep/nebula-mesh"
  advisories: 8
  high: 4
  moderate: 4
  latest: "2026-07-14"
---

# github.com/forgekeep/nebula-mesh

Security advisories reviewed by GitHub for the Go package github.com/forgekeep/nebula-mesh: 8 advisories (4 high, 4 moderate), most recently published 2026-07-14. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fforgekeep%2Fnebula-mesh>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-7rx3-5wx3-5v76](https://github.com/advisories/GHSA-7rx3-5wx3-5v76) | HIGH | Nebula-mesh allows non-admin operators to disable webhook SSRF protection via \`allow_private\` | introduced 0.6.0, fixed 0.7.2 | 0.7.2 | 2026-07-14 |
| [GHSA-cm26-5974-52h8](https://github.com/advisories/GHSA-cm26-5974-52h8) (CVE-2026-61699) | HIGH | nebula-mesh: Certificate revocation is never enforced at the mesh | introduced 0, fixed 0.7.1 | 0.7.1 | 2026-07-14 |
| [GHSA-g4x6-jcvr-9m3g](https://github.com/advisories/GHSA-g4x6-jcvr-9m3g) (CVE-2026-55513) | MODERATE | nebula-mesh: Web UI host creation ignores configured enrollment token TTL and mints 24-hour bearer enrollment tokens | introduced 0.3.0, fixed 0.5.0 | 0.5.0 | 2026-07-14 |
| [GHSA-m3cx-mwpg-32jg](https://github.com/advisories/GHSA-m3cx-mwpg-32jg) (CVE-2026-55512) | MODERATE | nebula-mesh: Unauthenticated OIDC login endpoint allocates unbounded in-memory state entries without rate limiting | introduced 0.2.0, fixed 0.5.0 | 0.5.0 | 2026-07-14 |
| [GHSA-q4vm-pq3q-8wgq](https://github.com/advisories/GHSA-q4vm-pq3q-8wgq) (CVE-2026-53603) | HIGH | nebula-mesh: Operator session tokens stored in plaintext in the database | introduced 0, fixed 0.3.8 | 0.3.8 | 2026-07-14 |
| [GHSA-2p2f-px33-4vv5](https://github.com/advisories/GHSA-2p2f-px33-4vv5) (CVE-2026-53604) | HIGH | nebula-mesh: CA private key not zeroized on web mobile-bundle error paths | introduced 0, fixed 0.3.8 | 0.3.8 | 2026-07-14 |
| [GHSA-339v-266x-79xr](https://github.com/advisories/GHSA-339v-266x-79xr) (CVE-2026-53602) | MODERATE | nebula-mesh: Host revocation is not durable - blocked/offboarded hosts can regain a valid certificate | introduced 0, fixed 0.3.7 | 0.3.7 | 2026-07-09 |
| [GHSA-8h84-fhqq-q58v](https://github.com/advisories/GHSA-8h84-fhqq-q58v) (CVE-2026-48025) | MODERATE | nebula-mesh: Decrypted CA private key persists in heap after signing | introduced 0, fixed 0.3.7 | 0.3.7 | 2026-06-10 |
