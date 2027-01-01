---
id: "ghsa-g2p2-75pc-2pm6"
title: "GHSA-g2p2-75pc-2pm6: Vaadin Flow does not enforce configured upload limits on non-multipart requests"
aliases:
  - "GHSA-g2p2-75pc-2pm6"
  - "CVE-2026-149638"
order: 79738777
ghsa:
  id: "GHSA-g2p2-75pc-2pm6"
  severity: "HIGH"
  published: "2026-12-22T00:58:44Z"
  modified: "2026-12-22T00:58:55Z"
  ecosystems:
    - "Maven"
  packages:
    - "com.vaadin:vaadin"
    - "com.vaadin:vaadin-core"
    - "com.vaadin:flow-server"
  cwes:
    - "CWE-770"
---

# GHSA-g2p2-75pc-2pm6: Vaadin Flow does not enforce configured upload limits on non-multipart requests

| Field | Value |
| --- | --- |
| Advisory | GHSA-g2p2-75pc-2pm6 |
| Aliases | CVE-2026-149638 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-12-22T00:58:44Z |
| Modified | 2026-12-22T00:58:55Z |
| Reviewed by GitHub | 2026-12-22T00:58:44Z |
| Published by NVD | 2026-12-11T17:20:42Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `com.vaadin:vaadin` | introduced 10.0.22, last_affected 10.0.26 |  |
| Maven | `com.vaadin:vaadin` | introduced 14.9.7, last_affected 14.9.8 |  |
| Maven | `com.vaadin:vaadin` | introduced 14.10.0, last_affected 14.10.12 |  |
| Maven | `com.vaadin:vaadin` | introduced 14.11.0, last_affected 14.11.14 |  |
| Maven | `com.vaadin:vaadin` | introduced 14.12.0, last_affected 14.12.8 |  |
| Maven | `com.vaadin:vaadin` | introduced 14.13.0, last_affected 14.13.2 |  |
| Maven | `com.vaadin:vaadin` | introduced 14.14.0, fixed 14.14.12 |  |
| Maven | `com.vaadin:vaadin` | introduced 22.1.0, last_affected 22.1.6 |  |
| Maven | `com.vaadin:vaadin` | introduced 22.2.0, last_affected 22.2.2 |  |
| Maven | `com.vaadin:vaadin` | introduced 23.3.8, last_affected 23.3.35 |  |
| Maven | `com.vaadin:vaadin` | introduced 23.4.0, last_affected 23.4.2 |  |
| Maven | `com.vaadin:vaadin` | introduced 23.5.0, last_affected 23.5.18 |  |
| Maven | `com.vaadin:vaadin` | introduced 23.6.0, fixed 23.6.22 |  |
| Maven | `com.vaadin:vaadin` | introduced 24.0.0, last_affected 24.0.15 |  |
| Maven | `com.vaadin:vaadin` | introduced 24.1.0, last_affected 24.1.18 |  |
| Maven | `com.vaadin:vaadin` | introduced 24.2.0, last_affected 24.2.13 |  |
| Maven | `com.vaadin:vaadin` | introduced 24.3.0, last_affected 24.3.21 |  |
| Maven | `com.vaadin:vaadin` | introduced 24.4.0, fixed 24.4.31 |  |
| Maven | `com.vaadin:vaadin` | introduced 24.5.0, last_affected 24.5.15 |  |
| Maven | `com.vaadin:vaadin` | introduced 24.6.0, last_affected 24.6.13 |  |
| Maven | `com.vaadin:vaadin` | introduced 24.7.0, fixed 24.7.22 |  |
| Maven | `com.vaadin:vaadin` | introduced 24.8.0, last_affected 24.8.17 |  |
| Maven | `com.vaadin:vaadin` | introduced 24.9.0, fixed 24.9.28 |  |
| Maven | `com.vaadin:vaadin` | introduced 24.10.0, fixed 24.10.16 |  |
| Maven | `com.vaadin:vaadin` | introduced 25.0.0, last_affected 25.0.13 |  |
| Maven | `com.vaadin:vaadin` | introduced 25.1.0, last_affected 25.1.13 |  |
| Maven | `com.vaadin:vaadin` | introduced 25.2.0, last_affected 25.2.14 |  |
| Maven | `com.vaadin:vaadin` | introduced 25.3.0, fixed 25.3.10 |  |
| Maven | `com.vaadin:vaadin` | introduced 25.4.0-alpha1, fixed 25.4.0-rc5 |  |
| Maven | `com.vaadin:vaadin-core` | introduced 10.0.22, last_affected 10.0.26 |  |
| Maven | `com.vaadin:vaadin-core` | introduced 14.9.7, last_affected 14.9.8 |  |
| Maven | `com.vaadin:vaadin-core` | introduced 14.10.0, last_affected 14.10.12 |  |
| Maven | `com.vaadin:vaadin-core` | introduced 14.11.0, last_affected 14.11.14 |  |
| Maven | `com.vaadin:vaadin-core` | introduced 14.12.0, last_affected 14.12.8 |  |
| Maven | `com.vaadin:vaadin-core` | introduced 14.13.0, last_affected 14.13.2 |  |
| Maven | `com.vaadin:vaadin-core` | introduced 14.14.0, fixed 14.14.12 |  |
| Maven | `com.vaadin:vaadin-core` | introduced 22.1.0, last_affected 22.1.6 |  |
| Maven | `com.vaadin:vaadin-core` | introduced 22.2.0, last_affected 22.2.2 |  |
| Maven | `com.vaadin:vaadin-core` | introduced 23.3.8, last_affected 23.3.35 |  |
| Maven | `com.vaadin:vaadin-core` | introduced 23.4.0, last_affected 23.4.2 |  |
| Maven | `com.vaadin:vaadin-core` | introduced 23.5.0, last_affected 23.5.18 |  |
| Maven | `com.vaadin:vaadin-core` | introduced 23.6.0, fixed 23.6.22 |  |
| Maven | `com.vaadin:vaadin-core` | introduced 24.0.0, last_affected 24.0.15 |  |
| Maven | `com.vaadin:vaadin-core` | introduced 24.1.0, last_affected 24.1.18 |  |
| Maven | `com.vaadin:vaadin-core` | introduced 24.2.0, last_affected 24.2.13 |  |
| Maven | `com.vaadin:vaadin-core` | introduced 24.3.0, last_affected 24.3.21 |  |
| Maven | `com.vaadin:vaadin-core` | introduced 24.4.0, fixed 24.4.31 |  |
| Maven | `com.vaadin:vaadin-core` | introduced 24.5.0, last_affected 24.5.15 |  |
| Maven | `com.vaadin:vaadin-core` | introduced 24.6.0, last_affected 24.6.13 |  |
| Maven | `com.vaadin:vaadin-core` | introduced 24.7.0, fixed 24.7.22 |  |
| Maven | `com.vaadin:vaadin-core` | introduced 24.8.0, last_affected 24.8.17 |  |
| Maven | `com.vaadin:vaadin-core` | introduced 24.9.0, fixed 24.9.28 |  |
| Maven | `com.vaadin:vaadin-core` | introduced 24.10.0, fixed 24.10.16 |  |
| Maven | `com.vaadin:vaadin-core` | introduced 25.0.0, last_affected 25.0.13 |  |
| Maven | `com.vaadin:vaadin-core` | introduced 25.1.0, last_affected 25.1.13 |  |
| Maven | `com.vaadin:vaadin-core` | introduced 25.2.0, last_affected 25.2.14 |  |
| Maven | `com.vaadin:vaadin-core` | introduced 25.3.0, fixed 25.3.10 |  |
| Maven | `com.vaadin:vaadin-core` | introduced 25.4.0-alpha1, fixed 25.4.0-rc5 |  |
| Maven | `com.vaadin:flow-server` | introduced 1.0.18, last_affected 1.0.23 |  |
| Maven | `com.vaadin:flow-server` | introduced 2.8.6, last_affected 2.8.11 |  |
| Maven | `com.vaadin:flow-server` | introduced 2.9.0, last_affected 2.9.12 |  |
| Maven | `com.vaadin:flow-server` | introduced 2.10.0, last_affected 2.10.6 |  |
| Maven | `com.vaadin:flow-server` | introduced 2.11.0, last_affected 2.11.5 |  |
| Maven | `com.vaadin:flow-server` | introduced 2.12.0, last_affected 2.12.3 |  |
| Maven | `com.vaadin:flow-server` | introduced 2.13.0, fixed 2.13.11 |  |
| Maven | `com.vaadin:flow-server` | introduced 9.1.0, last_affected 9.1.10 |  |
| Maven | `com.vaadin:flow-server` | introduced 9.2.0, last_affected 9.2.3 |  |
| Maven | `com.vaadin:flow-server` | introduced 23.3.5, last_affected 23.3.31 |  |
| Maven | `com.vaadin:flow-server` | introduced 23.4.0, last_affected 23.4.2 |  |
| Maven | `com.vaadin:flow-server` | introduced 23.5.0, last_affected 23.5.13 |  |
| Maven | `com.vaadin:flow-server` | introduced 23.6.0, fixed 23.6.19 |  |
| Maven | `com.vaadin:flow-server` | introduced 24.0.0, last_affected 24.0.17 |  |
| Maven | `com.vaadin:flow-server` | introduced 24.1.0, last_affected 24.1.22 |  |
| Maven | `com.vaadin:flow-server` | introduced 24.2.0, last_affected 24.2.13 |  |
| Maven | `com.vaadin:flow-server` | introduced 24.3.0, last_affected 24.3.22 |  |
| Maven | `com.vaadin:flow-server` | introduced 24.4.0, fixed 24.4.24 |  |
| Maven | `com.vaadin:flow-server` | introduced 24.5.0, last_affected 24.5.17 |  |
| Maven | `com.vaadin:flow-server` | introduced 24.6.0, last_affected 24.6.14 |  |
| Maven | `com.vaadin:flow-server` | introduced 24.7.0, fixed 24.7.23 |  |
| Maven | `com.vaadin:flow-server` | introduced 24.8.0, last_affected 24.8.16 |  |
| Maven | `com.vaadin:flow-server` | introduced 24.9.0, fixed 24.9.34 |  |
| Maven | `com.vaadin:flow-server` | introduced 24.10.0, fixed 24.10.20 |  |
| Maven | `com.vaadin:flow-server` | introduced 25.0.0, last_affected 25.0.15 |  |
| Maven | `com.vaadin:flow-server` | introduced 25.1.0, last_affected 25.1.19 |  |
| Maven | `com.vaadin:flow-server` | introduced 25.2.0, last_affected 25.2.17 |  |
| Maven | `com.vaadin:flow-server` | introduced 25.3.0, fixed 25.3.11 |  |
| Maven | `com.vaadin:flow-server` | introduced 25.4.0-alpha1, fixed 25.4.0-rc5 |  |

