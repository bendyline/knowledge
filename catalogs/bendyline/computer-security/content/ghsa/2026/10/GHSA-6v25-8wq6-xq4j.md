---
id: "ghsa-6v25-8wq6-xq4j"
title: "GHSA-6v25-8wq6-xq4j: Hazelcast allows arbitrary member memory access by low-privileged client"
aliases:
  - "GHSA-6v25-8wq6-xq4j"
  - "CVE-2026-107726"
order: 79738991
ghsa:
  id: "GHSA-6v25-8wq6-xq4j"
  severity: "CRITICAL"
  published: "2026-10-08T22:10:29Z"
  modified: "2026-10-08T22:10:29Z"
  ecosystems:
    - "Maven"
  packages:
    - "com.hazelcast:hazelcast"
  cwes:
    - "CWE-20"
---

# GHSA-6v25-8wq6-xq4j: Hazelcast allows arbitrary member memory access by low-privileged client

| Field | Value |
| --- | --- |
| Advisory | GHSA-6v25-8wq6-xq4j |
| Aliases | CVE-2026-107726 |
| GitHub severity | CRITICAL |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-20](https://cwe.mitre.org/data/definitions/20.html) |
| Published | 2026-10-08T22:10:29Z |
| Modified | 2026-10-08T22:10:29Z |
| Reviewed by GitHub | 2026-10-08T22:10:29Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `com.hazelcast:hazelcast` | introduced 5.6.0, fixed 5.7.0; versions 5.6.0 |  |
| Maven | `com.hazelcast:hazelcast` | introduced 5.5.0, fixed 5.7.0 | \< 5.5.10 |
| Maven | `com.hazelcast:hazelcast` | introduced 0, fixed 5.7.0 | \< 5.4.5 |

## Details

##### Impact

A flaw has been found in Hazelcast Enterprise Edition and Community Edition, which would allow a low-privileged malicious client to read arbitrary data in memory from any cluster member (including Java heap memory, off-heap data, and JVM process address space). Additionally, such a client may be able to cause one or more cluster members to crash, or in some Enterprise Edition configurations also corrupt memory contents, potentially leading to remote code execution. Both slim and full distributions are affected.

##### Patches

Enterprise customers should upgrade to a fixed version of Hazelcast Enterprise Edition:
 * 5.7.0
 * 5.6.1
 * 5.5.10
 * 5.4.5
 
Customers with extended support contracts should contact Hazelcast Support for information on patches for older versions.

Community Edition users should upgrade to version 5.7.0.

Hazelcast also recommends all customers follow the advice in our [Security Hardening guide](https://docs.hazelcast.com/hazelcast/5.7/secure-cluster/hardening-recommendations), including:

 * Ensure [Hazelcast Security](https://docs.hazelcast.com/hazelcast/5.7/security/enable-security) is enabled and [client authorization](https://docs.hazelcast.com/hazelcast/5.7/security/client-authorization) is enforced.
 * Define an [explicit allowlist for zero config Compact serialization](https://docs.hazelcast.com/hazelcast/5.7/serialization/compact-serialization#zero-config-filter).
 * Avoid deploying clients on internet-facing non-secure networks or non-secure hosts.
 * Ensure your Hazelcast cluster is appropriately protected by firewall rules.
 * Disable any features you are not using.

##### Workarounds
If you cannot update to a fixed version immediately, restrict cluster access to trusted clients only and ensure clients are hardened against compromise.

##### References

[Security Advisory on the Hazelcast Support Portal](https://support.hazelcast.com/s/article/Security-Advisory-GHSA-6v25-8wq6-xq4j)

## References

- WEB: <https://github.com/hazelcast/hazelcast/security/advisories/GHSA-6v25-8wq6-xq4j>
- WEB: <https://github.com/hazelcast/hazelcast/commit/361979da12f18950c24719db832ca6c5e7c0534f>
- WEB: <https://docs.hazelcast.com/hazelcast/5.7/release-notes/community>
- WEB: <https://docs.hazelcast.com/hazelcast/5.7/release-notes/enterprise>
- PACKAGE: <https://github.com/hazelcast/hazelcast>
- WEB: <https://github.com/hazelcast/hazelcast/releases/tag/v5.7.0>
