---
id: "ghsa-package-go-go.opentelemetry.io-otel-exporters-otlp-otlptrace"
title: "go.opentelemetry.io/otel/exporters/otlp/otlptrace"
aliases:
  - "Go/go.opentelemetry.io/otel/exporters/otlp/otlptrace"
  - "go.opentelemetry.io/otel/exporters/otlp/otlptrace (Go)"
  - "pkg:golang/go.opentelemetry.io/otel/exporters/otlp/otlptrace"
  - "otlptrace"
ghsaPackage:
  ecosystem: "Go"
  name: "go.opentelemetry.io/otel/exporters/otlp/otlptrace"
  advisories: 3
  moderate: 2
  low: 1
  latest: "2026-12-29"
---

# go.opentelemetry.io/otel/exporters/otlp/otlptrace

Security advisories reviewed by GitHub for the Go package go.opentelemetry.io/otel/exporters/otlp/otlptrace: 3 advisories (2 moderate, 1 low), most recently published 2026-12-29. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=go.opentelemetry.io%2Fotel%2Fexporters%2Fotlp%2Fotlptrace>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-49pp-h3pg-v763](https://github.com/advisories/GHSA-49pp-h3pg-v763) (CVE-2026-162188) | MODERATE | OpenTelemetry-Go: Malformed HTTP input can cause loss of unrelated spans in an OTLP export batch | introduced 0, fixed 1.48.0 | 1.48.0 | 2026-12-29 |
| [GHSA-fjhj-hvgg-j937](https://github.com/advisories/GHSA-fjhj-hvgg-j937) (CVE-2026-162186) | MODERATE | OpenTelemetry-Go: OTLP retry budget bypass on saturated throttle can block exports | introduced 1.0.0-RC1 |  | 2026-12-29 |
| [GHSA-8wmf-6v46-5gfg](https://github.com/advisories/GHSA-8wmf-6v46-5gfg) (CVE-2026-81870) | LOW | OpenTelemetry-Go: Exporter config logging may leak endpoint URLs in info logs | introduced 1.5.0, fixed 1.45.0 | 1.45.0 | 2026-09-17 |
