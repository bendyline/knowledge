---
id: "ghsa-fqqw-8w82-9whr"
title: "GHSA-fqqw-8w82-9whr: HTML Minifier: Template injection through escaped template delimiters that minification decodes"
aliases:
  - "GHSA-fqqw-8w82-9whr"
  - "CVE-2026-162103"
order: 79738769
ghsa:
  id: "GHSA-fqqw-8w82-9whr"
  severity: "HIGH"
  published: "2026-12-30T00:52:20Z"
  modified: "2026-12-30T00:52:20Z"
  ecosystems:
    - "npm"
  packages:
    - "html-minifier"
    - "html-minifier-next"
    - "html-minifier-terser"
  cwes:
    - "CWE-116"
    - "CWE-1336"
---

# GHSA-fqqw-8w82-9whr: HTML Minifier: Template injection through escaped template delimiters that minification decodes

| Field | Value |
| --- | --- |
| Advisory | GHSA-fqqw-8w82-9whr |
| Aliases | CVE-2026-162103 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-116](https://cwe.mitre.org/data/definitions/116.html), [CWE-1336](https://cwe.mitre.org/data/definitions/1336.html) |
| Published | 2026-12-30T00:52:20Z |
| Modified | 2026-12-30T00:52:20Z |
| Reviewed by GitHub | 2026-12-30T00:52:20Z |
| Published by NVD | 2026-12-29T19:25:59Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | html-minifier | introduced 0, fixed 5.6.4 | \<= 5.6.3 |
| npm | html-minifier-next | introduced 0, last_affected 9.1.4 |  |
| npm | html-minifier-terser | introduced 0, last_affected 8.0.0 |  |

## Details

##### Summary

HTML Minifier decodes character references as well as CSS and JavaScript escapes. In doing so, it could write template delimiters that the source had escaped, for example `&lt;%` or `\x3c%` as `<%`. If the output then goes through a template engine, untrusted text that was correctly escaped runs as template code.

You’re only affected if all of the following apply:

1. The file contains untrusted text (escaped) *before* it is minified.
2. You use one of the options below. Default options are only affected in the `content` of viewport `meta` elements.
3. A template engine (e.g., EJS, ERB, PHP, Handlebars, or a client-side one like Vue) processes the output *after* minification.

##### Details

| Where | Option |
| --- | --- |
| Event handler attributes | `minifyJS`, `decodeEntities` |
| Other attributes | `decodeEntities` |
| Text, including `title` and `textarea` elements | `decodeEntities` |
| `srcdoc` attributes | Any option that minifies their content (e.g., `collapseWhitespace`) |
| Scripts | `minifyJS` |
| Style sheets and `style` attributes | `minifyCSS` |
| JSON scripts | `minifyJSON` |
| SVG | `minifySVG` |
| Templates in scripts | `processScripts` with `decodeEntities` |

In text, JSON, and SVG, `<` stays escaped, so that only delimiters without it are affected (e.g., `{{`).

Delimiters could also form where minification joins what was separate: strings in scripts (`"{" + "{a}}"`, with `minifyJS`), text around removed comments or empty elements (`{<!-- -->{a}}`, with `removeComments` or `removeEmptyElements`), and whitespace in some attribute values (`customAttrCollapse`, `minifyURLs`, and, with default options, the `content` of `viewport` `meta` elements).

The `comprehensive` preset is affected by most of these, the `conservative` preset through `srcdoc` and removed comments.

This is related to GHSA-xwg2-h89f-j6f4, but not covered by its fix.

##### Proof of Concept

With `html-minifier@5.6.3` and `ejs`:

```js
import ejs from 'ejs';
import { minify } from 'html-minifier';

const html = `<p onclick="f('&lt;%= process.version %&gt;')">x</p>`;
const output = await minify(html, { minifyJS: true });
// → <p onclick='f("<%= process.version %>")'>x</p>

ejs.render(html); // Unchanged
ejs.render(output);
// → <p onclick='f("v26.15.1")'>x</p>
```

The same happens with:

```js
await minify('<p title="&lt;%= a %&gt;">x</p>', { decodeEntities: true });
// → <p title="<%= a %>">x</p>

await minify('<script>f("\\x3c%= a %>")</script>', { minifyJS: true });
// → <script>f("<%= a %>")</script>

await minify('<iframe srcdoc="<p>&lt;%= a %&gt;</p>"></iframe>', { collapseWhitespace: true });
// → <iframe srcdoc="<p><%= a %></p>"></iframe>

await minify('<p>&#123;&#123;a}}</p>', { decodeEntities: true });
// → <p>{{a}}</p>
```

##### Impact

Attackers who can get text into a page before it is minified can inject template code. Depending on the template engine, that means running code on the server, reading data available to the template, or, with client-side engines, running scripts in the browser.

Pages that no template engine processes after minification are not affected.

##### Patches

Fixed in `html-minifier` 5.6.4. Template delimiters that the source doesn’t have now stay escaped or separated. This covers the delimiters of common template engines as well as those in `ignoreCustomFragments`.

* `html-minifier-next` is deprecated and will not be patched. Please [switch to `html-minifier`](https://meiert.com/blog/html-minifier-next-to-html-minifier/) 5.6.4 or later.
* `html-minifier-terser` is affected in all versions through 8.0.0 (the latest when last checked, 2026-12-27), and there is no known patched version. Later versions may be affected, too.

Not all versions are affected in all the ways listed. All versions are affected through `removeComments`, `html-minifier` as of 0.6.0 through `minifyJS` and as of 1.5.0 through `decodeEntities`, and all versions of the other two packages through both.

##### Workarounds

* Minify after the template engine has run, not before, and don’t pass the output through a template engine again.
* Otherwise, turn off the options listed above, including presets, or place `<!-- htmlmin:ignore -->` before and after markup that contains untrusted text.

##### Related

* GHSA-xwg2-h89f-j6f4

## References

- WEB: <https://github.com/j9t/html-minifier/security/advisories/GHSA-fqqw-8w82-9whr>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-162103>
- WEB: <https://github.com/j9t/html-minifier/pull/55>
- WEB: <https://github.com/j9t/html-minifier/commit/33ba4fabbed3563a70f4546ca5e0b0c7190c1329>
- PACKAGE: <https://github.com/j9t/html-minifier>
