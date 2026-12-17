---
id: "ghsa-7pv3-g7fw-7xhq"
title: "GHSA-7pv3-g7fw-7xhq: NukeViet CMS: Unauthenticated Stored XSS in the Contact Module via HTML Sanitizer Bypass"
aliases:
  - "GHSA-7pv3-g7fw-7xhq"
  - "CVE-2026-94564"
order: 79738869
ghsa:
  id: "GHSA-7pv3-g7fw-7xhq"
  severity: "HIGH"
  published: "2026-11-30T20:37:39Z"
  modified: "2026-11-30T20:37:39Z"
  ecosystems:
    - "Packagist"
  packages:
    - "nukeviet/nukeviet"
  cwes:
    - "CWE-172"
    - "CWE-184"
    - "CWE-79"
---

# GHSA-7pv3-g7fw-7xhq: NukeViet CMS: Unauthenticated Stored XSS in the Contact Module via HTML Sanitizer Bypass

| Field | Value |
| --- | --- |
| Advisory | GHSA-7pv3-g7fw-7xhq |
| Aliases | CVE-2026-94564 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:C/C:H/I:L/A:N` |
| Weaknesses | [CWE-172](https://cwe.mitre.org/data/definitions/172.html), [CWE-184](https://cwe.mitre.org/data/definitions/184.html), [CWE-79](https://cwe.mitre.org/data/definitions/79.html) |
| Published | 2026-11-30T20:37:39Z |
| Modified | 2026-11-30T20:37:39Z |
| Reviewed by GitHub | 2026-11-30T20:37:39Z |
| Published by NVD | 2026-11-20T19:18:56Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Packagist | nukeviet/nukeviet | introduced 0, fixed 4.6.01 |  |

## Details

#### Summary

An unauthenticated stored Cross-Site Scripting (XSS) vulnerability exists in the **Contact** module of NukeViet CMS. An anonymous visitor can submit crafted HTML through the message content (`fcon`) field. The payload survives the server-side HTML sanitizer and is later rendered in the administration panel when an administrator (or the staff member responsible for Contact) opens the message, causing arbitrary JavaScript to execute in the admin origin.

#### Description

The root cause is in the HTML sanitizer `unhtmlentities()` / `filterAttr()` inside `vendor/vinades/nukeviet/Core/Request.php`.

The sanitizer decodes numeric HTML entities before checking attribute values for dangerous URL schemes such as `javascript:`. The decoding regular expression only tolerated a fixed number of leading zeros:

```php
$search = '/&#[xX]0{0,8}(...|6a|...);?/i';
```

Because `0{0,8}` matches **at most 8** leading zeros, an entity with **9 or more** leading zeros is not decoded:

```
&#x0000000006a;   ->  the character 'j' (0x6A) is NOT decoded by the filter
```

The subsequent scheme checks therefore inspect the still-encoded string and do not recognize the `javascript:` scheme, so the attribute is serialized and stored as-is. When the administrator's browser parses the stored markup, it decodes the numeric entity (browsers ignore an unlimited number of leading zeros), reconstructing a live `javascript:` URI:

```html
<iframe src="&#x0000000006a;avascript:...">   ->   src="javascript:..."
```

A secondary weakness contributed to the impact: the checks were performed against a canonicalized copy of the value, while the **original, un-canonicalized** value was the one serialized and stored, so any gap between the sanitizer's decoder and the browser's decoder became exploitable.

##### Proof of concept

1. Open the public Contact form while unauthenticated:
   `index.php?language=vi&nv=contact`
2. Submit the form with the `fcon` field set to the URL-encoded payload:
   ```
   %3Ciframe%20src%3D%22%26%23x0000000006a%3Bavascript%3Aparent.location.href%3D%27https%3A%2F%2Fexample.com%2F%27%22%3E%3C%2Fiframe%3E
   ```
3. The message is accepted and stored.
4. When an administrator opens the message in the admin panel, the injected
   JavaScript executes in the administration origin.

> Note: exploitation requires `iframe` (or another tag carrying a URL-bearing
> attribute such as `a`, `object`, or `embed`) to be present in the site's allowed
> HTML tags. `iframe` is included in the default `NV_ALLOWED_HTML_TAGS` list.

##### Impact

_What kind of vulnerability is it? Who is impacted?_

This is an **unauthenticated stored XSS** (CWE-79). Any site running an affected version whose administrators view Contact messages is impacted.

Because the injected script runs inside the administrator's authenticated, same-origin session, it can:

- read and exfiltrate data visible to the victim account (Contact messages, and
  other admin content reachable via same-origin requests);
- perform administrative write actions that do not require password
  re-authentication, by reading anti-CSRF tokens directly from the page DOM.

The impact is bounded by existing platform controls: the PHP session cookie is enforced as `HttpOnly` (so the session identifier cannot be read via `document.cookie`), and sensitive operations are gated by a password re-authentication step. The attack is therefore confined to in-browser session-riding for the duration of the victim's session rather than a persistent account takeover.

##### Patches

_Has the problem been patched? What versions should users upgrade to?_

Yes. The sanitizer in `vendor/vinades/nukeviet/Core/Request.php` has been fixed:

1. The leading-zero bounds `{0,8}` in the numeric-entity decoding regular
   expressions were replaced with `*`, so any number of leading zeros is decoded,
   matching browser behavior.
2. An independent browser-equivalent verification step was added in `filterAttr()`:
   the value that is actually stored is re-decoded with PHP's native
   `html_entity_decode()` (`ENT_QUOTES | ENT_HTML5`), control/whitespace characters
   that browsers strip from URLs are removed, and the result is rejected if it
   resolves to a script-executing scheme (`javascript:`, `vbscript:`, etc.).

Users should upgrade to the patched release that includes this fix.

##### Workarounds

_Is there a way for users to fix or remediate the vulnerability without upgrading?_

Until the patch is applied, one or more of the following reduce exposure:

- Remove `iframe` (and, if not required, `object` / `embed`) from the allowed HTML
  tags in **Admin → Settings** so URL-bearing rich-HTML tags cannot be submitted
  through public forms.
- Apply the sanitizer changes described above directly to
  `vendor/vinades/nukeviet/Core/Request.php`.
- Configure a strict Content-Security-Policy for the administration area (for
  example, a `script-src` without `'unsafe-inline'`) as a defense-in-depth layer.
  Note that in the default configuration CSP is not applied to the main admin HTML
  documents, so this requires additional wiring.

## References

- WEB: <https://github.com/nukeviet/nukeviet/security/advisories/GHSA-7pv3-g7fw-7xhq>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-94564>
- WEB: <https://github.com/nukeviet/nukeviet/commit/e2441029b158b67cf396990230276ec67e05e2be>
- PACKAGE: <https://github.com/nukeviet/nukeviet>
- WEB: <https://github.com/nukeviet/nukeviet/releases/tag/4.6.01>
- WEB: <https://nukeviet.vn/vi/news/Tin-tuc/thong-bao-phat-hanh-nukeviet-4-6-01-857.html>
