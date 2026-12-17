---
id: "ghsa-package-rubygems-concurrent-ruby"
title: "concurrent-ruby"
aliases:
  - "RubyGems/concurrent-ruby"
  - "concurrent-ruby (RubyGems)"
  - "pkg:gem/concurrent-ruby"
ghsaPackage:
  ecosystem: "RubyGems"
  name: "concurrent-ruby"
  advisories: 3
  low: 2
  high: 1
  latest: "2026-06-19"
---

# concurrent-ruby

Security advisories reviewed by GitHub for the RubyGems package concurrent-ruby: 3 advisories (1 high, 2 low), most recently published 2026-06-19. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=RubyGems&q=concurrent-ruby>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-6wx8-w4f5-wwcr](https://github.com/advisories/GHSA-6wx8-w4f5-wwcr) (CVE-2026-54906) | LOW | Concurrent Ruby: ReadWriteLock allows wrong-thread write release and stray read-release counter corruption | introduced 0, fixed 1.3.7 | 1.3.7 | 2026-06-19 |
| [GHSA-wv3x-4vxv-whpp](https://github.com/advisories/GHSA-wv3x-4vxv-whpp) (CVE-2026-54905) | LOW | Concurrent Ruby: \`ReentrantReadWriteLock\` read-count overflow grants a write lock without exclusivity | introduced 0, fixed 1.3.7 | 1.3.7 | 2026-06-19 |
| [GHSA-h8w8-99g7-qmvj](https://github.com/advisories/GHSA-h8w8-99g7-qmvj) (CVE-2026-54904) | HIGH | Concurrent Ruby : \`AtomicReference#update\` livelocks when the stored value is \`Float:\:NAN\` | introduced 0, fixed 1.3.7 | 1.3.7 | 2026-06-19 |
