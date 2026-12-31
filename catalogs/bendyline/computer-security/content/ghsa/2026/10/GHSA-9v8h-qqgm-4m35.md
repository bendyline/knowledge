---
id: "ghsa-9v8h-qqgm-4m35"
title: "GHSA-9v8h-qqgm-4m35: Brotli: Out-of-bounds write in the Brotli decoder (\"Node2Shell\") also affects the PyPI Brotli package"
aliases:
  - "GHSA-9v8h-qqgm-4m35"
  - "CVE-2026-111497"
order: 79738977
ghsa:
  id: "GHSA-9v8h-qqgm-4m35"
  severity: "CRITICAL"
  published: "2026-10-22T15:32:49Z"
  modified: "2026-12-29T23:35:09Z"
  ecosystems:
    - "PyPI"
    - "RubyGems"
  packages:
    - "brotli"
    - "brotlicffi"
    - "pyarrow"
  cwes:
    - "CWE-252"
---

# GHSA-9v8h-qqgm-4m35: Brotli: Out-of-bounds write in the Brotli decoder ("Node2Shell") also affects the PyPI Brotli package

| Field | Value |
| --- | --- |
| Advisory | GHSA-9v8h-qqgm-4m35 |
| Aliases | CVE-2026-111497 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-252](https://cwe.mitre.org/data/definitions/252.html) |
| Published | 2026-10-22T15:32:49Z |
| Modified | 2026-12-29T23:35:09Z |
| Reviewed by GitHub | 2026-10-23T19:08:08Z |
| Published by NVD | 2026-10-22T14:17:37Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Known exploitation

CVE-2026-111497 is in the CISA Known Exploited Vulnerabilities catalog: [KEV entry](../../../kev/2026/CVE-2026-111497.md)

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | brotli | introduced 1.0.3, fixed 1.2.1 |  |
| PyPI | brotlicffi | introduced 1.0.3, fixed 1.2.1.0 |  |
| PyPI | pyarrow | introduced 0.14.0, fixed 26.0.1 |  |
| RubyGems | brotli | introduced 0.2.1, fixed 0.9.1 |  |

## Details

A buffer overflow vulnerability in the Brotli decoder (c/dec/decode.c) in Google Brotli versions 1.0.3 through 1.2.0 on all platforms allows a remote unauthenticated attacker to corrupt adjacent decoder state memory, disclose sensitive memory contents, cause a denial of service, or potentially execute arbitrary code using a crafted Brotli-compressed stream.

Users need to update any Brotli libraries or binaries between 1.0.3 through 1.2.0 to the latest available version: 1.0.10 or 1.1.1 or 1.2.1.

## References

- WEB: <https://github.com/hyperxpro/Brotli4j/security/advisories/GHSA-x524-jrqf-vwq6>
- WEB: <https://github.com/oven-sh/bun/security/advisories/GHSA-663w-cv8g-jj2p>
- WEB: <https://github.com/qltysh/qlty/security/advisories/GHSA-63mr-23r7-97hq>
- WEB: <https://github.com/exoplatform/exo-community/security/advisories/GHSA-q8v5-r6xj-qqwq>
- WEB: <https://github.com/dotnet/runtime/security/advisories/GHSA-p3jp-9v83-76w9>
- WEB: <https://github.com/stefan-zander/brotlic/security/advisories/GHSA-764j-84wf-2r33>
- WEB: <https://github.com/andybalholm/brotli/security/advisories/GHSA-c9gr-gmg4-2vqv>
- WEB: <https://github.com/coder/blink/security/advisories/GHSA-fqv4-87wh-p5jg>
- WEB: <https://github.com/coder/code-server/security/advisories/GHSA-gcvg-jpfh-4xm8>
- WEB: <https://github.com/coder/xum/security/advisories/GHSA-jc59-wq3q-r794>
- WEB: <https://github.com/crane-casa/crane/security/advisories/GHSA-9j2w-jp4r-rpc7>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-111497>
- WEB: <https://github.com/miyucy/brotli/issues/64>
- WEB: <https://github.com/dotnet/announcements/issues/494>
- WEB: <https://github.com/apache/arrow/issues/55165>
- WEB: <https://github.com/miyucy/brotli/pull/65>
- WEB: <https://github.com/google/brotli/commit/0ed4268a4401abcb4472096340477cf4af7d1a2b>
- WEB: <https://github.com/google/brotli/commit/50a9b70a4d5e1443fc40927952276b68fffa83a0>
- WEB: <https://github.com/google/brotli/commit/b418fa81c48262a86a95332b0bc6d62c30aa78b6>
- WEB: <https://github.com/google/brotli/commit/da9806362874b9bd4b552a3af360b5d6347beb12>
- WEB: <https://lists.debian.org/debian-lts-announce/2026/10/msg00049.html>
- WEB: <https://nodejs.org/en/blog/vulnerability/october-2026-security-releases>
- WEB: <https://nodejs.org/en/blog/vulnerability/october-2026-security-releases#nodejs-brotli-decoder-out-of-bounds-write-permits-remote-code-execution-cve-2026-111497---high>
- WEB: <https://opensourcemalware.com/blog/node2shell-affects-python>
- WEB: <https://github.com/pypa/advisory-database/tree/main/vulns/brotlicffi/PYSEC-2026-4323.yaml>
- WEB: <https://github.com/pypa/advisory-database/tree/main/vulns/brotli/PYSEC-2026-4322.yaml>
- WEB: <https://patchtheplanet.org/brotli>
- WEB: <https://www.aikido.dev/blog/node2shell-nodejs-brotli-rce-cve-2026-111497>
- WEB: <https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-111497>
- WEB: <https://www.cve.org/CVERecord?id=CVE-2026-111497>
- WEB: <https://github.com/google/brotli/releases/tag/v1.2.1>
- WEB: <https://github.com/google/brotli/releases/tag/v1.1.1>
- WEB: <https://github.com/google/brotli/releases/tag/v1.0.10>
- PACKAGE: <https://github.com/google/brotli>
- WEB: <https://github.com/andybalholm/brotli/releases/tag/v1.2.7>
- ADVISORY: <https://github.com/advisories/GHSA-9v8h-qqgm-4m35>
- WEB: <https://ellio.tech/en/blog/node2shell-cve-2026-111497-rce-on-stock-nodejs-builds>
- WEB: <https://cert-portal.siemens.com/productcert/html/ssa-898633.html>
- WEB: <https://cert-portal.siemens.com/productcert/html/ssa-678870.html>
- WEB: <https://cert-portal.siemens.com/productcert/html/ssa-443410.html>
- WEB: <https://cert-portal.siemens.com/productcert/html/ssa-242944.html>
- WEB: <https://cert-portal.siemens.com/productcert/html/ssa-045512.html>
- WEB: <https://broccoli2shell.com>
- WEB: <https://arrow.apache.org/blog/2026/11/03/26.0.1-release>
- WEB: <http://www.openwall.com/lists/oss-security/2026/10/23/25>
- WEB: <http://www.openwall.com/lists/oss-security/2026/10/24/6>
- WEB: <http://www.openwall.com/lists/oss-security/2026/10/26/12>
- WEB: <http://www.openwall.com/lists/oss-security/2026/10/26/13>
- WEB: <http://www.openwall.com/lists/oss-security/2026/10/26/16>
- WEB: <http://www.openwall.com/lists/oss-security/2026/11/03/2>
