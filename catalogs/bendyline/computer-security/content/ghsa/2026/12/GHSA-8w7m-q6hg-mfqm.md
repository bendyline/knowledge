---
id: "ghsa-8w7m-q6hg-mfqm"
title: "GHSA-8w7m-q6hg-mfqm: imgproxy source-address guard permits CGNAT addresses"
aliases:
  - "GHSA-8w7m-q6hg-mfqm"
  - "CVE-2026-115582"
order: 79738791
ghsa:
  id: "GHSA-8w7m-q6hg-mfqm"
  severity: "HIGH"
  published: "2026-12-08T18:20:05Z"
  modified: "2026-12-08T18:20:06Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/imgproxy/imgproxy"
  cwes:
    - "CWE-918"
---

# GHSA-8w7m-q6hg-mfqm: imgproxy source-address guard permits CGNAT addresses

| Field | Value |
| --- | --- |
| Advisory | GHSA-8w7m-q6hg-mfqm |
| Aliases | CVE-2026-115582 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N` |
| Weaknesses | [CWE-918](https://cwe.mitre.org/data/definitions/918.html) |
| Published | 2026-12-08T18:20:05Z |
| Modified | 2026-12-08T18:20:06Z |
| Reviewed by GitHub | 2026-12-08T18:20:05Z |
| Published by NVD | 2026-12-07T21:17:42Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/imgproxy/imgproxy | introduced 0, fixed 4.0.12 | \<= 4.0.11 |

## Details

#### Affected product

imgproxy's HTTP/HTTPS source-image fetcher when `IMGPROXY_ALLOW_PRIVATE_SOURCE_ADDRESSES=false` and an untrusted party can select a source URL.

#### Summary

The source-address guard permits addresses in `100.64.0.0/10` because `VerifySourceNetwork` relies on Go's `net.IP.IsPrivate()`, which does not classify the RFC 6598 shared address space as private.

A request for a reachable CGNAT address therefore proceeds to the TCP dial even when the private-source-address option is disabled. This behavior predates CVE-2025-24354; that fix added the separate `IsUnspecified()` check for `0.0.0.0`.

#### Technical details

In v3, `security/source.go` implements `VerifySourceNetwork`. The current implementation is `fetcher/transport/generichttp/generic_http.go`, where `VerifySourceNetwork` rejects loopback/unspecified, link-local, and `ip.IsPrivate()` addresses.

`fetcher/transport/transport.go` creates the generic HTTP transport with network verification enabled. No explicit CIDR check covers `100.64.0.0/10`, so `VerifySourceNetwork` returns success for a CGNAT address when `AllowPrivateSourceAddresses` is false.

The same predicates do not reject an address in `64:ff9b::/96`. That path requires a deployment-specific NAT64 translator and has not been independently verified end to end; it should be assessed separately before being included in the final advisory scope.

#### Preconditions

- `IMGPROXY_ALLOW_PRIVATE_SOURCE_ADDRESSES=false`.
- An attacker can cause imgproxy to process an attacker-selected HTTP or HTTPS source URL, either directly or through an application that signs such URLs.
- A service at an address in `100.64.0.0/10` is reachable from the imgproxy host.

#### Verification

1. Configure a controlled test deployment with `IMGPROXY_ALLOW_PRIVATE_SOURCE_ADDRESSES=false`.
2. Use a valid image-processing request with source URL `http://10.0.0.1/<test-image>`. The source-address guard should reject the request before a connection is made.
3. Repeat with a controlled reachable source URL in `http://100.64.0.0/10/<test-image>`.
4. Observe that imgproxy attempts the connection and that the controlled server receives the request.

A unit regression test can call `VerifySourceNetwork` with private addresses disabled: `10.0.0.1` must return an error, while `100.64.0.1` currently returns no error.

#### Impact

An attacker who meets the preconditions can make imgproxy attempt HTTP requests to CGNAT-addressed services reachable from the imgproxy host. The verified consequence is an SSRF boundary bypass for that address range; this evidence does not establish access to a particular cloud metadata service, non-image response disclosure, host compromise, or cross-tenant impact.

#### Affected versions

The guard and `IMGPROXY_ALLOW_PRIVATE_SOURCE_ADDRESSES` option were introduced by commit `1a9768a2c682e88820064aa3d9a05ea234ff3cc4`. The first release containing that commit is `v3.15.0`.

The behavior is present in the latest verified v3 release, `v3.31.4`, and the latest verified v4 release, `v4.0.11`. No released fix was identified.

#### Remediation

If the intended policy is to deny CGNAT addresses when private source addresses are disabled, add an explicit `100.64.0.0/10` check in `VerifySourceNetwork`.

Add regression coverage for RFC 1918 denial, CGNAT denial, and public-address allowance. Decide separately whether NAT64 prefixes belong in this policy and, if so, add an end-to-end test for the supported translation topology.

#### Evidence

- Commit `1a9768a2c682e88820064aa3d9a05ea234ff3cc4` introduced the network guard and the private-source-address option.
- Commit `3d4fed6842aa8930ec224d0ad75b0079b858e081` fixed CVE-2025-24354 by adding `IsUnspecified()`; it did not add a CGNAT check.
- Source behavior was verified in `v3.15.0`, `v3.31.4`, `v4.0.11`, and the current `master` branch.

## References

- WEB: <https://github.com/imgproxy/imgproxy/security/advisories/GHSA-8w7m-q6hg-mfqm>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-115582>
- WEB: <https://github.com/imgproxy/imgproxy/pull/1703>
- WEB: <https://github.com/imgproxy/imgproxy/commit/0a5218f5f370093d0d841b45cd23622667153b38>
- WEB: <https://github.com/imgproxy/imgproxy/commit/1a9768a2c682e88820064aa3d9a05ea234ff3cc4>
- PACKAGE: <https://github.com/imgproxy/imgproxy>
- WEB: <https://github.com/imgproxy/imgproxy/releases/tag/v4.0.12>
