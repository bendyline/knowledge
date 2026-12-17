---
id: "ghsa-package-rubygems-msgpack"
title: "msgpack"
aliases:
  - "RubyGems/msgpack"
  - "msgpack (RubyGems)"
  - "pkg:gem/msgpack"
ghsaPackage:
  ecosystem: "RubyGems"
  name: "msgpack"
  advisories: 2
  high: 1
  low: 1
  latest: "2026-11-12"
---

# msgpack

Security advisories reviewed by GitHub for the RubyGems package msgpack: 2 advisories (1 high, 1 low), most recently published 2026-11-12. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=RubyGems&q=msgpack>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-73v3-wf97-vpgj](../../2026/11/GHSA-73v3-wf97-vpgj.md) (CVE-2026-126366) | HIGH | msgpack-ruby JRuby decoder makes uncapped header-count allocations; a 5-byte message forces multi-GiB OOM | introduced 0, fixed 1.8.7 | 1.8.7 | 2026-11-12 |
| [GHSA-4mrv-5p47-p938](https://github.com/advisories/GHSA-4mrv-5p47-p938) (CVE-2026-54522) | LOW | MessagePack:\:Buffer#clear Use-After-Free that Enables Cross-Buffer Disclosure | introduced 0, fixed 1.8.2 | 1.8.2 | 2026-07-30 |
