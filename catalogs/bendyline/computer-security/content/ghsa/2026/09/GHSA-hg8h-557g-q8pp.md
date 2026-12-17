---
id: "ghsa-hg8h-557g-q8pp"
title: "GHSA-hg8h-557g-q8pp: Semantic MediaWiki vulnerable to stored XSS through wikitext via improper use of non-reserved data attributes"
aliases:
  - "GHSA-hg8h-557g-q8pp"
  - "CVE-2025-61682"
order: 79739081
ghsa:
  id: "GHSA-hg8h-557g-q8pp"
  severity: "HIGH"
  published: "2026-09-18T16:07:29Z"
  modified: "2026-09-18T16:07:29Z"
  ecosystems:
    - "Packagist"
  packages:
    - "mediawiki/semantic-media-wiki"
  cwes:
    - "CWE-79"
---

# GHSA-hg8h-557g-q8pp: Semantic MediaWiki vulnerable to stored XSS through wikitext via improper use of non-reserved data attributes

| Field | Value |
| --- | --- |
| Advisory | GHSA-hg8h-557g-q8pp |
| Aliases | CVE-2025-61682 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:L/A:L` |
| Weaknesses | [CWE-79](https://cwe.mitre.org/data/definitions/79.html) |
| Published | 2026-09-18T16:07:29Z |
| Modified | 2026-09-18T16:07:29Z |
| Reviewed by GitHub | 2026-09-18T16:07:29Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Packagist | mediawiki/semantic-media-wiki | introduced 3.1.0, fixed 7.0.0 |  |

## Details

##### Summary
The SemanticMediaWiki extension inserts the unsanitized value of a data attribute into the DOM as HTML, allowing for stored XSS through wikitext.

##### Details

In `ext.smw.js`, the `data-subtab` attribute of all elements with the `smw-subtab` class is parsed as JSON and appended to the `innerHTML` of the element:
https://github.com/SemanticMediaWiki/SemanticMediaWiki/blob/62f1fa765b626e21d88999b97a3e8029db9fd385/res/smw/ext.smw.js#L37-L42
However, most data attributes (except for reserved ones) like `data-subtab` can be used in wikitext. Therefore, it is possible to insert arbitrary HTML and JS through wikitext.
The decoded (`"` will turn to `&quot;`, but it will be decoded when it is retrieved through `.dataset`) value of the `data-subtab` attribute in the payload is `"<img src='' onerror=alert(1)>"`. This is valid JSON and returns a string with `<img src='' onerror=alert(1)>` when being decoded.

##### PoC

1. Create a page with the following contents:
```html
{{#tag:div|
|class=smw-subtab
|data-subtab=""<img src='' onerror=alert(1)>""
}}
```
2. Visit the page

image
image

##### Impact

Arbitrary HTML can be inserted into the DOM by any user with the `edit` right, allowing for JavaScript to be executed.

## References

- WEB: <https://github.com/SemanticMediaWiki/SemanticMediaWiki/security/advisories/GHSA-hg8h-557g-q8pp>
- PACKAGE: <https://github.com/SemanticMediaWiki/SemanticMediaWiki>
- WEB: <https://github.com/SemanticMediaWiki/SemanticMediaWiki/releases/tag/7.0.0>
