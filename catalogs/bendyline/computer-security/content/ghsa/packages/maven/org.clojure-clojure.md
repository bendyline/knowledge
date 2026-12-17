---
id: "ghsa-package-maven-org.clojure-clojure"
title: "org.clojure:clojure"
aliases:
  - "Maven/org.clojure:clojure"
  - "org.clojure:clojure (Maven)"
  - "pkg:maven/org.clojure/clojure"
  - "clojure"
ghsaPackage:
  ecosystem: "Maven"
  name: "org.clojure:clojure"
  advisories: 3
  high: 2
  critical: 1
  latest: "2024-02-29"
---

# org.clojure\:clojure

Security advisories reviewed by GitHub for the Maven package org.clojure\:clojure: 3 advisories (1 critical, 2 high), most recently published 2024-02-29. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Maven&q=org.clojure%3Aclojure>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-vr64-r9qj-h27f](https://github.com/advisories/GHSA-vr64-r9qj-h27f) (CVE-2024-22871) | HIGH | Reading specially crafted serializable objects from an untrusted source may cause an infinite loop and denial of service | introduced 1.7.0, fixed 1.11.2 | 1.11.2 | 2024-02-29 |
| [GHSA-vr64-r9qj-h27f](https://github.com/advisories/GHSA-vr64-r9qj-h27f) (CVE-2024-22871) | HIGH | Reading specially crafted serializable objects from an untrusted source may cause an infinite loop and denial of service | introduced 1.12.0-alpha1, fixed 1.12.0-alpha9 | 1.12.0-alpha9 | 2024-02-29 |
| [GHSA-jgxc-8mwq-9xqw](https://github.com/advisories/GHSA-jgxc-8mwq-9xqw) (CVE-2017-20189) | CRITICAL | Clojure classes can be used to craft a serialized object that runs arbitrary code on deserialization | introduced 0, fixed 1.9.0 | 1.9.0 | 2024-01-22 |