## Details

##### Summary

The request size, file size and file count limits that a Vaadin Flow application configures for an upload, on an `UploadHandler` or on the legacy `StreamReceiver`, were only enforced for `multipart/form-data` requests. An upload sent as the raw request body was not checked against them.

##### Impact

Only applications that configure upload limits are affected. A user who can reach a view containing an upload can send a body of any size, which exhausts memory or disk, and several concurrent requests are enough to make the server unavailable. If the upload view is reachable without logging in, no authentication is needed. Since Vaadin 25.0 the Upload component sends raw request bodies by default; on earlier versions the attack takes a crafted request.

##### Not affected

Applications that configure no upload limits. Vaadin 7 and 8, 11 to 13, 14.0 to 14.9.6, 15 to 21, 22.0 and for Platform only : 23.0 to 23.3.7 while for Flow Server range : 23.0 to 23.3.4.

##### Patches

Fixed in Vaadin 25.3.10, 24.10.16, 24.9.28, 24.7.22, 24.4.31, 23.6.22 and 14.14.12, which ship `flow-server` 25.3.11, 24.10.20, 24.9.34, 24.7.23, 24.4.24, 23.6.19 and 2.13.11, and in the 25.4.0-rc5 prerelease. The fixes for the 14, 23 and 24 lines need Vaadin extended maintenance. Lines that are out of maintenance received no fix: move to the newest release of the same major if available or for Vaadin 10 and 22 - use next available patched versions in v14.x or v23.x.

