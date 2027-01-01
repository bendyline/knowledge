---
id: "ghsa-7cfq-22r6-qp73"
title: "GHSA-7cfq-22r6-qp73: Docker Engine insecure-registry fallback via malicious DNS responses"
aliases:
  - "GHSA-7cfq-22r6-qp73"
  - "CVE-2026-92543"
order: 79738778
ghsa:
  id: "GHSA-7cfq-22r6-qp73"
  severity: "HIGH"
  published: "2026-12-21T22:36:26Z"
  modified: "2026-12-21T22:36:27Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/moby/moby/v2"
    - "github.com/docker/docker"
  cwes:
    - "CWE-295"
---

# GHSA-7cfq-22r6-qp73: Docker Engine insecure-registry fallback via malicious DNS responses

| Field | Value |
| --- | --- |
| Advisory | GHSA-7cfq-22r6-qp73 |
| Aliases | CVE-2026-92543 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:P/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-295](https://cwe.mitre.org/data/definitions/295.html) |
| Published | 2026-12-21T22:36:26Z |
| Modified | 2026-12-21T22:36:27Z |
| Reviewed by GitHub | 2026-12-21T22:36:26Z |
| Published by NVD | 2026-10-07T17:17:02Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/moby/moby/v2 | introduced 0, fixed 2.0.0-beta.25 |  |
| Go | github.com/docker/docker | introduced 0, last_affected 28.5.2 |  |

## Details

Docker Engine classifies a registry hostname as insecure using a DNS check that matches if any resolved address is insecure. `loadInsecureRegistries()` injects `127.0.0.0/8` and `::1/128` as insecure CIDRs by default. `isCIDRMatch` resolves all of the hostname's addresses and returns true if a single address is in the insecure CIDR list. Because the transport re-dials the hostname rather than the CIDR-matching address, a DNS answer set of one loopback IP plus a non-loopback attacker IP disables certificate verification and enables HTTP fallback for the registry connection.

##### Impact
Disclosure of registry credentials sent via `X-Registry-Auth` to an attacker-controlled host with an invalid certificate, or substitution of a trusted image tag with attacker-controlled manifest and layers in image store.

##### Patches

The issue is fixed in Docker Engine v29.8.2. Users should upgrade to v29.8.2 or later (as per Repo-tag view). Package level impacted versions and patch are mentioned in the advisory. 

##### Workarounds

If upgrading is not immediately possible, ensure that registry hostnames resolve only to trusted, non-loopback IP addresses. For example, administrators can use a trusted DNS configuration or a local hosts-file entry to pin the registry hostname to its expected address.

Alternatively, restrict outbound network access from the Docker daemon so that registry connections can only reach trusted registry endpoints.

Removing entries from the `insecure-registries` configuration is not sufficient, because Docker Engine automatically treats the `127.0.0.0/8` and `::1/128` ranges as insecure.

Using a trusted CA certificate for the registry does not mitigate this issue if the registry hostname can also resolve to a loopback address, because the resulting registry configuration permits connections without certificate verification.

As a defense in depth against image substitution, images can be referenced by digest rather than by a mutable tag. This does not prevent disclosure of registry credentials and should not be considered a complete workaround.

##### References
[loadInsecureRegistries()](https://github.com/moby/moby/blob/v2.0.0-beta.24/daemon/pkg/registry/config.go#L142-L146)
[isCidrMatch](https://github.com/moby/moby/blob/v2.0.0-beta.24/daemon/pkg/registry/config.go#L256-L258)

## References

- WEB: <https://github.com/moby/moby/security/advisories/GHSA-7cfq-22r6-qp73>
- WEB: <https://github.com/moby/moby/commit/db9f143dae0692f11ee7a2d32cdc9066049a673b>
- WEB: <https://github.com/moby/moby/commit/fa42933fd5c2eda65cedbdf84657e77fa860530b>
- PACKAGE: <https://github.com/moby/moby>
- WEB: <https://github.com/moby/moby/releases/tag/docker-v29.8.2>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/cve-2026-92543>
