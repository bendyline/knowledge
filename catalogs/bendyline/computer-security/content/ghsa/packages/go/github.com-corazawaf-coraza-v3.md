---
id: "ghsa-package-go-github.com-corazawaf-coraza-v3"
title: "github.com/corazawaf/coraza/v3"
aliases:
  - "Go/github.com/corazawaf/coraza/v3"
  - "github.com/corazawaf/coraza/v3 (Go)"
  - "pkg:golang/github.com/corazawaf/coraza/v3"
  - "coraza"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/corazawaf/coraza/v3"
  advisories: 15
  moderate: 12
  high: 3
  latest: "2026-10-21"
---

# github.com/corazawaf/coraza/v3

Security advisories reviewed by GitHub for the Go package github.com/corazawaf/coraza/v3: 15 advisories (3 high, 12 moderate), most recently published 2026-10-21. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fcorazawaf%2Fcoraza%2Fv3>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-7xj5-pmcw-rwmp](https://github.com/advisories/GHSA-7xj5-pmcw-rwmp) (withdrawn) | MODERATE | Duplicate Advisory: Coraza: Multipart filename\* (RFC 5987) charset restriction lets a decoy filename bypass FILES-based rules | introduced 0 |  | 2026-10-21 |
| [GHSA-rp9v-7xv3-r6g3](https://github.com/advisories/GHSA-rp9v-7xv3-r6g3) (CVE-2026-107834) | MODERATE | Coraza: Resource exhaustion via deferred file handle accumulation in multipart body processor | introduced 3.0.0, fixed 3.8.0 | 3.8.0 | 2026-10-08 |
| [GHSA-w253-m66g-rx24](https://github.com/advisories/GHSA-w253-m66g-rx24) | MODERATE | Coraza: URL-encoded form Content-Type parameters bypass Coraza body inspection | introduced 0, fixed 3.8.1 | 3.8.1 | 2026-10-08 |
| [GHSA-3c6w-j9xm-8h2h](https://github.com/advisories/GHSA-3c6w-j9xm-8h2h) (CVE-2026-107833) | MODERATE | Coraza: Unbounded recursion in JSON response body processor causes CPU exhaustion | introduced 3.0.0, fixed 3.8.0 | 3.8.0 | 2026-10-08 |
| [GHSA-3wr7-993q-jrff](https://github.com/advisories/GHSA-3wr7-993q-jrff) (CVE-2026-114101) | MODERATE | Coraza: Multipart filename\* (RFC 5987) charset restriction lets a decoy filename bypass FILES-based rules | introduced 0, fixed 3.8.1 | 3.8.1 | 2026-10-08 |
| [GHSA-g4qm-m288-5cp9](https://github.com/advisories/GHSA-g4qm-m288-5cp9) | MODERATE | Coraza has Cookie Parser Confusion | introduced 0, fixed 3.8.1 | 3.8.1 | 2026-10-08 |
| [GHSA-x26q-wvhg-fh4m](https://github.com/advisories/GHSA-x26q-wvhg-fh4m) (CVE-2026-107825) | MODERATE | Coraza: ProcessURI silently drops QUERY_STRING and ARGS_GET on URI parse failure — defense-in-depth bypass for non-net/http integrations | introduced 3.0.0, fixed 3.8.0 | 3.8.0 | 2026-10-08 |
| [GHSA-pc5q-qfxp-ggqv](https://github.com/advisories/GHSA-pc5q-qfxp-ggqv) (CVE-2026-104774) | MODERATE | Coraza: jsDecode Off-by-One in Octal Escape Handling Enables WAF Bypass | introduced 3.0.0, fixed 3.8.0 | 3.8.0 | 2026-10-08 |
| [GHSA-6gcq-wc29-5xf2](../../2026/10/GHSA-6gcq-wc29-5xf2.md) (CVE-2026-107826) | HIGH | Coraza JSON body processor: argument-limit truncation reopens an unbounded-depth gjson.Valid stack overflow (process crash) | introduced 3.0.0, fixed 3.8.1 | 3.8.1 | 2026-10-08 |
| [GHSA-5gj4-9gm7-2fx2](https://github.com/advisories/GHSA-5gj4-9gm7-2fx2) | MODERATE | Coraza body processor has a JSON key collision that allows unauthenticated attackers to bypass OWASP CRS inspection | introduced 3.0.0, fixed 3.8.1 | 3.8.1 | 2026-10-08 |
| [GHSA-6r3q-mjv7-xr8m](../../2026/10/GHSA-6r3q-mjv7-xr8m.md) (CVE-2026-41510) | HIGH | Coraza: Silent argument drop at ArgumentLimit allows bypass of ARGS-targeted rules via parameter flooding | introduced 3.0.0, fixed 3.8.1 | 3.8.1 | 2026-10-06 |
| [GHSA-r3rm-qphw-hh76](https://github.com/advisories/GHSA-r3rm-qphw-hh76) (CVE-2026-41508) | MODERATE | Coraza: Truncated multipart body bypasses MULTIPART_STRICT_ERROR (rule 200003) via silent io.ErrUnexpectedEOF handling | introduced 3.4.0, fixed 3.8.0 | 3.8.0 | 2026-10-06 |
| [GHSA-prpw-wwv7-xjjr](https://github.com/advisories/GHSA-prpw-wwv7-xjjr) (CVE-2026-41504) | MODERATE | Coraza: Native audit-log format allows CRLF injection and log forgery via request body and header fields | introduced 3.0.0, fixed 3.8.0 | 3.8.0 | 2026-10-06 |
| [GHSA-q9f5-625g-xm39](https://github.com/advisories/GHSA-q9f5-625g-xm39) (CVE-2025-29914) | MODERATE | OWASP Coraza WAF has parser confusion which leads to wrong URI in \`REQUEST_FILENAME\` | introduced 0, fixed 3.3.3 | 3.3.3 | 2025-03-20 |
| [GHSA-c2pj-v37r-2p6h](https://github.com/advisories/GHSA-c2pj-v37r-2p6h) (CVE-2023-40586) | HIGH | Coraza has potential denial of service vulnerability | introduced 3.0.0, fixed 3.0.1 | 3.0.1 | 2023-06-26 |
