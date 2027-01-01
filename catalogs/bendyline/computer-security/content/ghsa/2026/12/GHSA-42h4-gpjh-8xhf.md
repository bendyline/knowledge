---
id: "ghsa-42h4-gpjh-8xhf"
title: "GHSA-42h4-gpjh-8xhf: domutils: Many nodes from deeply nested or wide documents cause excessive CPU use in removeSubsets()"
aliases:
  - "GHSA-42h4-gpjh-8xhf"
  - "CVE-2026-145165"
order: 79738777
ghsa:
  id: "GHSA-42h4-gpjh-8xhf"
  severity: "HIGH"
  published: "2026-12-22T18:50:56Z"
  modified: "2026-12-22T18:50:57Z"
  ecosystems:
    - "npm"
  packages:
    - "domutils"
  cwes:
    - "CWE-407"
---

# GHSA-42h4-gpjh-8xhf: domutils: Many nodes from deeply nested or wide documents cause excessive CPU use in removeSubsets()

| Field | Value |
| --- | --- |
| Advisory | GHSA-42h4-gpjh-8xhf |
| Aliases | CVE-2026-145165 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-407](https://cwe.mitre.org/data/definitions/407.html) |
| Published | 2026-12-22T18:50:56Z |
| Modified | 2026-12-22T18:50:57Z |
| Reviewed by GitHub | 2026-12-22T18:50:56Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | domutils | introduced 1.3.0, fixed 4.1.0 | \<= 4.0.2 |

## Details

##### Impact

Applications that pass many nodes of untrusted HTML or XML documents to domutils' `removeSubsets()` are affected. css-select calls it on the context nodes whenever a query is given an array of roots, such as `selectAll(query, nodes)` and cheerio's `.find()`. For each node, `removeSubsets()` searched the whole array for the node and for each of its ancestors, and removed nodes with `splice()`, so its running time grew with the square of the number of nodes, times their depth. With domutils 4.0.2 on Node.js, 5,000 elements inside 5,000 nested elements (50 KB) take 15 seconds and 40,000 sibling elements (280 KB) take 1.5 seconds, blocking the event loop. With cheerio 1.2.0, `$("i").find("span")` takes about 1.5 seconds on 2,200 `<i><span></span></i>` elements inside 2,200 nested elements (50 KB).

##### Affected versions

`>= 1.3.0, <= 4.0.2`.

##### Patches

Fixed in 4.1.0, which looks nodes up in a set and walks each shared ancestor once. There is no fix for domutils 3.x. cheerio 1.2.0 depends on domutils 3 and does not work with domutils 4, so its users need the workarounds until a cheerio release depends on domutils 4.1.0.

##### Workarounds

Limit the number of nodes passed to `removeSubsets()` and the depth of untrusted documents. You can skip the call if every node is distinct and none is an ancestor of another.

##### Proof of concept

```js
import { parseDocument } from "htmlparser2";
import { getElementsByTagName, removeSubsets } from "domutils";

const doc = parseDocument("<b>".repeat(5_000) + "<i></i>".repeat(5_000));
const nodes = getElementsByTagName("i", doc);
console.time("removeSubsets");
removeSubsets(nodes); // about 15 s with domutils 4.0.2
console.timeEnd("removeSubsets");
```

## References

- WEB: <https://github.com/fb55/domutils/security/advisories/GHSA-42h4-gpjh-8xhf>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-145165>
- WEB: <https://github.com/fb55/domutils/pull/2313>
- WEB: <https://github.com/fb55/domutils/commit/2c13c4f8db7838447659608e876099a8d1a28181>
- WEB: <https://github.com/fb55/domutils/commit/2c9cac0f3f6905cd91277b82493f1b13d921a1eb>
- PACKAGE: <https://github.com/fb55/domutils>
- WEB: <https://github.com/fb55/domutils/releases/tag/v4.1.0>
- WEB: <https://www.vulncheck.com/advisories/domutils-1.3.0-before-4.1.0-denial-of-service-via-removesubsets-inefficient-algorithm>
