---
id: "ghsa-qr28-fpjm-wq7f"
title: "GHSA-qr28-fpjm-wq7f: decode-uri-component vulnerable to denial of service via quadratic replacement of percent-encoded runs"
aliases:
  - "GHSA-qr28-fpjm-wq7f"
  - "CVE-2026-118664"
order: 79738970
ghsa:
  id: "GHSA-qr28-fpjm-wq7f"
  severity: "HIGH"
  published: "2026-10-29T16:41:28Z"
  modified: "2026-10-29T16:41:28Z"
  ecosystems:
    - "npm"
  packages:
    - "decode-uri-component"
  cwes:
    - "CWE-400"
    - "CWE-407"
---

# GHSA-qr28-fpjm-wq7f: decode-uri-component vulnerable to denial of service via quadratic replacement of percent-encoded runs

| Field | Value |
| --- | --- |
| Advisory | GHSA-qr28-fpjm-wq7f |
| Aliases | CVE-2026-118664 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-407](https://cwe.mitre.org/data/definitions/407.html) |
| Published | 2026-10-29T16:41:28Z |
| Modified | 2026-10-29T16:41:28Z |
| Reviewed by GitHub | 2026-10-29T16:41:28Z |
| Published by NVD | 2026-10-28T21:16:56Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | decode-uri-component | introduced 0, fixed 0.5.1 | \<= 0.5.0 |

## Details

##### Summary

`decodeUriComponent()` takes quadratic time on malformed input that has many distinct percent-encoded runs. A single unauthenticated request of about 224 KB can block the Node.js event loop for about 20 seconds. Version 0.5.0, the release that fixed CVE-2026-45822, is affected.

##### Details

When native decodeURIComponent throws, `decodeUriComponent()` falls back to `customDecodeURIComponent` (`index.js:122`). That function:
1. Scans the input for every run of percent-encoded bytes (e.g. `%C3%A5`) and stores each distinct run, with its decoded value, in a lookup table (`index.js:130-144`).
2. Runs one full-string `input.replace(new RegExp(key, 'g'), …)` per table entry (`index.js:154`).

With K distinct runs in an input of length L, that's K regex compilations and K full scans of the string, so O(K·L). An attacker controls both K and L, and K grows with L. One malformed sequence such as a trailing `%zz` is enough to force the fallback path.

The 0.5.0 fix for CVE-2026-45822 (`fa479da`) replaced the recursive `decode()` routine with a linear scanner, but left this replacement loop unchanged.

##### Proof of concept

Running the following code takes ~20 seconds.

```js
import decodeUriComponent from 'decode-uri-component';

let payload = '';
for (let i = 0; i < 32000; i++) {
	const high = Math.floor(i / 256).toString(16).padStart(2, '0');
	const low = (i % 256).toString(16).padStart(2, '0');
	payload += `%${high}%${low}x`; // distinct run each iteration
}
payload += '%zz'; // forces the fallback decoder

console.time('decode');
decodeUriComponent(payload); // ~224 KB
console.timeEnd('decode');
```

##### Impact

This is an availability issue only and there's no confidentiality or integrity impact. Any application that passes untrusted input to `decodeUriComponent()`, directly or through a dependency such as `query-string`, can be made unresponsive. Because Node.js runs on one thread, one request stalls every other client.

The worst case needs input well beyond URL length limits. Node's default 16 KB header limit keeps payloads passed in via a URL query string to roughly 40 ms per request. Applications that decode request bodies are fully exposed, for example form bodies parsed with `query-string.parse()`.

## References

- WEB: <https://github.com/SamVerschueren/decode-uri-component/security/advisories/GHSA-qr28-fpjm-wq7f>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-118664>
- WEB: <https://github.com/SamVerschueren/decode-uri-component/commit/fad01d65b93bd3f2f0dc32dfd8d57a38b57bc608>
- PACKAGE: <https://github.com/SamVerschueren/decode-uri-component>
- WEB: <https://github.com/SamVerschueren/decode-uri-component/releases/tag/v0.5.1>
