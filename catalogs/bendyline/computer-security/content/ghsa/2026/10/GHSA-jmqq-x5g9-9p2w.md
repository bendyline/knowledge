---
id: "ghsa-jmqq-x5g9-9p2w"
title: "GHSA-jmqq-x5g9-9p2w: AsyncHttpClient: Replay to a different host sends the original host request and credentials to the new host"
aliases:
  - "GHSA-jmqq-x5g9-9p2w"
  - "CVE-2026-107282"
order: 79738991
ghsa:
  id: "GHSA-jmqq-x5g9-9p2w"
  severity: "CRITICAL"
  published: "2026-10-08T16:30:46Z"
  modified: "2026-10-08T16:30:46Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.asynchttpclient:async-http-client"
  cwes:
    - "CWE-319"
    - "CWE-441"
    - "CWE-522"
---

# GHSA-jmqq-x5g9-9p2w: AsyncHttpClient: Replay to a different host sends the original host request and credentials to the new host

| Field | Value |
| --- | --- |
| Advisory | GHSA-jmqq-x5g9-9p2w |
| Aliases | CVE-2026-107282 |
| GitHub severity | CRITICAL |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:H/AT:P/PR:N/UI:N/VC:H/VI:H/VA:N/SC:H/SI:H/SA:N` |
| Weaknesses | [CWE-319](https://cwe.mitre.org/data/definitions/319.html), [CWE-441](https://cwe.mitre.org/data/definitions/441.html), [CWE-522](https://cwe.mitre.org/data/definitions/522.html) |
| Published | 2026-10-08T16:30:46Z |
| Modified | 2026-10-08T16:30:46Z |
| Reviewed by GitHub | 2026-10-08T16:30:46Z |
| Published by NVD | 2026-10-07T22:17:04Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.asynchttpclient:async-http-client` | introduced 3.0.0, fixed 3.0.13 | \<= 3.0.12 |
| Maven | `org.asynchttpclient:async-http-client` | introduced 2.0.0, fixed 2.16.1 | \<= 2.16.0 |

## Details

##### Impact
When a request is replayed onto a different host, the client updates only the current request and leaves the target request pointing at the original host. Four consumers read that stale value, and each one sends the first host's request, credentials, or both to the second host.

A replay happens through documented, ordinary features: a `ResponseFilter` that returns a different request, which is the supported failover pattern, and the IOException retry path. The attacker does not need to induce the replay; an application that uses failover produces it by design.

* The socket to host B is filed in the connection pool under host A's key. A later request the application addresses to A is served over the connection to B, and A's `Authorization` header goes to B.
* Over a CONNECT tunnel, the client tunnels to B and negotiates TLS with B correctly, then writes A's request into that tunnel. B receives A's path, A's `Host`, and A's `Authorization`. TLS does not protect against this, because the handshake really is with B, so no certificate mismatch occurs.
* The replay reuses the original realm, so A's credentials are regenerated onto a replay request that carries no realm of its own. The cross-origin redirect path strips realms for exactly this reason; the replay path never did.
* The stale value also decides whether TLS is used at all. When the original request was `http://` and the replay is `https://`, no SSL handler is installed and the replayed request, credentials included, is written in cleartext.

##### Affected versions
* 3.x: up to and including 3.0.12
* 2.x: up to and including 2.16.0

Both lines are affected identically. This is long-standing behaviour, not a recent regression.

##### Patches
Fixed in 3.0.13 on the 3.x line and in 2.16.1 on the 2.x line. The target request now moves when a request is replayed, and the proxy moves with it: the proxy is part of the connection pool key, so correcting only the host would convert a harmless pool miss into a hit and route a proxied connection to a direct request.

##### Workarounds
Do not use a `ResponseFilter` that replays to a different host, and disable request retries, if the client is configured with credentials or used through a proxy. Replaying to the same host is not affected.

##### Details
`NettyRequestSender.newNettyRequestAndResponseFuture` calls `setCurrentRequest` without `setTargetRequest`, and `replayRequest` does not move the target either. The stale target is then read by the pool key derivation in `NettyResponseFuture`, by `ConnectSuccessInterceptor` when it writes the tunnelled request, by the realm selection in `NettyRequestSender`, and by `NettyConnectListener` when it decides whether to install an SSL handler.

Existing replay tests do not cover this, because all of them replay to the same host.

## References

- WEB: <https://github.com/AsyncHttpClient/async-http-client/security/advisories/GHSA-jmqq-x5g9-9p2w>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-107282>
- WEB: <https://github.com/AsyncHttpClient/async-http-client/commit/15b254514a411623e5f1d8c99ea79c0f82f8a466>
- WEB: <https://github.com/AsyncHttpClient/async-http-client/commit/bbc31aed3b044f9f7a126cf689a8c8d7ad2ae1cb>
- PACKAGE: <https://github.com/AsyncHttpClient/async-http-client>
- WEB: <https://github.com/AsyncHttpClient/async-http-client/releases/tag/async-http-client-project-2.16.1>
- WEB: <https://github.com/AsyncHttpClient/async-http-client/releases/tag/async-http-client-project-3.0.13>
