---
id: "ghsa-package-go-github.com-gofiber-fiber-v2"
title: "github.com/gofiber/fiber/v2"
aliases:
  - "Go/github.com/gofiber/fiber/v2"
  - "github.com/gofiber/fiber/v2 (Go)"
  - "pkg:golang/github.com/gofiber/fiber/v2"
  - "fiber"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/gofiber/fiber/v2"
  advisories: 13
  moderate: 6
  critical: 4
  high: 3
  latest: "2026-10-30"
---

# github.com/gofiber/fiber/v2

Security advisories reviewed by GitHub for the Go package github.com/gofiber/fiber/v2: 13 advisories (4 critical, 3 high, 6 moderate), most recently published 2026-10-30. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fgofiber%2Ffiber%2Fv2>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-g5jq-qmqr-qrwf](https://github.com/advisories/GHSA-g5jq-qmqr-qrwf) (CVE-2026-119285) | MODERATE | Fiber: CORS wildcard origins matched without a dot boundary, allowing credentialed cross-origin reads | introduced 2.52.1, fixed 2.52.3 | 2.52.3 | 2026-10-30 |
| [GHSA-gcfq-8gqf-4876](https://github.com/advisories/GHSA-gcfq-8gqf-4876) (CVE-2026-45045) | MODERATE | GoFiber Vulnerable to X-Real-IP Spoofing via Header.Add() in BalancerForward | introduced 0, fixed 2.52.14 | 2.52.14 | 2026-07-02 |
| [GHSA-qjv7-627w-8qjv](https://github.com/advisories/GHSA-qjv7-627w-8qjv) (CVE-2026-42554) | MODERATE | Fiber vulnerable to XSS in AutoFormat Content Negotiation | introduced 0, fixed 2.52.13 | 2.52.13 | 2026-05-05 |
| [GHSA-mrq8-rjmw-wpq3](https://github.com/advisories/GHSA-mrq8-rjmw-wpq3) (CVE-2026-25882) | MODERATE | Fiber has a Denial of Service Vulnerability via Route Parameter Overflow | introduced 0, fixed 2.52.12 | 2.52.12 | 2026-02-24 |
| [GHSA-68rr-p4fp-j59v](https://github.com/advisories/GHSA-68rr-p4fp-j59v) (CVE-2025-66630) | CRITICAL | Fiber has an insecure fallback in utils.UUIDv4() / utils.UUID() — predictable / zero‑UUID on crypto/rand failure | introduced 0, fixed 2.52.11 | 2.52.11 | 2026-02-09 |
| [GHSA-qx2q-88mx-vhg7](https://github.com/advisories/GHSA-qx2q-88mx-vhg7) (CVE-2025-54801) | HIGH | Fiber Crashes in BodyParser Due to Unvalidated Large Slice Index in Decoder | introduced 0, fixed 2.52.9 | 2.52.9 | 2025-08-05 |
| [GHSA-hg3g-gphw-5hhm](https://github.com/advisories/GHSA-hg3g-gphw-5hhm) (CVE-2025-48075) | HIGH | Fiber panics when fiber.Ctx.BodyParser parses invalid range index | introduced 2.52.6, fixed 2.52.7 | 2.52.7 | 2025-05-22 |
| [GHSA-98j2-3j3p-fw2v](https://github.com/advisories/GHSA-98j2-3j3p-fw2v) (CVE-2024-38513) | CRITICAL | Session Middleware Token Injection Vulnerability | introduced 0, fixed 2.52.5 | 2.52.5 | 2024-07-01 |
| [GHSA-fmg4-x8pw-hjhg](https://github.com/advisories/GHSA-fmg4-x8pw-hjhg) (CVE-2024-25124) | CRITICAL | Fiber has Insecure CORS Configuration, Allowing Wildcard Origin with Credentials | introduced 0, fixed 2.52.1 | 2.52.1 | 2024-02-22 |
| [GHSA-mv73-f69x-444p](https://github.com/advisories/GHSA-mv73-f69x-444p) (CVE-2023-45141) | HIGH | Go Fiber CSRF Token Validation Vulnerability | introduced 0, fixed 2.50.0 | 2.50.0 | 2023-10-17 |
| [GHSA-94w9-97p3-p368](https://github.com/advisories/GHSA-94w9-97p3-p368) (CVE-2023-45128) | CRITICAL | CSRF Token Reuse Vulnerability | introduced 0, fixed 2.50.0 | 2.50.0 | 2023-10-17 |
| [GHSA-3q5p-3558-364f](https://github.com/advisories/GHSA-3q5p-3558-364f) (CVE-2023-41338) | MODERATE | Fiber unauthorized access vulnerability in \`ctx.IsFromLocal()\` | introduced 0, fixed 2.49.2 | 2.49.2 | 2023-09-08 |
| [GHSA-927h-x4qj-r242](https://github.com/advisories/GHSA-927h-x4qj-r242) (CVE-2018-20744) | MODERATE | github.com/gofiber/fiber/v2 vulnerable to Origin Validation Error | introduced 2.0.0, fixed 2.43.0 | 2.43.0 | 2022-05-14 |
