---
id: "ghsa-cxwg-46mx-q8hf"
title: "GHSA-cxwg-46mx-q8hf: Istio: Sidecar TPROXY mode: mTLS/AuthorizationPolicy bypass via stale conntrack entry"
aliases:
  - "GHSA-cxwg-46mx-q8hf"
  - "CVE-2026-145240"
order: 79738795
ghsa:
  id: "GHSA-cxwg-46mx-q8hf"
  severity: "HIGH"
  published: "2026-12-04T22:10:42Z"
  modified: "2026-12-04T22:10:42Z"
  ecosystems:
    - "Go"
  packages:
    - "istio.io/istio"
  cwes:
    - "CWE-288"
    - "CWE-290"
    - "CWE-863"
---

# GHSA-cxwg-46mx-q8hf: Istio: Sidecar TPROXY mode: mTLS/AuthorizationPolicy bypass via stale conntrack entry

| Field | Value |
| --- | --- |
| Advisory | GHSA-cxwg-46mx-q8hf |
| Aliases | CVE-2026-145240 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-288](https://cwe.mitre.org/data/definitions/288.html), [CWE-290](https://cwe.mitre.org/data/definitions/290.html), [CWE-863](https://cwe.mitre.org/data/definitions/863.html) |
| Published | 2026-12-04T22:10:42Z |
| Modified | 2026-12-04T22:10:42Z |
| Reviewed by GitHub | 2026-12-04T22:10:42Z |
| Published by NVD | 2026-12-04T21:17:57Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | istio.io/istio | introduced 0.0.0-20260112152740-3af7534ca9a9, fixed 0.0.0-20261107053927-dd6f272a9f0d |  |

## Details

##### Summary

Istio TPROXY mode: mTLS/AuthorizationPolicy bypass via conntrack ESTABLISHED fast path on ephemeral port reuse

##### Details

In Istio sidecars using TPROXY interception mode, the inbound iptables chain  ISTIO_INBOUND  contains the rule  -p tcp -m conntrack --ctstate RELATED,ESTABLISHED -j ISTIO_DIVERT , which marks and accepts the packet without redirecting it to Envoy on port 15006. Netfilter keeps the ESTABLISHED state for the whole lifetime of a conntrack entry. That includes closed connections, which persist for  nf_conntrack_tcp_timeout_close  (default 10s). If a client reuses the same source IP and port for a new connection to the same destination within that window, the new SYN matches the stale entry and bypasses Envoy. The traffic reaches the application's listening socket directly as plaintext, without PeerAuthentication STRICT mTLS enforcement or AuthorizationPolicy evaluation. Clients with small fixed connection pools or reconnect storms can trigger this under normal churn.

Fixes are available in 1.31.4 and 1.30.8.

##### Workarounds

Use the default `REDIRECT` inbound interception mode instead of `TPROXY` (set the `sidecar.istio.io/interceptionMode: REDIRECT` pod annotation, or the mesh-wide `interceptionMode` default). Note that `REDIRECT` does not preserve the original client source IP.

##### Proof of Concept

**Prerequisites:** a sidecar using TPROXY inbound interception (`ISTIO_INTERCEPTION_MODE=TPROXY`, iptables or nftables), mesh-wide PeerAuthentication `STRICT`, and an application listening behind the sidecar (e.g. Redis).

**Steps:**
1. From a client, connect to the application port and send non-TLS data. Envoy resets the connection (RST), which leaves a conntrack entry in `CLOSE` state. By default it persists for up to 10s (`nf_conntrack_tcp_timeout_close`):
   ```bash
   conntrack -L | grep <client_ip>:<port>
   ```
2. Before the entry expires, open a new connection from the same source IP and port to the same destination. Binding the client socket to the same local port (`SO_REUSEADDR`/`SO_REUSEPORT`) forces this deterministically.
3. The new SYN matches the stale `ESTABLISHED` entry. It hits the `ISTIO_DIVERT` rule and goes straight to the application, skipping Envoy on port 15006.
4. Send plaintext over the new connection. The application accepts it, `tcpdump` shows unencrypted bytes, and Envoy's access log has no entry. Neither mTLS nor AuthorizationPolicy was evaluated.

**Expected:** every new SYN is redirected to Envoy (port 15006), so policy is always enforced.
**Observed:** a SYN matching a stale conntrack entry bypasses Envoy.

##### Impact

In TPROXY mode, a new connection reusing the 4-tuple of a recently closed connection bypasses Envoy. This defeats:
- mTLS enforcement, even with mesh-wide `PeerAuthentication: STRICT`
- AuthorizationPolicy evaluation, so requests that should be denied reach the workload

Clients with small fixed connection pools or reconnect storms can hit this during normal churn. Deployments using the default REDIRECT mode are not affected.

## References

- WEB: <https://github.com/istio/istio/security/advisories/GHSA-cxwg-46mx-q8hf>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-145240>
- WEB: <https://github.com/istio/istio/commit/2c421b93f73e4c4dad2257ef012b0eb8096ec3cd>
- WEB: <https://github.com/istio/istio/commit/84087332129a734b612f6ef5ec916eeeb02c6715>
- WEB: <https://github.com/istio/istio/commit/dd6f272a9f0d5cbfe6edd36365def9d0f2bba5ed>
- WEB: <https://github.com/istio/istio/commit/e0882256f1841ebe6567c15cc74504e41384605b>
- PACKAGE: <https://github.com/istio/istio>
- WEB: <https://github.com/istio/istio/releases/tag/1.30.8>
- WEB: <https://github.com/istio/istio/releases/tag/1.31.4>
- WEB: <https://github.com/istio/istio/releases/tag/1.32.0>
