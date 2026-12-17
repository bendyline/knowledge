---
id: "ghsa-package-go-go.opentelemetry.io-otel-sdk"
title: "go.opentelemetry.io/otel/sdk"
aliases:
  - "Go/go.opentelemetry.io/otel/sdk"
  - "go.opentelemetry.io/otel/sdk (Go)"
  - "pkg:golang/go.opentelemetry.io/otel/sdk"
  - "sdk"
ghsaPackage:
  ecosystem: "Go"
  name: "go.opentelemetry.io/otel/sdk"
  advisories: 5
  moderate: 2
  low: 1
  high: 2
  latest: "2026-11-13"
---

# go.opentelemetry.io/otel/sdk

Security advisories reviewed by GitHub for the Go package go.opentelemetry.io/otel/sdk: 5 advisories (2 high, 2 moderate, 1 low), most recently published 2026-11-13. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=go.opentelemetry.io%2Fotel%2Fsdk>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-q7gw-24fr-5p69](https://github.com/advisories/GHSA-q7gw-24fr-5p69) (CVE-2026-128085) | MODERATE | opentelemetry-go: AttributeValueLengthLimit is fully bypassed by attribute values composed of valid U+FFFD runes | introduced 1.33.0, fixed 1.47.0 | 1.47.0 | 2026-11-13 |
| [GHSA-p9f8-wvj8-2fg8](https://github.com/advisories/GHSA-p9f8-wvj8-2fg8) (CVE-2026-81869) | MODERATE | OpenTelemetry-Go: UTF-8 replacement rune bypasses attribute length truncation | introduced 1.10.0, fixed 1.33.0 | 1.33.0 | 2026-09-29 |
| [GHSA-8wmf-6v46-5gfg](https://github.com/advisories/GHSA-8wmf-6v46-5gfg) (CVE-2026-81870) | LOW | OpenTelemetry-Go: Exporter config logging may leak endpoint URLs in info logs | introduced 1.5.0, fixed 1.45.0 | 1.45.0 | 2026-09-17 |
| [GHSA-hfvc-g4fc-pqhx](https://github.com/advisories/GHSA-hfvc-g4fc-pqhx) (CVE-2026-39883) | HIGH | opentelemetry-go: BSD kenv command not using absolute path enables PATH hijacking | introduced 1.15.0, fixed 1.43.0 | 1.43.0 | 2026-04-08 |
| [GHSA-9h8m-3fm2-qjrq](https://github.com/advisories/GHSA-9h8m-3fm2-qjrq) (CVE-2026-24051) | HIGH | OpenTelemetry Go SDK Vulnerable to Arbitrary Code Execution via PATH Hijacking | introduced 1.21.0, fixed 1.40.0 | 1.40.0 | 2026-02-02 |
