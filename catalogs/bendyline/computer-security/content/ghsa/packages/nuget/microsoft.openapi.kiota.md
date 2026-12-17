---
id: "ghsa-package-nuget-microsoft.openapi.kiota"
title: "Microsoft.OpenApi.Kiota"
aliases:
  - "NuGet/Microsoft.OpenApi.Kiota"
  - "Microsoft.OpenApi.Kiota (NuGet)"
  - "pkg:nuget/Microsoft.OpenApi.Kiota"
ghsaPackage:
  ecosystem: "NuGet"
  name: "Microsoft.OpenApi.Kiota"
  advisories: 22
  low: 1
  high: 15
  moderate: 2
  critical: 4
  latest: "2026-10-06"
---

# Microsoft.OpenApi.Kiota

Security advisories reviewed by GitHub for the NuGet package Microsoft.OpenApi.Kiota: 22 advisories (4 critical, 15 high, 2 moderate, 1 low), most recently published 2026-10-06. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=NuGet&q=Microsoft.OpenApi.Kiota>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-6gw6-rv2g-25mg](https://github.com/advisories/GHSA-6gw6-rv2g-25mg) (CVE-2026-105795) | LOW | Kiota: Unsafe oauth_card_path references in Kiota-generated API plugin manifests | introduced 1.25.1, fixed 1.35.0 | 1.35.0 | 2026-10-06 |
| [GHSA-rm89-rhwj-9j92](../../2026/10/GHSA-rm89-rhwj-9j92.md) (CVE-2026-105796) | HIGH | Kiota: Code injection through doc-comment delimiter reformation in Kiota Java and PHP generators | introduced 0.5.0, fixed 1.35.0 | 1.35.0 | 2026-10-06 |
| [GHSA-p5rm-jg5c-8c77](https://github.com/advisories/GHSA-p5rm-jg5c-8c77) (CVE-2026-73851) | MODERATE | Microsoft Kiota: Path traversal in generated plugin manifest static_template.file reference (percent-encoding bypass) | introduced 1.30.0, fixed 1.34.0 | 1.34.0 | 2026-07-24 |
| [GHSA-p5rm-jg5c-8c77](https://github.com/advisories/GHSA-p5rm-jg5c-8c77) (CVE-2026-73851) | MODERATE | Microsoft Kiota: Path traversal in generated plugin manifest static_template.file reference (percent-encoding bypass) | introduced 0, fixed 1.29.1 | 1.29.1 | 2026-07-24 |
| [GHSA-4vv7-jj25-4gh6](https://github.com/advisories/GHSA-4vv7-jj25-4gh6) (CVE-2026-59866) | HIGH | Microsoft Kiota: Arbitrary file write + code-injection via x-ms-kiota-info clientClassName and clientNamespaceName | introduced 1.30.0, fixed 1.32.5 | 1.32.5 | 2026-07-24 |
| [GHSA-4vv7-jj25-4gh6](https://github.com/advisories/GHSA-4vv7-jj25-4gh6) (CVE-2026-59866) | HIGH | Microsoft Kiota: Arbitrary file write + code-injection via x-ms-kiota-info clientClassName and clientNamespaceName | introduced 0, fixed 1.29.1 | 1.29.1 | 2026-07-24 |
| [GHSA-hq9q-27g5-qwpj](https://github.com/advisories/GHSA-hq9q-27g5-qwpj) (CVE-2026-59865) | CRITICAL | Microsoft Kiota: Command injection via x-ms-kiota-info dependencyInstallCommand surfaced by \`kiota info\` | introduced 1.30.0, fixed 1.32.5 | 1.32.5 | 2026-07-24 |
| [GHSA-hq9q-27g5-qwpj](https://github.com/advisories/GHSA-hq9q-27g5-qwpj) (CVE-2026-59865) | CRITICAL | Microsoft Kiota: Command injection via x-ms-kiota-info dependencyInstallCommand surfaced by \`kiota info\` | introduced 0, fixed 1.29.1 | 1.29.1 | 2026-07-24 |
| [GHSA-4rj6-vrwv-wr8m](https://github.com/advisories/GHSA-4rj6-vrwv-wr8m) (CVE-2026-59863) | HIGH | Microsoft Kiota Workspace-config poisoning: out-of-repo file write + generation-time SSRF | introduced 1.30.0, fixed 1.32.5 | 1.32.5 | 2026-07-24 |
| [GHSA-4rj6-vrwv-wr8m](https://github.com/advisories/GHSA-4rj6-vrwv-wr8m) (CVE-2026-59863) | HIGH | Microsoft Kiota Workspace-config poisoning: out-of-repo file write + generation-time SSRF | introduced 0, fixed 1.29.1 | 1.29.1 | 2026-07-24 |
| [GHSA-rg4h-fpcp-2qm8](https://github.com/advisories/GHSA-rg4h-fpcp-2qm8) (CVE-2026-59867) | HIGH | Microsoft Kiota: Generation-time SSRF + remote/local file inclusion via unrestricted \$ref | introduced 1.30.0, fixed 1.32.5 | 1.32.5 | 2026-07-24 |
| [GHSA-rg4h-fpcp-2qm8](https://github.com/advisories/GHSA-rg4h-fpcp-2qm8) (CVE-2026-59867) | HIGH | Microsoft Kiota: Generation-time SSRF + remote/local file inclusion via unrestricted \$ref | introduced 0, fixed 1.29.1 | 1.29.1 | 2026-07-24 |
| [GHSA-4jwf-m4wg-8p66](https://github.com/advisories/GHSA-4jwf-m4wg-8p66) (CVE-2026-59864) | CRITICAL | Microsoft Kiota: Path/URL injection into generated Copilot plugin manifest via x-ai-\* extensions | introduced 1.30.0, fixed 1.32.5 | 1.32.5 | 2026-07-24 |
| [GHSA-4jwf-m4wg-8p66](https://github.com/advisories/GHSA-4jwf-m4wg-8p66) (CVE-2026-59864) | CRITICAL | Microsoft Kiota: Path/URL injection into generated Copilot plugin manifest via x-ai-\* extensions | introduced 0, fixed 1.29.1 | 1.29.1 | 2026-07-24 |
| [GHSA-jqwh-526h-c92j](https://github.com/advisories/GHSA-jqwh-526h-c92j) (CVE-2026-59859) | HIGH | Microsoft Kiota: Code Generation Literal Injection in Kiota PHP Generator | introduced 1.30.0, fixed 1.32.4 | 1.32.4 | 2026-07-24 |
| [GHSA-jqwh-526h-c92j](https://github.com/advisories/GHSA-jqwh-526h-c92j) (CVE-2026-59859) | HIGH | Microsoft Kiota: Code Generation Literal Injection in Kiota PHP Generator | introduced 0, fixed 1.29.1 | 1.29.1 | 2026-07-24 |
| [GHSA-7f3j-j7jj-r3vr](https://github.com/advisories/GHSA-7f3j-j7jj-r3vr) (CVE-2026-59862) | HIGH | Microsoft Kiota: Code Generation Literal Injection in Kiota Python Generator | introduced 0, fixed 1.29.1 | 1.29.1 | 2026-07-24 |
| [GHSA-xg2h-5xr2-29jw](https://github.com/advisories/GHSA-xg2h-5xr2-29jw) (CVE-2026-59861) | HIGH | Microsoft Kiota: Code Generation Literal Injection in Kiota Ruby Generator | introduced 0, fixed 1.29.1 | 1.29.1 | 2026-07-24 |
| [GHSA-3hrf-2gc2-mx32](https://github.com/advisories/GHSA-3hrf-2gc2-mx32) (CVE-2026-59860) | HIGH | Microsoft Kiota: XML Doc-Comment Newline Breakout Code Injection | introduced 1.30.0, fixed 1.32.3 | 1.32.3 | 2026-07-24 |
| [GHSA-3hrf-2gc2-mx32](https://github.com/advisories/GHSA-3hrf-2gc2-mx32) (CVE-2026-59860) | HIGH | Microsoft Kiota: XML Doc-Comment Newline Breakout Code Injection | introduced 0, fixed 1.29.1 | 1.29.1 | 2026-07-24 |
| [GHSA-2hx3-vp6r-mg3f](https://github.com/advisories/GHSA-2hx3-vp6r-mg3f) (CVE-2026-41134) | HIGH | Kiota: Code Generation Literal Injection | introduced 1.30.0, fixed 1.31.1 | 1.31.1 | 2026-04-14 |
| [GHSA-2hx3-vp6r-mg3f](https://github.com/advisories/GHSA-2hx3-vp6r-mg3f) (CVE-2026-41134) | HIGH | Kiota: Code Generation Literal Injection | introduced 0, fixed 1.29.1 | 1.29.1 | 2026-04-14 |
