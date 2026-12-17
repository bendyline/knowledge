---
id: "ghsa-6j52-38f8-qhxr"
title: "GHSA-6j52-38f8-qhxr: Shopify App: Token exchange shop context confusion may allow cross-shop authorization bypass in affected apps"
aliases:
  - "GHSA-6j52-38f8-qhxr"
  - "CVE-2026-63414"
order: 79738970
ghsa:
  id: "GHSA-6j52-38f8-qhxr"
  severity: "HIGH"
  published: "2026-10-29T16:39:49Z"
  modified: "2026-10-29T16:39:49Z"
  ecosystems:
    - "RubyGems"
  packages:
    - "shopify_app"
  cwes:
    - "CWE-863"
---

# GHSA-6j52-38f8-qhxr: Shopify App: Token exchange shop context confusion may allow cross-shop authorization bypass in affected apps

| Field | Value |
| --- | --- |
| Advisory | GHSA-6j52-38f8-qhxr |
| Aliases | CVE-2026-63414 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:L/UI:N/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-863](https://cwe.mitre.org/data/definitions/863.html) |
| Published | 2026-10-29T16:39:49Z |
| Modified | 2026-10-29T16:39:49Z |
| Reviewed by GitHub | 2026-10-29T16:39:49Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| RubyGems | shopify_app | introduced 22.1.0, fixed 23.0.3 |  |

## Details

In token-exchange authenticated controllers, `shopify_app` exposes shop context through helpers such as `current_shopify_domain`. Prior to the fix, `current_shopify_domain` could resolve to the sanitized `shop` query parameter instead of the shop identity derived from the verified Shopify ID token or active Shopify session.

As a result, a request authenticated for one shop could include a different `shop` query parameter, causing application code to treat the requested shop as the current shop.

Applications that used `current_shopify_domain`, or the request `shop` parameter, for authorization decisions, tenant lookup, stored access-token selection, or shop-scoped data access may have been vulnerable to cross-shop context confusion.

The patched version hardens token-exchange handling so that:
   - `current_shopify_domain` resolves to the authenticated shop from the verified token or session.
   - `authenticated_shopify_domain` exposes the trusted authenticated shop.
   - `requested_shopify_domain` exposes the sanitized requested `shop` parameter for bootstrap or routing use cases only.
   - Token-exchange requests are rejected with `401 Unauthorized` when the requested shop does not match the authenticated shop.

#### Impact

In affected applications, an attacker with a valid Shopify session token for one shop could send an authenticated request that also supplied a different `shop` query parameter. If the application relied on `current_shopify_domain` or `params[:shop]` for security-sensitive shop scoping, application code could operate in the context of the requested shop rather than the authenticated shop.

Affected applications are those that:

   1. Use `shopify_app` token-exchange authentication;
   2. Accept authenticated controller requests where a `shop` query parameter may be present; and
   3. Use `current_shopify_domain` or the request `shop` parameter for authorization, tenant lookup, stored access-token selection, or shop-scoped resource access.

Depending on the application’s authorization model, this could result in unauthorized access to another shop’s application data or unauthorized shop-scoped actions.

#### Remediation
Upgrade to `shopify_app` version `23.0.3`

#### Workarounds
Applications that cannot upgrade immediately should apply equivalent validation in token-exchange authenticated controllers:

- Do not use `params[:shop]` for authorization, tenant lookup, access-token selection, or data scoping.
- On vulnerable versions, avoid relying on `current_shopify_domain` for security-sensitive shop scoping if a `shop` query parameter may be present.
- Use the authenticated shop from the verified ID token or active Shopify session instead, such as `current_shopify_session.shop` or the verified JWT `dest` value.
   - If a sanitized `params[:shop]` value is present, reject the request with `401 Unauthorized` when it does not match the authenticated shop.

#### Credit

This issue was responsibly reported by Hackerone researcher [leqtuer](https://hackerone.com/leqtuer?type=user).

## References

- WEB: <https://github.com/Shopify/shopify_app/security/advisories/GHSA-6j52-38f8-qhxr>
- PACKAGE: <https://github.com/Shopify/shopify_app>
- WEB: <https://github.com/Shopify/shopify_app/releases/tag/v23.0.3>
