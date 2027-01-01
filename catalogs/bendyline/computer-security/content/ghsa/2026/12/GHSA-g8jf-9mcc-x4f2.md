---
id: "ghsa-g8jf-9mcc-x4f2"
title: "GHSA-g8jf-9mcc-x4f2: kamal-proxy has no client connection timeouts, allowing denial of service via slow or idle connections"
aliases:
  - "GHSA-g8jf-9mcc-x4f2"
  - "CVE-2026-162295"
order: 79738769
ghsa:
  id: "GHSA-g8jf-9mcc-x4f2"
  severity: "HIGH"
  published: "2026-12-30T20:57:22Z"
  modified: "2026-12-30T20:57:23Z"
  ecosystems:
    - "Go"
    - "RubyGems"
  packages:
    - "github.com/basecamp/kamal-proxy"
    - "kamal"
  cwes:
    - "CWE-400"
    - "CWE-770"
---

# GHSA-g8jf-9mcc-x4f2: kamal-proxy has no client connection timeouts, allowing denial of service via slow or idle connections

| Field | Value |
| --- | --- |
| Advisory | GHSA-g8jf-9mcc-x4f2 |
| Aliases | CVE-2026-162295 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-12-30T20:57:22Z |
| Modified | 2026-12-30T20:57:23Z |
| Reviewed by GitHub | 2026-12-30T20:57:22Z |
| Published by NVD | 2026-12-30T17:18:15Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/basecamp/kamal-proxy | introduced 0, fixed 0.10.2 | \<= 0.10.1 |
| RubyGems | kamal | introduced 2.0.0.beta1, last_affected 2.12.0 |  |

## Details

##### Impact

kamal-proxy is the internet-facing edge proxy for Kamal 2 deployments. Through version 0.10.1, its HTTP and HTTPS listeners (and the optional metrics listener) set no timeouts on client connections. An unauthenticated remote client that stalls while sending request headers, completing a TLS handshake, or sending a request body keeps its connection open indefinitely. Idle keep-alive connections are also never reclaimed. Enough stalled connections exhaust the proxy's memory and file descriptors, and every application behind the proxy becomes unavailable. On a typical small Kamal host, a single client machine can do this.

This weakness was first raised publicly in [discussion #196](https://github.com/basecamp/kamal-proxy/discussions/196) in February 2026.

Affected:

- kamal-proxy `<= 0.10.1`
- Kamal `>= 2.0.0.beta1, <= 2.12.0`. Every Kamal 2 release boots a vulnerable kamal-proxy by default.

##### Patches

kamal-proxy **0.10.2** ([basecamp/kamal-proxy #254](https://github.com/basecamp/kamal-proxy/pull/254)) adds client timeouts to all its listeners, on by default:

- `--read-header-timeout` (default 10s) bounds request headers and the TLS handshake.
- `--idle-timeout` (default 60s) closes idle keep-alive connections.
- `--request-body-timeout` (default 60s) closes a connection whose request body stops arriving. The timer restarts whenever more data arrives, so slow uploads that keep making progress aren't affected. It also covers requests for unknown hosts and HTTP/2 requests.

Each can be changed with a `kamal-proxy run` flag or the matching environment variable.

##### Upgrading

No Kamal release defaults to kamal-proxy 0.10.2 yet. Until one does, set the proxy version in the consuming application and reboot the proxy:

- **Kamal 2.10 or later:** set `version: v0.10.2` under `proxy: run:` in `config/deploy.yml`, then run `kamal proxy reboot`.
- **Kamal 2.6 to 2.9:** run `kamal proxy boot_config set --image_version v0.10.2`, passing any other boot options the application already use, since `set` replaces the stored configuration. Then run `kamal proxy reboot`.
- **Kamal 2.0 to 2.5:** these releases always run the proxy version built into Kamal. Upgrade Kamal to 2.10 or later, then follow the steps above.

`kamal proxy reboot` restarts the proxy, so requests are briefly interrupted. Check the running version with `kamal proxy details`.

If an application runs kamal-proxy without Kamal, upgrade to the `basecamp/kamal-proxy:v0.10.2` image or the `v0.10.2` module version.

##### Workarounds

If applications can't upgrade yet, put a CDN or reverse proxy that enforces client header, body and idle timeouts (and buffers requests) in front of kamal-proxy, and make sure clients can't reach kamal-proxy directly.

##### Credits

Kamal Proxy thanks @mikicaivosevic for reporting this, and @SanjinDedic, who first raised it in discussion #196.

## References

- WEB: <https://github.com/basecamp/kamal-proxy/security/advisories/GHSA-g8jf-9mcc-x4f2>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-162295>
- WEB: <https://github.com/basecamp/kamal-proxy/pull/254>
- WEB: <https://github.com/basecamp/kamal-proxy/commit/7a74d702fbadbe5e6d1388010891ddbed28a32ec>
- PACKAGE: <https://github.com/basecamp/kamal-proxy>
- WEB: <https://github.com/basecamp/kamal-proxy/discussions/196>
