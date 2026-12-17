---
id: "ghsa-package-maven-io.netty.incubator-netty-incubator-codec-ohttp"
title: "io.netty.incubator:netty-incubator-codec-ohttp"
aliases:
  - "Maven/io.netty.incubator:netty-incubator-codec-ohttp"
  - "io.netty.incubator:netty-incubator-codec-ohttp (Maven)"
  - "pkg:maven/io.netty.incubator/netty-incubator-codec-ohttp"
  - "netty-incubator-codec-ohttp"
ghsaPackage:
  ecosystem: "Maven"
  name: "io.netty.incubator:netty-incubator-codec-ohttp"
  advisories: 5
  moderate: 4
  high: 1
  latest: "2026-11-20"
---

# io.netty.incubator\:netty-incubator-codec-ohttp

Security advisories reviewed by GitHub for the Maven package io.netty.incubator\:netty-incubator-codec-ohttp: 5 advisories (1 high, 4 moderate), most recently published 2026-11-20. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Maven&q=io.netty.incubator%3Anetty-incubator-codec-ohttp>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-cg26-4c6j-2x8h](https://github.com/advisories/GHSA-cg26-4c6j-2x8h) (CVE-2026-69133) | MODERATE | netty-incubator-codec-ohttp: OHTTP codecs retain consumed outer cumulation buffers after completed exchanges | introduced 0.0.20.Final, fixed 0.0.27.Final | 0.0.27.Final | 2026-11-20 |
| [GHSA-vmr9-j6wf-pmh2](https://github.com/advisories/GHSA-vmr9-j6wf-pmh2) (CVE-2026-54251) | HIGH | netty-incubator-codec-ohttp: \[OHttpServerCodec\] Native Direct-Memory Leak on AEAD Decryption Failure Leads to Gateway Denial of Service | introduced 0, fixed 0.0.23.Final | 0.0.23.Final | 2026-08-20 |
| [GHSA-r6fj-869h-4f6q](https://github.com/advisories/GHSA-r6fj-869h-4f6q) (CVE-2026-48480) | MODERATE | OHttpVersionChunkDraft: Missing Final-Chunk Enforcement Leads to Undetected Stream Truncation | introduced 0, fixed 0.0.22.Final | 0.0.22.Final | 2026-06-23 |
| [GHSA-f659-372h-6x3x](https://github.com/advisories/GHSA-f659-372h-6x3x) (CVE-2026-41207) | MODERATE | netty-incubator-codec-ohttp's HPKEContext operations may produce empty byte\[\] on failures | introduced 0, fixed 0.0.21.Final | 0.0.21.Final | 2026-05-26 |
| [GHSA-g762-h86w-8749](https://github.com/advisories/GHSA-g762-h86w-8749) (CVE-2024-36121) | MODERATE | BoringSSLAEADContext in Netty Repeats Nonces | introduced 0.0.3.Final, fixed 0.0.11.Final | 0.0.11.Final | 2024-06-05 |
