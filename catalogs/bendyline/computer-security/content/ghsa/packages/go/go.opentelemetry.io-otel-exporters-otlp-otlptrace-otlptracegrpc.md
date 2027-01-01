---
id: "ghsa-package-go-go.opentelemetry.io-otel-exporters-otlp-otlptrace-otlptracegrpc"
title: "go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracegrpc"
aliases:
  - "Go/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracegrpc"
  - "go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracegrpc (Go)"
  - "pkg:golang/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracegrpc"
  - "otlptracegrpc"
ghsaPackage:
  ecosystem: "Go"
  name: "go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracegrpc"
  advisories: 4
  moderate: 3
  low: 1
  latest: "2026-12-29"
---

# go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracegrpc

Security advisories reviewed by GitHub for the Go package go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracegrpc: 4 advisories (3 moderate, 1 low), most recently published 2026-12-29. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=go.opentelemetry.io%2Fotel%2Fexporters%2Fotlp%2Fotlptrace%2Fotlptracegrpc>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-49pp-h3pg-v763](https://github.com/advisories/GHSA-49pp-h3pg-v763) (CVE-2026-162188) | MODERATE | OpenTelemetry-Go: Malformed HTTP input can cause loss of unrelated spans in an OTLP export batch | introduced 0, fixed 1.48.0 | 1.48.0 | 2026-12-29 |
| [GHSA-fjhj-hvgg-j937](https://github.com/advisories/GHSA-fjhj-hvgg-j937) (CVE-2026-162186) | MODERATE | OpenTelemetry-Go: OTLP retry budget bypass on saturated throttle can block exports | introduced 1.0.0-RC1, fixed 1.48.0 | 1.48.0 | 2026-12-29 |
| [GHSA-g3pw-h497-xqr9](https://github.com/advisories/GHSA-g3pw-h497-xqr9) (CVE-2026-162195) | MODERATE | OpenTelemetry Go: Malformed OTLP exporter headers can disclose credentials in application logs | introduced 1.11.2, fixed 1.48.0 | 1.48.0 | 2026-12-29 |
| [GHSA-8wmf-6v46-5gfg](https://github.com/advisories/GHSA-8wmf-6v46-5gfg) (CVE-2026-81870) | LOW | OpenTelemetry-Go: Exporter config logging may leak endpoint URLs in info logs | introduced 1.5.0, fixed 1.45.0 | 1.45.0 | 2026-09-17 |
