---
id: "ghsa-package-npm-minimatch"
title: "minimatch"
aliases:
  - "npm/minimatch"
  - "minimatch (npm)"
  - "pkg:npm/minimatch"
ghsaPackage:
  ecosystem: "npm"
  name: "minimatch"
  advisories: 36
  moderate: 6
  low: 3
  high: 27
  latest: "2026-12-31"
---

# minimatch

Security advisories reviewed by GitHub for the npm package minimatch: 36 advisories (27 high, 6 moderate, 3 low), most recently published 2026-12-31. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=minimatch>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-69rp-mmxg-f33g](https://github.com/advisories/GHSA-69rp-mmxg-f33g) (CVE-2026-162208) | MODERATE | minimatch: DFA cache eviction bypass causes excessive memory retention in minimatch with fixed patterns | introduced 11.0.0, fixed 11.0.23 | 11.0.23 | 2026-12-31 |
| [GHSA-x3pc-7mcg-p4r2](https://github.com/advisories/GHSA-x3pc-7mcg-p4r2) (CVE-2026-162209) | MODERATE | minimatch cache weight ignores optimizationLevel:2 row expansion, retaining about 50 MB per 144-byte pattern and exhausting the Node.js heap | introduced 11.0.8, fixed 11.0.14 | 11.0.14 | 2026-12-31 |
| [GHSA-49wm-jrhm-7jr8](https://github.com/advisories/GHSA-49wm-jrhm-7jr8) (CVE-2026-162211) | LOW | minimatch: Cache poisoning via \`optionsKey()\`: \`JSON.stringify\` maps \`null\`, \`NaN\`, and \`±Infinity\` to the same key for \`maxGlobstarRecursion\` and \`braceExpandMax\` | introduced 11.0.3, fixed 11.0.12 | 11.0.12 | 2026-12-30 |
| [GHSA-2mvf-44v5-7m6v](https://github.com/advisories/GHSA-2mvf-44v5-7m6v) (CVE-2026-162249) | LOW | minimatch: Cache poisoning through \`defaults()\`: \`optionsKey()\`'s JSON key omits inherited options that \`copyOptions()\` passes to the matcher | introduced 11.0.6, fixed 11.0.11 | 11.0.11 | 2026-12-30 |
| [GHSA-p9q2-3w37-w9wr](https://github.com/advisories/GHSA-p9q2-3w37-w9wr) (CVE-2026-162207) | MODERATE | minimatch: Superlinear Compile-Time CPU DoS in mergeRows via Repeated #mergeKeys Recomputation | introduced 11.0.0, fixed 11.0.25 | 11.0.25 | 2026-12-30 |
| [GHSA-3924-r96c-gp9w](https://github.com/advisories/GHSA-3924-r96c-gp9w) (CVE-2026-141514) | LOW | minimatch: Proto Key Bypasses Cache-Key Weighting in minimatch's Shared Matcher Cache | introduced 11.0.6, fixed 11.0.10 | 11.0.10 | 2026-12-04 |
| [GHSA-c859-jr93-m5j4](https://github.com/advisories/GHSA-c859-jr93-m5j4) (CVE-2026-140006) | MODERATE | minimatch: minimatch.escape() output matches more or less than the literal input | introduced 7.4.0, fixed 11.0.8 | 11.0.8 | 2026-12-01 |
| [GHSA-hqmv-qgp3-jx75](https://github.com/advisories/GHSA-hqmv-qgp3-jx75) (CVE-2026-140007) | MODERATE | minimatch: Global pattern cache retains large expansions, enabling memory exhaustion | introduced 11.0.3, fixed 11.0.8 | 11.0.8 | 2026-12-01 |
| [GHSA-cf2h-pxjq-68xw](../../2026/12/GHSA-cf2h-pxjq-68xw.md) (CVE-2026-140008) | HIGH | minimatch: Quadratic compile time for long wildcard patterns (regression in 11.0.0 \`mergeRows\`) | introduced 11.0.0, fixed 11.0.7 | 11.0.7 | 2026-12-01 |
| [GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249) (CVE-2026-118764) | MODERATE | minimatch has potential denial of service via globparts amplification | introduced 7.0.0, fixed 11.0.1 | 11.0.1 | 2026-10-30 |
| [GHSA-7r86-cg39-jmmj](https://github.com/advisories/GHSA-7r86-cg39-jmmj) (CVE-2026-27903) | HIGH | minimatch has ReDoS: matchOne() combinatorial backtracking via multiple non-adjacent GLOBSTAR segments | introduced 10.0.0, fixed 10.2.3 | 10.2.3 | 2026-02-26 |
| [GHSA-7r86-cg39-jmmj](https://github.com/advisories/GHSA-7r86-cg39-jmmj) (CVE-2026-27903) | HIGH | minimatch has ReDoS: matchOne() combinatorial backtracking via multiple non-adjacent GLOBSTAR segments | introduced 9.0.0, fixed 9.0.7 | 9.0.7 | 2026-02-26 |
| [GHSA-7r86-cg39-jmmj](https://github.com/advisories/GHSA-7r86-cg39-jmmj) (CVE-2026-27903) | HIGH | minimatch has ReDoS: matchOne() combinatorial backtracking via multiple non-adjacent GLOBSTAR segments | introduced 8.0.0, fixed 8.0.6 | 8.0.6 | 2026-02-26 |
| [GHSA-7r86-cg39-jmmj](https://github.com/advisories/GHSA-7r86-cg39-jmmj) (CVE-2026-27903) | HIGH | minimatch has ReDoS: matchOne() combinatorial backtracking via multiple non-adjacent GLOBSTAR segments | introduced 7.0.0, fixed 7.4.8 | 7.4.8 | 2026-02-26 |
| [GHSA-7r86-cg39-jmmj](https://github.com/advisories/GHSA-7r86-cg39-jmmj) (CVE-2026-27903) | HIGH | minimatch has ReDoS: matchOne() combinatorial backtracking via multiple non-adjacent GLOBSTAR segments | introduced 6.0.0, fixed 6.2.2 | 6.2.2 | 2026-02-26 |
| [GHSA-7r86-cg39-jmmj](https://github.com/advisories/GHSA-7r86-cg39-jmmj) (CVE-2026-27903) | HIGH | minimatch has ReDoS: matchOne() combinatorial backtracking via multiple non-adjacent GLOBSTAR segments | introduced 5.0.0, fixed 5.1.8 | 5.1.8 | 2026-02-26 |
| [GHSA-7r86-cg39-jmmj](https://github.com/advisories/GHSA-7r86-cg39-jmmj) (CVE-2026-27903) | HIGH | minimatch has ReDoS: matchOne() combinatorial backtracking via multiple non-adjacent GLOBSTAR segments | introduced 4.0.0, fixed 4.2.5 | 4.2.5 | 2026-02-26 |
| [GHSA-7r86-cg39-jmmj](https://github.com/advisories/GHSA-7r86-cg39-jmmj) (CVE-2026-27903) | HIGH | minimatch has ReDoS: matchOne() combinatorial backtracking via multiple non-adjacent GLOBSTAR segments | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-02-26 |
| [GHSA-23c5-xmqv-rm74](https://github.com/advisories/GHSA-23c5-xmqv-rm74) (CVE-2026-27904) | HIGH | minimatch ReDoS: nested \*() extglobs generate catastrophically backtracking regular expressions | introduced 10.0.0, fixed 10.2.3 | 10.2.3 | 2026-02-26 |
| [GHSA-23c5-xmqv-rm74](https://github.com/advisories/GHSA-23c5-xmqv-rm74) (CVE-2026-27904) | HIGH | minimatch ReDoS: nested \*() extglobs generate catastrophically backtracking regular expressions | introduced 9.0.0, fixed 9.0.7 | 9.0.7 | 2026-02-26 |
| [GHSA-23c5-xmqv-rm74](https://github.com/advisories/GHSA-23c5-xmqv-rm74) (CVE-2026-27904) | HIGH | minimatch ReDoS: nested \*() extglobs generate catastrophically backtracking regular expressions | introduced 8.0.0, fixed 8.0.6 | 8.0.6 | 2026-02-26 |
| [GHSA-23c5-xmqv-rm74](https://github.com/advisories/GHSA-23c5-xmqv-rm74) (CVE-2026-27904) | HIGH | minimatch ReDoS: nested \*() extglobs generate catastrophically backtracking regular expressions | introduced 7.0.0, fixed 7.4.8 | 7.4.8 | 2026-02-26 |
| [GHSA-23c5-xmqv-rm74](https://github.com/advisories/GHSA-23c5-xmqv-rm74) (CVE-2026-27904) | HIGH | minimatch ReDoS: nested \*() extglobs generate catastrophically backtracking regular expressions | introduced 6.0.0, fixed 6.2.2 | 6.2.2 | 2026-02-26 |
| [GHSA-23c5-xmqv-rm74](https://github.com/advisories/GHSA-23c5-xmqv-rm74) (CVE-2026-27904) | HIGH | minimatch ReDoS: nested \*() extglobs generate catastrophically backtracking regular expressions | introduced 5.0.0, fixed 5.1.8 | 5.1.8 | 2026-02-26 |
| [GHSA-23c5-xmqv-rm74](https://github.com/advisories/GHSA-23c5-xmqv-rm74) (CVE-2026-27904) | HIGH | minimatch ReDoS: nested \*() extglobs generate catastrophically backtracking regular expressions | introduced 4.0.0, fixed 4.2.5 | 4.2.5 | 2026-02-26 |
| [GHSA-23c5-xmqv-rm74](https://github.com/advisories/GHSA-23c5-xmqv-rm74) (CVE-2026-27904) | HIGH | minimatch ReDoS: nested \*() extglobs generate catastrophically backtracking regular expressions | introduced 0, fixed 3.1.4 | 3.1.4 | 2026-02-26 |
| [GHSA-3ppc-4f35-3m26](https://github.com/advisories/GHSA-3ppc-4f35-3m26) (CVE-2026-26996) | HIGH | minimatch has a ReDoS via repeated wildcards with non-matching literal in pattern | introduced 10.0.0, fixed 10.2.1 | 10.2.1 | 2026-02-18 |
| [GHSA-3ppc-4f35-3m26](https://github.com/advisories/GHSA-3ppc-4f35-3m26) (CVE-2026-26996) | HIGH | minimatch has a ReDoS via repeated wildcards with non-matching literal in pattern | introduced 9.0.0, fixed 9.0.6 | 9.0.6 | 2026-02-18 |
| [GHSA-3ppc-4f35-3m26](https://github.com/advisories/GHSA-3ppc-4f35-3m26) (CVE-2026-26996) | HIGH | minimatch has a ReDoS via repeated wildcards with non-matching literal in pattern | introduced 8.0.0, fixed 8.0.5 | 8.0.5 | 2026-02-18 |
| [GHSA-3ppc-4f35-3m26](https://github.com/advisories/GHSA-3ppc-4f35-3m26) (CVE-2026-26996) | HIGH | minimatch has a ReDoS via repeated wildcards with non-matching literal in pattern | introduced 7.0.0, fixed 7.4.7 | 7.4.7 | 2026-02-18 |
| [GHSA-3ppc-4f35-3m26](https://github.com/advisories/GHSA-3ppc-4f35-3m26) (CVE-2026-26996) | HIGH | minimatch has a ReDoS via repeated wildcards with non-matching literal in pattern | introduced 6.0.0, fixed 6.2.1 | 6.2.1 | 2026-02-18 |
| [GHSA-3ppc-4f35-3m26](https://github.com/advisories/GHSA-3ppc-4f35-3m26) (CVE-2026-26996) | HIGH | minimatch has a ReDoS via repeated wildcards with non-matching literal in pattern | introduced 5.0.0, fixed 5.1.7 | 5.1.7 | 2026-02-18 |
| [GHSA-3ppc-4f35-3m26](https://github.com/advisories/GHSA-3ppc-4f35-3m26) (CVE-2026-26996) | HIGH | minimatch has a ReDoS via repeated wildcards with non-matching literal in pattern | introduced 4.0.0, fixed 4.2.4 | 4.2.4 | 2026-02-18 |
| [GHSA-3ppc-4f35-3m26](https://github.com/advisories/GHSA-3ppc-4f35-3m26) (CVE-2026-26996) | HIGH | minimatch has a ReDoS via repeated wildcards with non-matching literal in pattern | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-02-18 |
| [GHSA-f8q6-p94x-37v3](https://github.com/advisories/GHSA-f8q6-p94x-37v3) (CVE-2022-3517) | HIGH | minimatch ReDoS vulnerability | introduced 0, fixed 3.0.5 | 3.0.5 | 2022-10-18 |
| [GHSA-hxm2-r34f-qmc5](https://github.com/advisories/GHSA-hxm2-r34f-qmc5) (CVE-2016-10540) | HIGH | Regular Expression Denial of Service in minimatch | introduced 0, fixed 3.0.2 | 3.0.2 | 2018-10-09 |
