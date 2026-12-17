---
id: "ghsa-package-hex-bandit"
title: "bandit"
aliases:
  - "Hex/bandit"
  - "bandit (Hex)"
  - "pkg:hex/bandit"
ghsaPackage:
  ecosystem: "Hex"
  name: "bandit"
  advisories: 7
  high: 4
  moderate: 3
  latest: "2026-05-19"
---

# bandit

Security advisories reviewed by GitHub for the Hex package bandit: 7 advisories (4 high, 3 moderate), most recently published 2026-05-19. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Hex&q=bandit>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-rf5q-vwxw-gmrf](https://github.com/advisories/GHSA-rf5q-vwxw-gmrf) (CVE-2026-39806) | HIGH | Bandit: Unauthenticated DoS via chunked request trailers in Bandit HTTP/1 decoder | introduced 1.6.0, fixed 1.11.1 | 1.11.1 | 2026-05-19 |
| [GHSA-9q9q-324x-93r2](https://github.com/advisories/GHSA-9q9q-324x-93r2) (CVE-2026-39803) | HIGH | Bandit: Unauthenticated one-shot DoS via \`Transfer-Encoding: chunked\` | introduced 1.4.0, fixed 1.11.1 | 1.11.1 | 2026-05-19 |
| [GHSA-q6v9-r226-v65f](https://github.com/advisories/GHSA-q6v9-r226-v65f) (CVE-2026-42788) | MODERATE | Bandit HTTP/2 Frame Size Limit Bypass via Late Buffer Check Enables Memory Exhaustion | introduced 0.3.5, fixed 1.11.0 | 1.11.0 | 2026-05-07 |
| [GHSA-375f-4r2h-f99j](https://github.com/advisories/GHSA-375f-4r2h-f99j) (CVE-2026-39807) | MODERATE | Bandit trusts client-supplied URI scheme on plaintext connections | introduced 1.0.0, fixed 1.11.0 | 1.11.0 | 2026-05-07 |
| [GHSA-c67r-gc9j-2qf7](https://github.com/advisories/GHSA-c67r-gc9j-2qf7) (CVE-2026-39805) | MODERATE | Bandit is vulnerable to CL.CL request smuggling via unrejected duplicate \`Content-Length\` header | introduced 0, fixed 1.11.0 | 1.11.0 | 2026-05-07 |
| [GHSA-pf94-94m9-536p](https://github.com/advisories/GHSA-pf94-94m9-536p) (CVE-2026-42786) | HIGH | Bandit Buffers Unbounded WebSocket Continuation Frames, Allowing Unauthenticated Memory Exhaustion | introduced 0.5.0, fixed 1.11.0 | 1.11.0 | 2026-05-07 |
| [GHSA-frh3-6pv6-rc8j](https://github.com/advisories/GHSA-frh3-6pv6-rc8j) (CVE-2026-39804) | HIGH | Bandit's unbounded WebSocket inflate causes BEAM OOM with a single frame | introduced 0.5.8, fixed 1.11.0 | 1.11.0 | 2026-05-07 |
