---
id: "ghsa-67qx-9g9r-35qr"
title: "GHSA-67qx-9g9r-35qr: domutils: Nested feed items multiply media objects in getFeed()"
aliases:
  - "GHSA-67qx-9g9r-35qr"
  - "CVE-2026-145164"
order: 79738777
ghsa:
  id: "GHSA-67qx-9g9r-35qr"
  severity: "HIGH"
  published: "2026-12-22T19:48:52Z"
  modified: "2026-12-22T19:48:53Z"
  ecosystems:
    - "npm"
  packages:
    - "domutils"
  cwes:
    - "CWE-770"
---

# GHSA-67qx-9g9r-35qr: domutils: Nested feed items multiply media objects in getFeed()

| Field | Value |
| --- | --- |
| Advisory | GHSA-67qx-9g9r-35qr |
| Aliases | CVE-2026-145164 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-12-22T19:48:52Z |
| Modified | 2026-12-22T19:48:53Z |
| Reviewed by GitHub | 2026-12-22T19:48:52Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | domutils | introduced 2.8.0, fixed 4.1.0 | \<= 4.0.2 |

## Details

##### Impact

Applications that read RSS or Atom feeds from untrusted input with domutils' `getFeed()`, including through htmlparser2's `parseFeed()`, are affected. `getFeed()` collected `item` and `entry` elements at any depth, and the media elements at any depth below each of them. An item nested in another item became an item of its own, and its media were collected again for every item around it, so N nested items around M media elements give N × M media objects. With domutils 4.0.2 on Node.js, a 74 KB feed (N = M = 2,000) produces 4,000,000 media objects, and a 296 KB feed (N = M = 8,000) exhausts the default heap after about 40 seconds and terminates the process, which `try`/`catch` cannot prevent.

##### Affected versions

`>= 2.8.0, <= 4.0.2`. `getFeed()` was added in 2.8.0.

##### Patches

Fixed in 4.1.0, which treats an item nested in another item as part of that item.

##### Workarounds

Reject feeds that have an `item` or `entry` element inside another one before calling `getFeed()`.

##### Proof of concept

```js
import { parseDocument } from "htmlparser2";
import { getFeed } from "domutils";

const n = 400;
const xml = "<rss><channel>" + "<item>".repeat(n) +
  '<media:content url="x"/>'.repeat(n) + "</item>".repeat(n) +
  "</channel></rss>";
const feed = getFeed(parseDocument(xml, { xmlMode: true }).children);
console.log(feed.items.reduce((sum, item) => sum + item.media.length, 0));
// 160000 with domutils 4.0.2 (15 KB of input)
```

## References

- WEB: <https://github.com/fb55/domutils/security/advisories/GHSA-67qx-9g9r-35qr>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-145164>
- WEB: <https://github.com/fb55/domutils/pull/2409>
- WEB: <https://github.com/fb55/domutils/commit/d57784b5a89b71b56abd63e6d8e625b6f6df185b>
- PACKAGE: <https://github.com/fb55/domutils>
- WEB: <https://github.com/fb55/domutils/releases/tag/v4.1.0>
- WEB: <https://www.vulncheck.com/advisories/domutils-2.8.0-before-4.1.0-memory-exhaustion-via-getfeed-nested-feed-items>
