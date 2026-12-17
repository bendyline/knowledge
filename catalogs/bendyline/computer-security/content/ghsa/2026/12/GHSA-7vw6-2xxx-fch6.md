---
id: "ghsa-7vw6-2xxx-fch6"
title: "GHSA-7vw6-2xxx-fch6: Istio: Control-plane DoS via unbounded JWKS fetch in `RequestAuthentication`"
aliases:
  - "GHSA-7vw6-2xxx-fch6"
  - "CVE-2026-145370"
order: 79738795
ghsa:
  id: "GHSA-7vw6-2xxx-fch6"
  severity: "HIGH"
  published: "2026-12-04T22:52:55Z"
  modified: "2026-12-04T22:52:55Z"
  ecosystems:
    - "Go"
  packages:
    - "istio.io/istio"
  cwes:
    - "CWE-770"
---

# GHSA-7vw6-2xxx-fch6: Istio: Control-plane DoS via unbounded JWKS fetch in \`RequestAuthentication\`

| Field | Value |
| --- | --- |
| Advisory | GHSA-7vw6-2xxx-fch6 |
| Aliases | CVE-2026-145370 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:N/I:N/A:H` |
| Weaknesses | [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-12-04T22:52:55Z |
| Modified | 2026-12-04T22:52:55Z |
| Reviewed by GitHub | 2026-12-04T22:52:55Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | istio.io/istio | introduced 0.0.0-20260112152740-3af7534ca9a9, fixed 0.0.0-20261202224451-323fcd3afbb9 |  |

## Details

##### Summary

istiod's JWKS resolver reads remote JWKS and OpenID discovery HTTP responses with no size limit. A principal able to create or update a `RequestAuthentication` can point `jwksUri` (or `issuer`, for OpenID discovery) at an endpoint that returns an arbitrarily large response, causing istiod to buffer the entire body in memory and be `OOMKilled`. Because this runs in istiod's default JWKS fetch mode and the background refresher re-fetches the malicious endpoint after every restart, istiod enters a crash loop and stops distributing configuration to the whole mesh.

##### Details

In `pilot/pkg/model/jwks_resolver.go`, `getRemoteContentWithRetry` reads the HTTP response body using an unbounded `io.ReadAll(resp.Body)`. Both the HTTP status check and `validateJWKSFormat` run only *after* the full body is read, meaning non-2xx and non-JWKS responses are completely buffered before rejection. Because `io.ReadAll` grows its buffer by doubling, peak heap usage reaches roughly twice the response size.

This method serves all three JWKS fetch paths:
- `GetPublicKey` (called from `BuildLocalJwks`)
- `resolveJwksURIUsingOpenID` (OpenID discovery)
- `refresh` (background refresher)

The **default configuration is affected**. `PILOT_JWT_ENABLE_REMOTE_JWKS` defaults to `false`, which enables `istiod`-side fetching.

Because `istiod` is a shared control plane, a namespace-scoped actor who can create a single `RequestAuthentication`—or an attacker who compromises a legitimate JWKS/IdP endpoint already referenced by one—can exhaust `istiod` memory for the entire mesh. `istiod` does not self-heal: on restart, the background refresher re-fetches the same `jwksUri`, causing repeated `OOMKilled` events and a `CrashLoopBackOff` that disrupts configuration distribution to all proxies.

**Note:** This is distinct from the earlier `jwksUri` SSRF issue (GHSA-fgw5-hp8f-xfhc / CVE-2026-41413), which concerned *where* `istiod` connects rather than the volume of bytes read.

Fixes are available in 1.30.9, 1.31.5, and 1.32.1.

##### Workaround

Upgrading to a patched version is recommended, as no pre-fix configuration disables the unbounded read. The following partial mitigations reduce exposure with trade-offs:

- **Restrict RBAC:** Limit `RequestAuthentication` (`security.istio.io/v1`) creation and updates to trusted operators.
- *Trade-off:* Removes self-service for namespace tenants and does not protect against a compromised legitimate JWKS/IdP endpoint.
- **Shift fetching to Envoy:** Set `PILOT_JWT_ENABLE_REMOTE_JWKS=envoy` to move JWKS fetching from `istiod` to the data plane.
- *Trade-off:* Mesh-wide behavior change requiring every proxy to have network egress to JWKS endpoints. Note that `hybrid`/`true` modes do **not** mitigate this, as they fall back to `istiod` for external servers.

Setting a memory limit on `istiod` does not mitigate the issue; an oversized response will still exceed the limit and trigger a crash loop.

##### Proof of concept

In a cluster running `istiod` with a `512Mi` memory limit and the default JWKS fetch mode, create a `RequestAuthentication` pointing `jwksUri` to an endpoint that streams ~1.5 GiB (any status code or content type works):

```yaml
apiVersion: security.istio.io/v1
kind: RequestAuthentication
metadata:
  name: oom
  namespace: tenant-a
spec:
  jwtRules:
    - issuer: "[https://attacker.example](https://attacker.example)"
      jwksUri: "[http://oversized-jwks.tenant-a.svc.cluster.local/jwks](http://oversized-jwks.tenant-a.svc.cluster.local/jwks)" # streams ~1.5 GiB
```

- **Observed:** `istiod` memory climbs to roughly twice the response size, the pod is `OOMKilled` (exit code 137), and it enters `CrashLoopBackOff` as the background refresher re-fetches the URI on each restart. Mesh configuration distribution is disrupted.
- **Expected (patched):** Responses exceeding `PILOT_JWKS_RESOLVER_MAX_RESPONSE_BYTES` (default `1 MiB`) are rejected without being fully buffered, keeping `istiod` memory bounded.

##### Impact

This is a denial-of-service (DoS) vulnerability affecting the availability of the `istiod` control plane in its default configuration. An actor with namespace-scoped RBAC to create/update `RequestAuthentication` (or control over a referenced JWKS/IdP endpoint) can force `istiod` into a crash loop, halting configuration distribution across the entire mesh. No user interaction is required. Confidentiality and integrity are not directly impacted.

## References

- WEB: <https://github.com/istio/istio/security/advisories/GHSA-7vw6-2xxx-fch6>
- WEB: <https://github.com/istio/istio/commit/3a80c2e020ce5ba8c096423e78a4e59ed5b20101>
- WEB: <https://github.com/istio/istio/commit/8abc60d84f03f4d0087dca74b9835a2c25bac747>
- WEB: <https://github.com/istio/istio/commit/c1bbe7a88404e66a3761a735815515bac6588704>
- PACKAGE: <https://github.com/istio/istio>
- WEB: <https://github.com/istio/istio/releases/tag/1.30.9>
- WEB: <https://github.com/istio/istio/releases/tag/1.31.5>
- WEB: <https://github.com/istio/istio/releases/tag/1.32.1>
