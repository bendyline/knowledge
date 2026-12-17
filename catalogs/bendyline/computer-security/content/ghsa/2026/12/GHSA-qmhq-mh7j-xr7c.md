---
id: "ghsa-qmhq-mh7j-xr7c"
title: "GHSA-qmhq-mh7j-xr7c: MongoDB Node.js driver SRV validation can redirect database traffic outside the expected domain"
aliases:
  - "GHSA-qmhq-mh7j-xr7c"
  - "CVE-2026-126837"
order: 79738791
ghsa:
  id: "GHSA-qmhq-mh7j-xr7c"
  severity: "CRITICAL"
  published: "2026-12-08T23:20:41Z"
  modified: "2026-12-08T23:20:42Z"
  ecosystems:
    - "npm"
  packages:
    - "mongodb"
  cwes:
    - "CWE-180"
---

# GHSA-qmhq-mh7j-xr7c: MongoDB Node.js driver SRV validation can redirect database traffic outside the expected domain

| Field | Value |
| --- | --- |
| Advisory | GHSA-qmhq-mh7j-xr7c |
| Aliases | CVE-2026-126837 |
| GitHub severity | CRITICAL |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-180](https://cwe.mitre.org/data/definitions/180.html) |
| Published | 2026-12-08T23:20:41Z |
| Modified | 2026-12-08T23:20:42Z |
| Reviewed by GitHub | 2026-12-08T23:20:41Z |
| Published by NVD | 2026-11-12T17:17:33Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | mongodb | introduced 3.3.3, fixed 7.8.0 |  |

## Details

##### Impact
Users of `mongodb+srv://` are susceptible to a crafted SRV record (specifically its `target`) that would redirect their traffic through an attacker-controlled host. TLS does not mitigate this: the driver verifies the certificate against the host it was redirected to, which the attacker owns.
Applications using “mongodb://” connection strings are not impacted.

##### Workarounds
Use a `mongodb://` connection string with a list of hosts. This avoids SRV lookups.
The only other mitigation is upgrading the Node Driver to v7.8.0.

##### Proof of Concept
Reproducing this issue requires control of the DNS responses the driver receives. This issue cannot be triggered from the connection string or application input.

1. Point an application at a `mongodb+srv://` connection string with a host that is a domain you control, for example `mongodb+srv://cluster.example.com`
2. Serve an SRV response for `_mongodb._tcp[.cluster.example.com](http://.cluster.example.com/)` whose target is `attacker.exampl/.[example.com](http://example.com/)`. The name ends in the expected parent domain, so it passes the same-domain check, but the address the driver builds from stops at the `/`.
3. On an affected version the driver connects to `attacker.example`.
4. With version 7.8.0, the record is rejected during SRV resolution and connection is not attempted.

## References

- WEB: <https://github.com/mongodb/node-mongodb-native/security/advisories/GHSA-qmhq-mh7j-xr7c>
- WEB: <https://github.com/mongodb/node-mongodb-native/pull/5065>
- WEB: <https://github.com/mongodb/node-mongodb-native/commit/19e2d3b83768d78754de6332345303c95b9f67eb>
- PACKAGE: <https://github.com/mongodb/node-mongodb-native>
- WEB: <https://github.com/mongodb/node-mongodb-native/releases/tag/v7.8.0>
- WEB: <https://jira.mongodb.org/browse/NODE-7830>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/cve-2026-126837>