##### Workarounds

Limit the request body size for the upload URLs at the reverse proxy, for example with client_max_body_size in nginx, or with a servlet filter that rejects or caps large request bodies. Servlet container and Spring multipart limits usually do not apply to raw request bodies: Tomcat maxPostSize and Jetty's form limits cover only form-encoded bodies, and spring.servlet.multipart.* covers only multipart requests. Forcing the Upload component to send multipart requests is not enough on its own, because a crafted request can still send a raw body directly.

## References

- WEB: <https://github.com/vaadin/flow/security/advisories/GHSA-g2p2-75pc-2pm6>
- WEB: <https://github.com/vaadin/flow/commit/dfe119eebc78f820491f407f3d3fd5d8ca202e84>
- WEB: <https://github.com/vaadin/flow/commit/c0fe94c1bcdd1c61a6e3d686f9e5bd3c08f89682>
- WEB: <https://github.com/vaadin/flow/commit/b748bfc9016aacba7f96b63c63e005f0df521c2e>
- WEB: <https://github.com/vaadin/flow/commit/b5fae03cbe6f917b73d3ea87b46597034d687bae>
- WEB: <https://github.com/vaadin/flow/commit/a43d015098e9cbbacadcecb9d38fe9e8635d0784>
- WEB: <https://github.com/vaadin/flow/commit/8a780a82591225ad543f5c4a9fc4866a00f44eb2>
- WEB: <https://github.com/vaadin/flow/commit/82de56ac49ab701c49ca978d1ed983ad7da21d5a>
- WEB: <https://github.com/vaadin/flow/commit/78fa6728977b9d68f9903d6171c77b5692f9cbcb>
- WEB: <https://github.com/vaadin/flow/commit/65d0817779bd2ffcadb53578d7d7370146b13856>
- WEB: <https://github.com/vaadin/flow/commit/621b5fab7c239a46877f7b5fdd858f5a8b29def3>
- WEB: <https://github.com/vaadin/flow/commit/41e57098040f9b972f137879c95a1d8d9f8acac7>
- WEB: <https://github.com/vaadin/flow/commit/3b9cd0f8017413455695072fa334daa9d7c72280>
- WEB: <https://github.com/vaadin/flow/commit/29fc4784bdc337e5b946cfa6b89d24271de98fda>
- WEB: <https://github.com/vaadin/flow/commit/222401acfa3665c6766b9994d5429717d658f407>
- WEB: <https://github.com/vaadin/flow/commit/0aa5be48b3424fa4c18f81b88f122208ad468deb>
- WEB: <https://github.com/vaadin/flow/commit/05aa708f0b02737041b48b5e232e8a13fc498a83>
- WEB: <https://github.com/vaadin/flow/releases/tag/25.4.0-rc5>
- WEB: <https://github.com/vaadin/flow/releases/tag/25.3.11>
- WEB: <https://github.com/vaadin/flow/releases/tag/24.9.34>
- WEB: <https://github.com/vaadin/flow/releases/tag/25.5.0-alpha3>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/cve-2026-149638>
- WEB: <https://vaadin.com/security/cve-2026-149638>
- WEB: <https://github.com/vaadin/flow/releases/tag/24.7.23>
- WEB: <https://github.com/vaadin/flow/releases/tag/24.4.24>
- WEB: <https://github.com/vaadin/flow/releases/tag/24.10.20>
- WEB: <https://github.com/vaadin/flow/releases/tag/23.6.19>
- WEB: <https://github.com/vaadin/flow/releases/tag/2.13.11>
- PACKAGE: <https://github.com/vaadin/flow>
