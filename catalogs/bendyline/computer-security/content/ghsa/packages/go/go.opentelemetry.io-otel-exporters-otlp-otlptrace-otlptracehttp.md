---
id: "ghsa-package-go-go.opentelemetry.io-otel-exporters-otlp-otlptrace-otlptracehttp"
title: "go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp"
aliases:
  - "Go/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp"
  - "go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp (Go)"
  - "pkg:golang/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp"
  - "otlptracehttp"
ghsaPackage:
  ecosystem: "Go"
  name: "go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp"
  advisories: 5
  moderate: 4
  low: 1
  latest: "2026-12-29"
---

# go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp

Security advisories reviewed by GitHub for the Go package go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp: 5 advisories (4 moderate, 1 low), most recently published 2026-12-29. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=go.opentelemetry.io%2Fotel%2Fexporters%2Fotlp%2Fotlptrace%2Fotlptracehttp>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-49pp-h3pg-v763](https://github.com/advisories/GHSA-49pp-h3pg-v763) (CVE-2026-162188) | MODERATE | OpenTelemetry-Go: Malformed HTTP input can cause loss of unrelated spans in an OTLP export batch | introduced 0, fixed 1.48.0 | 1.48.0 | 2026-12-29 |
| [GHSA-fjhj-hvgg-j937](https://github.com/advisories/GHSA-fjhj-hvgg-j937) (CVE-2026-162186) | MODERATE | OpenTelemetry-Go: OTLP retry budget bypass on saturated throttle can block exports | introduced 1.0.0-RC2, fixed 1.48.0 | 1.48.0 | 2026-12-29 |
| [GHSA-g3pw-h497-xqr9](https://github.com/advisories/GHSA-g3pw-h497-xqr9) (CVE-2026-162195) | MODERATE | OpenTelemetry Go: Malformed OTLP exporter headers can disclose credentials in application logs | introduced 1.11.2, fixed 1.48.0 | 1.48.0 | 2026-12-29 |
| [GHSA-8wmf-6v46-5gfg](https://github.com/advisories/GHSA-8wmf-6v46-5gfg) (CVE-2026-81870) | LOW | OpenTelemetry-Go: Exporter config logging may leak endpoint URLs in info logs | introduced 1.5.0, fixed 1.45.0 | 1.45.0 | 2026-09-17 |
| [GHSA-w8rr-5gcm-pp58](https://github.com/advisories/GHSA-w8rr-5gcm-pp58) (CVE-2026-39882) | MODERATE | opentelemetry-go: OTLP HTTP exporters read unbounded HTTP response bodies | introduced 0, fixed 1.43.0 | 1.43.0 | 2026-04-08 |
