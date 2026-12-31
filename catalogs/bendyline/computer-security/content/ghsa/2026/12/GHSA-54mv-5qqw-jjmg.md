---
id: "ghsa-54mv-5qqw-jjmg"
title: "GHSA-54mv-5qqw-jjmg: Forge: Denial of service via long host names in X.509 name constraint checks"
aliases:
  - "GHSA-54mv-5qqw-jjmg"
  - "CVE-2026-161287"
order: 79738769
ghsa:
  id: "GHSA-54mv-5qqw-jjmg"
  severity: "HIGH"
  published: "2026-12-30T00:45:06Z"
  modified: "2026-12-30T00:45:07Z"
  ecosystems:
    - "npm"
  packages:
    - "node-forge"
  cwes:
    - "CWE-407"
---

# GHSA-54mv-5qqw-jjmg: Forge: Denial of service via long host names in X.509 name constraint checks

| Field | Value |
| --- | --- |
| Advisory | GHSA-54mv-5qqw-jjmg |
| Aliases | CVE-2026-161287 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-407](https://cwe.mitre.org/data/definitions/407.html) |
| Published | 2026-12-30T00:45:06Z |
| Modified | 2026-12-30T00:45:07Z |
| Reviewed by GitHub | 2026-12-30T00:45:06Z |
| Published by NVD | 2026-12-28T23:18:33Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | node-forge | introduced 1.4.5, fixed 1.4.6; versions 1.4.5 |  |

## Details

##### Summary
In node-forge 1.4.5, `pki.verifyCertificateChain()` can block for seconds on a certificate chain with a very long host name, if the chain has a CA certificate with name constraints. The chain doesn't need to be trusted, so an unauthenticated TLS peer can send one. Fixed in node-forge 1.4.6. Earlier versions are not affected.

##### Details
The wildcard checks added in 1.4.5 (GHSA-v534-89xw-5wvm) scanned a host name more often than needed:

- To decide whether a commonName looks like a host name, the position of the first "." was searched again for each `*`. This is quadratic in the length of a commonName that consists of `*` characters.
- For each excluded dNSName subtree, the first label of the host name was found and searched for a wildcard again, and for wildcards a new host name was built. This multiplies the length of the name by the number of subtrees.

The limit on the number of name constraint checks counts pairs of names and subtrees, not their length, so it doesn't prevent this. The checks run before the chain is found to be untrusted.

With the fix, the needed parts of each name and subtree are determined once. The results of the checks don't change.

##### Patches
Fixed in node-forge 1.4.6.

##### Workarounds
Limit the size of certificates before passing them to `pki.verifyCertificateChain()`. TLS connections (`forge.tls`) have no option for this.

##### Proof of concept
Time for one call to `pki.verifyCertificateChain()` with an untrusted chain (Node.js 24):

| host name | excluded subtrees | 1.4.5 | 1.4.6 |
| --- | --- | --- | --- |
| 400,000 `*` and `.example.com` | 1 | 3.7 s | 0.03 s |
| 1,000,000 `a` and `.example.com` | 128,000 | 5.1 s | 0.2 s |
| `*.`, 200,000 `a` and `.example.com` | 16,000 | 1.5 s | 0.05 s |

The submitted PoC is in tests/pocs/ghsa-54mv-5qqw-jjmg.js. Regression tests are in tests/unit/x509.js ("should only scan long host names once").

##### Impact
Applications that use node-forge 1.4.5 to verify certificate chains from untrusted sources are affected, including `forge.tls` clients, and `forge.tls` servers that request client certificates. An attacker can block the JavaScript thread for seconds with each chain. The chain has a size of several hundred kilobytes to a few megabytes.

## References

- WEB: <https://github.com/digitalbazaar/forge/security/advisories/GHSA-54mv-5qqw-jjmg>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-161287>
- WEB: <https://github.com/digitalbazaar/forge/commit/7eac9a33f64075c0f5699fea60a2c491f5a957cf>
- PACKAGE: <https://github.com/digitalbazaar/forge>
- WEB: <https://github.com/digitalbazaar/forge/releases/tag/v1.4.6>
