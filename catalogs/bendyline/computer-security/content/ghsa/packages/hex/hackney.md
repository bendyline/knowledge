---
id: "ghsa-package-hex-hackney"
title: "hackney"
aliases:
  - "Hex/hackney"
  - "hackney (Hex)"
  - "pkg:hex/hackney"
ghsaPackage:
  ecosystem: "Hex"
  name: "hackney"
  advisories: 13
  high: 6
  moderate: 4
  low: 3
  latest: "2026-06-26"
---

# hackney

Security advisories reviewed by GitHub for the Hex package hackney: 13 advisories (6 high, 4 moderate, 3 low), most recently published 2026-06-26. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Hex&q=hackney>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-9653-rcfr-5c62](https://github.com/advisories/GHSA-9653-rcfr-5c62) (CVE-2026-47067) | HIGH | Hackney vulnerable to atom-table exhaustion via unrecognized URL schemes | introduced 2.0.0, fixed 4.0.1 | 4.0.1 | 2026-06-26 |
| [GHSA-q8jg-fgj4-fphf](https://github.com/advisories/GHSA-q8jg-fgj4-fphf) (CVE-2026-47073) | HIGH | Hackney has unbounded buffer accumulation in WebSocket | introduced 2.0.0, fixed 4.0.1 | 4.0.1 | 2026-06-26 |
| [GHSA-f9vr-g2g2-x9fg](https://github.com/advisories/GHSA-f9vr-g2g2-x9fg) (CVE-2026-47072) | MODERATE | Hackney has CRLF / header injection in WebSocket upgrade request | introduced 2.0.0, fixed 4.0.1 | 4.0.1 | 2026-06-26 |
| [GHSA-j9wq-vxxc-94wf](https://github.com/advisories/GHSA-j9wq-vxxc-94wf) (CVE-2026-47075) | MODERATE | Hackney has CR/LF injection in query parameter | introduced 0, fixed 4.0.1 | 4.0.1 | 2026-06-26 |
| [GHSA-jq4m-q6p2-8gwc](https://github.com/advisories/GHSA-jq4m-q6p2-8gwc) (CVE-2026-47077) | HIGH | Hackney: Per-chunk timeout with unbounded body accumulation enables slow-drip OOM | introduced 2.0.0, fixed 4.0.1 | 4.0.1 | 2026-06-26 |
| [GHSA-h73q-4w9q-82h4](https://github.com/advisories/GHSA-h73q-4w9q-82h4) (CVE-2026-47070) | MODERATE | Hackney: Cross-origin Redirect Leaks Authorization, Cookie, and Request Body | introduced 3.1.1, fixed 4.0.1 | 4.0.1 | 2026-06-26 |
| [GHSA-pj7v-xfvx-wmjq](https://github.com/advisories/GHSA-pj7v-xfvx-wmjq) (CVE-2026-47076) | MODERATE | Hackney has SSRF allowlist bypass in hackney_url\:normalize/2 via percent-encoded host | introduced 0.13.0, fixed 4.0.1 | 4.0.1 | 2026-06-26 |
| [GHSA-mp55-p8c9-rfw2](https://github.com/advisories/GHSA-mp55-p8c9-rfw2) (CVE-2026-47069) | LOW | Hackney has CRLF / header injection via unvalidated \`domain\` and \`path\` options | introduced 0.9.0, fixed 4.0.1 | 4.0.1 | 2026-06-26 |
| [GHSA-gp9c-pm5m-5cxr](https://github.com/advisories/GHSA-gp9c-pm5m-5cxr) (CVE-2026-47071) | HIGH | Hackney: \`ssl\:connect/2\` post-handshake upgrade has no timeout | introduced 0.10.0, fixed 4.0.1 | 4.0.1 | 2026-06-26 |
| [GHSA-6cp8-v795-jr2j](https://github.com/advisories/GHSA-6cp8-v795-jr2j) (CVE-2026-47066) | HIGH | Hackney has an infinite loop on non-token byte at start of an Alt-Svc entry | introduced 2.0.0, fixed 4.0.1 | 4.0.1 | 2026-06-26 |
| [GHSA-76v6-f83q-pxvh](https://github.com/advisories/GHSA-76v6-f83q-pxvh) (withdrawn) | HIGH | Duplicate Advisory: Hackney has an Allocation of Resources Without Limits or Throttling vulnerabilit | introduced 2.0.0, fixed 4.0.1 | 4.0.1 | 2026-05-26 |
| [GHSA-9fm9-hp7p-53mf](https://github.com/advisories/GHSA-9fm9-hp7p-53mf) (CVE-2025-3864) | LOW | Hackney fails to properly release HTTP connections to the pool | introduced 0, fixed 1.24.0 | 1.24.0 | 2025-05-28 |
| [GHSA-vq52-99r9-h5pw](https://github.com/advisories/GHSA-vq52-99r9-h5pw) (CVE-2025-1211) | LOW | Server-side Request Forgery (SSRF) in hackney | introduced 0, fixed 1.21.0 | 1.21.0 | 2025-02-11 |
