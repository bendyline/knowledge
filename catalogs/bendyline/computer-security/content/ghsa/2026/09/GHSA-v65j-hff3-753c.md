---
id: "ghsa-v65j-hff3-753c"
title: "GHSA-v65j-hff3-753c: Mediawiki EmbedVideo Extension has stored XSS via malformed src url with $wgEmbedVideoRequireConsent disabled"
aliases:
  - "GHSA-v65j-hff3-753c"
  - "CVE-2026-57440"
order: 79739074
ghsa:
  id: "GHSA-v65j-hff3-753c"
  severity: "HIGH"
  published: "2026-09-25T15:03:43Z"
  modified: "2026-09-25T15:03:43Z"
  ecosystems:
    - "Packagist"
  packages:
    - "starcitizenwiki/embedvideo"
  cwes:
    - "CWE-79"
    - "CWE-80"
---

# GHSA-v65j-hff3-753c: Mediawiki EmbedVideo Extension has stored XSS via malformed src url with \$wgEmbedVideoRequireConsent disabled

| Field | Value |
| --- | --- |
| Advisory | GHSA-v65j-hff3-753c |
| Aliases | CVE-2026-57440 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N` |
| Weaknesses | [CWE-79](https://cwe.mitre.org/data/definitions/79.html), [CWE-80](https://cwe.mitre.org/data/definitions/80.html) |
| Published | 2026-09-25T15:03:43Z |
| Modified | 2026-09-25T15:03:43Z |
| Reviewed by GitHub | 2026-09-25T15:03:43Z |
| Published by NVD | 2026-09-24T19:17:14Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Packagist | starcitizenwiki/embedvideo | introduced 0, fixed 4.1.0 | \<= 4.0.0 |

## Details

##### Summary
With $wgEmbedVideoRequireConsent disabled (not the default), the urls for videos are passed into an iframe src attribute without sanitization. When given a malformed url or id, the src attribute can be escaped via double quotes, allowing for html/javascript injection.

##### Details
The iframe assembled [here](https://github.com/StarCitizenWiki/mediawiki-extensions-EmbedVideo/blob/a573a16d925ee0ea0d34b360856dc8ab0b88f822/includes/EmbedService/EmbedHtmlFormatter.php#L204-L208) adds the url from `getUrl()` as the src without sanitization.
The id regex for the archiveorg service and the url regexes for the wistia and sharepoint services allow for double quotes to be introduced.

##### PoC
Using double quotes, the src attribute can be escaped.
```
<embedvideo service="archiveorg" id='a" onmouseover="alert(document.domain)" data-x="'></embedvideo>
```

##### Impact
When $wgEmbedVideoRequireConsent = false, any user able to edit a page can inject arbitrary JavaScript into an HTML event handler attribute (e.g. onfocus) via parameter. It requires no interaction (autofires via autofocus) and executes in the wiki origin for every visitor to the page.

## References

- WEB: <https://github.com/StarCitizenWiki/mediawiki-extensions-EmbedVideo/security/advisories/GHSA-v65j-hff3-753c>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-57440>
- WEB: <https://github.com/StarCitizenWiki/mediawiki-extensions-EmbedVideo/commit/370156335b325bb81d14d89edf0a1f2643d50a84>
- PACKAGE: <https://github.com/StarCitizenWiki/mediawiki-extensions-EmbedVideo>
