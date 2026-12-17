---
id: "ghsa-package-go-github.com-getkin-kin-openapi"
title: "github.com/getkin/kin-openapi"
aliases:
  - "Go/github.com/getkin/kin-openapi"
  - "github.com/getkin/kin-openapi (Go)"
  - "pkg:golang/github.com/getkin/kin-openapi"
  - "kin-openapi"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/getkin/kin-openapi"
  advisories: 14
  high: 9
  moderate: 4
  critical: 1
  latest: "2026-10-16"
---

# github.com/getkin/kin-openapi

Security advisories reviewed by GitHub for the Go package github.com/getkin/kin-openapi: 14 advisories (1 critical, 9 high, 4 moderate), most recently published 2026-10-16. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fgetkin%2Fkin-openapi>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-74vm-87hj-r66f](../../2026/10/GHSA-74vm-87hj-r66f.md) (CVE-2026-100349) | HIGH | kin-openapi openapi3filter: nil-pointer panic in ValidateResponse on a response header declared with content | introduced 0, fixed 0.146.0 | 0.146.0 | 2026-10-16 |
| [GHSA-vrcc-3ch7-hppw](../../2026/10/GHSA-vrcc-3ch7-hppw.md) (CVE-2026-100353) | HIGH | kin-openapi: Incomplete Fix for GHSA-p6wj-qrr4-pgh5: Three Unpatched nil-Items Panic Paths in openapi3filter | introduced 0.136.0, fixed 0.149.0 | 0.149.0 | 2026-10-15 |
| [GHSA-g8cf-rcjf-c8cf](../../2026/10/GHSA-g8cf-rcjf-c8cf.md) (CVE-2026-100354) | HIGH | kin-openapi: Uncontrolled Recursion on Circular allOf/anyOf/oneOf Schemas Causes Fatal Process Crash | introduced 0, fixed 0.149.0 | 0.149.0 | 2026-10-15 |
| [GHSA-rj39-cv6w-8wv7](../../2026/10/GHSA-rj39-cv6w-8wv7.md) (CVE-2026-100352) | HIGH | kin-openapi: YAML NaN/Inf Values Bypass Built-in Guards and Panic via OAS 3.1 Validation Path | introduced 0, fixed 0.148.0 | 0.148.0 | 2026-10-15 |
| [GHSA-23vg-4cjm-66q5](../../2026/10/GHSA-23vg-4cjm-66q5.md) (CVE-2026-100351) | HIGH | kin-openapi: ValidationHandler security-requirement bypass via encoded-path operation confusion | introduced 0.144.0, fixed 0.147.0 | 0.147.0 | 2026-10-15 |
| [GHSA-h4r5-mxv5-8mjc](https://github.com/advisories/GHSA-h4r5-mxv5-8mjc) (CVE-2026-100350) | MODERATE | kin-openapi deepObject query decoding repeatedly compiles an invariant regular expression | introduced 0.145.0, fixed 0.146.0 | 0.146.0 | 2026-10-15 |
| [GHSA-mh7x-f8wq-4jhx](https://github.com/advisories/GHSA-mh7x-f8wq-4jhx) (CVE-2026-100348) | MODERATE | kin-openapi spec loader panics on a self-referential additionalProperties \$ref (nil-pointer DoS) | introduced 0, fixed 0.145.0 | 0.145.0 | 2026-10-15 |
| [GHSA-fh4f-47mf-f2gj](https://github.com/advisories/GHSA-fh4f-47mf-f2gj) (CVE-2026-100347) | MODERATE | kin-openapi: Unauthenticated panic (DoS) in openapi3filter legacy router via non-canonical/unsupported HTTP method on a static path | introduced 0, fixed 0.145.0 | 0.145.0 | 2026-10-15 |
| [GHSA-p6wj-qrr4-pgh5](../../2026/10/GHSA-p6wj-qrr4-pgh5.md) (CVE-2026-97394) | HIGH | kin-openapi: Nil-pointer dereference panic in openapi3filter for OpenAPI 3.1 array schemas missing items | introduced 0.136.0, fixed 0.143.0 | 0.143.0 | 2026-10-15 |
| [GHSA-xhj3-7xw9-vr34](https://github.com/advisories/GHSA-xhj3-7xw9-vr34) (CVE-2026-77354) | HIGH | kin-openapi has uncontrolled resource consumption in openapi3filter deepObject query parameter decoding | introduced 0.124.0, fixed 0.142.0 | 0.142.0 | 2026-08-21 |
| [GHSA-mmfr-pmjx-hw9w](https://github.com/advisories/GHSA-mmfr-pmjx-hw9w) (CVE-2026-76905) | HIGH | kin-openapi openai3filter: nil-pointer panic in ConvertErrors on malformed multipart/form-data body enables unauthenticated DoS | introduced 0.10.0, fixed 0.141.0 | 0.141.0 | 2026-08-21 |
| [GHSA-jpcw-4wr7-c3vq](https://github.com/advisories/GHSA-jpcw-4wr7-c3vq) (CVE-2026-73502) | MODERATE | kin-openapi openapi3filter: unauthenticated nil-pointer panic when validating a request against a \`content\` parameter whose media type has no schema | introduced 0, fixed 0.144.0 | 0.144.0 | 2026-07-24 |
| [GHSA-r277-6w6q-xmqw](https://github.com/advisories/GHSA-r277-6w6q-xmqw) | CRITICAL | kin-openapi: ValidationHandler.Load() Fail-Open Authentication Bypass via NoopAuthenticationFunc Default | introduced 0, fixed 0.144.0 | 0.144.0 | 2026-07-24 |
| [GHSA-wq9g-9vfc-cfq9](https://github.com/advisories/GHSA-wq9g-9vfc-cfq9) (CVE-2025-30153) | HIGH | Improper Handling of Highly Compressed Data (Data Amplification) in github.com/getkin/kin-openapi/openapi3filter | introduced 0, fixed 0.131.0 | 0.131.0 | 2025-03-19 |
