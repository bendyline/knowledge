---
id: "ghsa-8hjf-fpv2-qp3w"
title: "GHSA-8hjf-fpv2-qp3w: HTML Minifier: Denial of service through quadratic processing time on crafted input"
aliases:
  - "GHSA-8hjf-fpv2-qp3w"
  - "CVE-2026-162110"
order: 79738769
ghsa:
  id: "GHSA-8hjf-fpv2-qp3w"
  severity: "HIGH"
  published: "2026-12-30T00:08:48Z"
  modified: "2026-12-30T00:08:49Z"
  ecosystems:
    - "npm"
  packages:
    - "html-minifier"
    - "html-minifier-next"
    - "html-minifier-terser"
  cwes:
    - "CWE-1333"
    - "CWE-407"
---

# GHSA-8hjf-fpv2-qp3w: HTML Minifier: Denial of service through quadratic processing time on crafted input

| Field | Value |
| --- | --- |
| Advisory | GHSA-8hjf-fpv2-qp3w |
| Aliases | CVE-2026-162110 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-1333](https://cwe.mitre.org/data/definitions/1333.html), [CWE-407](https://cwe.mitre.org/data/definitions/407.html) |
| Published | 2026-12-30T00:08:48Z |
| Modified | 2026-12-30T00:08:49Z |
| Reviewed by GitHub | 2026-12-30T00:08:48Z |
| Published by NVD | 2026-12-29T20:19:20Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | html-minifier | introduced 0, fixed 5.6.1 | \<= 5.6.0 |
| npm | html-minifier-next | introduced 0, last_affected 9.1.4 |  |
| npm | html-minifier-terser | introduced 0, last_affected 8.0.0 |  |

## Details

##### Summary

Several regular expressions in HTML Minifier take quadratic time on long runs of whitespace and other characters. Small crafted documents can block the process for seconds, and larger ones for minutes, even with default options.

##### Details

Doubling the input takes about four times as long. Examples for 64 KB of input with `html-minifier@5.6.0`:

| Input | Options | Time |
| --- | --- | --- |
| `'<img srcset="a' + ' '.repeat(n) + 'b">'` | Default | 10.9 s |
| `'<p style="a:b' + ' '.repeat(n) + 'c;">x</p>'` | Default | 6.7 s |
| `'<!--a' + ' '.repeat(n) + 'b-->'` | Default | 5.7 s |
| `'<script type="a' + ' '.repeat(n) + 'b"></script>'` | Default | 5.6 s |
| `'<meta name="viewport" content="' + '1'.repeat(n) + '">'` | Default | 4.6 s |
| `'<img srcset="a' + ','.repeat(n) + 'b, c">'` | Default | 4.4 s |
| `'<script><!--' + '\n'.repeat(n) + 'a()</script>'` | `minifyJS` | 6.9 s |
| `'<p>a' + '\xA0'.repeat(n) + 'b</p>'` | `collapseWhitespace` | 5.0 s |
| `'<style>a{b:' + 'url('.repeat(n / 4) + '}</style>'` | `minifyCSS`, `minifyURLs`, `continueOnMinifyError` | 4.1 s |

Deeply nested elements with whitespace before their end tags were slow, too (5.1 s with `collapseWhitespace`).

Not every case affects every version, but all versions are affected with default options.

##### Proof of concept

```js
import { minify } from 'html-minifier';

for (const n of [16384, 32768, 65536]) {
  console.time(`${n}`);
  await minify('<img srcset="a' + ' '.repeat(n) + 'b">');
  console.timeEnd(`${n}`);
}
```

##### Impact

Applications that minify untrusted HTML can be blocked by a single small document. As Node.js runs JavaScript on one thread, this also stalls all other requests to the process.

##### Patches

Fixed in `html-minifier` 5.6.1, where each of these examples takes about 0.1 seconds or less. Other crafted input may still take long, so keep limiting the size of untrusted input.

* `html-minifier-next` is deprecated and will not be patched. Please [switch to `html-minifier`](https://meiert.com/blog/html-minifier-next-to-html-minifier/) 5.6.1 or later.
* `html-minifier-terser` is affected in all versions through 8.0.0 (the latest when last checked, 2026-12-26), and there is no known patched version. Later versions may be affected, too.

##### Workarounds

Limit the size of untrusted input to a few kilobytes, either before minifying it or, in `html-minifier` 5 and later, through the `maxInputLength` option (which makes longer input throw an error). Also, run the minifier where it can be stopped after a timeout (for example, in a worker thread).

##### Related

* GHSA-9wmg-23wv-h297 (ReDoS with ignored and custom-fragment content)
* CVE-2022-37620 (ReDoS in earlier versions)

## References

- WEB: <https://github.com/j9t/html-minifier/security/advisories/GHSA-8hjf-fpv2-qp3w>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-162110>
- WEB: <https://github.com/j9t/html-minifier/pull/48>
- WEB: <https://github.com/j9t/html-minifier/commit/f74015d893aefd40c55f350d5ad6cc8be872e3b4>
- PACKAGE: <https://github.com/j9t/html-minifier>
