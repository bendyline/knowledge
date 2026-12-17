---
id: "ghsa-7356-3q55-jvxm"
title: "GHSA-7356-3q55-jvxm: Vue I18n: sanitizeTranslatedHtml allows DOM XSS via javascript: URLs after an unquoted attribute value that contains a quote"
aliases:
  - "GHSA-7356-3q55-jvxm"
  - "CVE-2026-144407"
order: 79738795
ghsa:
  id: "GHSA-7356-3q55-jvxm"
  severity: "HIGH"
  published: "2026-12-04T22:13:17Z"
  modified: "2026-12-04T22:13:17Z"
  ecosystems:
    - "npm"
  packages:
    - "vue-i18n"
    - "petite-vue-i18n"
    - "@intlify/core-base"
    - "@intlify/core"
    - "@intlify/vue-i18n-core"
    - "@intlify/shared"
  cwes:
    - "CWE-79"
---

# GHSA-7356-3q55-jvxm: Vue I18n: sanitizeTranslatedHtml allows DOM XSS via javascript: URLs after an unquoted attribute value that contains a quote

| Field | Value |
| --- | --- |
| Advisory | GHSA-7356-3q55-jvxm |
| Aliases | CVE-2026-144407 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:L/I:L/A:N` |
| Weaknesses | [CWE-79](https://cwe.mitre.org/data/definitions/79.html) |
| Published | 2026-12-04T22:13:17Z |
| Modified | 2026-12-04T22:13:17Z |
| Reviewed by GitHub | 2026-12-04T22:13:17Z |
| Published by NVD | 2026-12-03T20:17:47Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | vue-i18n | versions 9.14.5 |  |
| npm | vue-i18n | versions 10.0.8 |  |
| npm | vue-i18n | introduced 11.1.10, fixed 11.4.19 |  |
| npm | vue-i18n | introduced 12.0.0-alpha.4, fixed 12.0.0-alpha.10 |  |
| npm | petite-vue-i18n | versions 9.14.5 |  |
| npm | petite-vue-i18n | versions 10.0.8 |  |
| npm | petite-vue-i18n | introduced 11.1.10, fixed 11.4.19 |  |
| npm | petite-vue-i18n | introduced 12.0.0-alpha.4, fixed 12.0.0-alpha.10 |  |
| npm | @intlify/core-base | versions 9.14.5 |  |
| npm | @intlify/core-base | versions 10.0.8 |  |
| npm | @intlify/core-base | introduced 11.1.10, fixed 11.4.19 |  |
| npm | @intlify/core-base | introduced 12.0.0-alpha.4, fixed 12.0.0-alpha.10 |  |
| npm | @intlify/core | versions 9.14.5 |  |
| npm | @intlify/core | versions 10.0.8 |  |
| npm | @intlify/core | introduced 11.1.10, fixed 11.4.19 |  |
| npm | @intlify/core | introduced 12.0.0-alpha.4, fixed 12.0.0-alpha.10 |  |
| npm | @intlify/vue-i18n-core | versions 9.14.5 |  |
| npm | @intlify/vue-i18n-core | versions 10.0.8 |  |
| npm | @intlify/vue-i18n-core | introduced 11.1.10, fixed 11.4.19 |  |
| npm | @intlify/vue-i18n-core | introduced 12.0.0-alpha.4, fixed 12.0.0-alpha.10 |  |
| npm | @intlify/shared | versions 9.14.5 |  |
| npm | @intlify/shared | versions 10.0.8 |  |
| npm | @intlify/shared | introduced 11.1.10, fixed 11.4.19 |  |
| npm | @intlify/shared | introduced 12.0.0-alpha.4, fixed 12.0.0-alpha.10 |  |

## Details

##### Summary

When `escapeParameter` is enabled (`escapeParameterHtml` in the Legacy API), Vue I18n passes the translated string through `sanitizeTranslatedHtml()`. The sanitizer replaces `javascript:` URLs in `href`, `xlink:href`, `src`, `action` and `formaction` with `about:blank`.

It finds attributes with regular expressions, not with an HTML tokenizer. The two disagree when an **unquoted** attribute value contains a quote character. HTML allows that: `x=y"z="q` is one attribute, `x`, with the value `y"z="q`. The sanitizer instead reads `z="q href="` as a quoted attribute named `z`, and so it consumes the opening quote of the real `href`. The real `href="javascript:..."` is then never inspected:

```html
<iframe x=y"z="q src="javascript:alert(document.domain)"></iframe>
<a x=y"z="q href="javascript:alert(document.domain)">click</a>
```

Both strings come out of `sanitizeTranslatedHtml()` unchanged, and the browser parses them with `src` / `href` set to the `javascript:` URL. This bypasses the `javascript:` URL check that the sanitizer has had since the fix for CVE-2025-53892 (GHSA-x8qp-wqqm-57ph), as GHSA-83rm-6c8r-g728 (`srcdoc`) and GHSA-473g-cvf6-mfxj (SVG links) did.

Checked on `packages/shared/src/sanitize.ts` at `master` (last change `a66ace0a`, 2026-11-03), which is v11.4.18, the latest release.

##### Details

`sanitizeTranslatedHtml()` in `packages/shared/src/sanitize.ts` (v11.4.18) works in these steps:

1. Quoted attributes, double quotes and then single quotes:
   ```ts
   html = html.replace(/([\w:-]+)\s*=\s*"([^"]*)"/g, (_, attrName, attrValue) => `${attrName}="${sanitizeAttributeValue(attrName, attrValue)}"`)
   html = html.replace(/([\w:-]+)\s*=\s*'([^']*)'/g, ...)
   ```
   `sanitizeAttributeValue` applies the `javascript:` check only when `attrName` is a URL attribute.
2. Event handlers, `srcdoc` and `<base|animate|set|script>` are neutralized with global patterns.
3. Unquoted URL attributes:
   ```ts
   const unquotedUrlAttributePattern = /(^|[\s"'<>/])((?:href|xlink:href|src|action|formaction)\s*=\s*)([^\s"'=<>`]+)/gi
   ```

For the input `<a x=y"z="q href="javascript:alert(1)">`:

- Step 1 scans left to right for `name="..."`. `x=y` is not followed by a quote. The first match is `z="q href="`: name `z`, value `q href=`. `z` is not a URL attribute and the value needs no escaping, so nothing changes. The scan resumes **after** that closing quote, at `javascript:alert(1)">`, where no `name="..."` follows.
- Step 3 finds `href=`, but the value class `[^\s"'=<>`]+` cannot start with `"`, so there is no match.
- The steps for event handlers, `srcdoc` and dangerous elements do not apply.

The browser reads the same tag as two attributes. In the HTML tokenizer's "attribute value (unquoted)" state, `"` is a parse error but it is kept in the value:

```text
x    = y"z="q
href = javascript:alert(1)
```

The single-quote form `<a x=y'z='q href='javascript:alert(1)'>` desynchronizes the second expression in the same way.

Event handlers are not reachable with this trick, because their pattern is global and does not depend on quoting. The bypass is limited to `javascript:` URLs.

##### Suggested fix

- Tokenize start tags the way HTML does (attribute name, then an unquoted, single-quoted or double-quoted value) and run the URL, event-handler and `srcdoc` checks on every attribute the tokenizer returns. Regular expressions over the whole string cannot agree with the parser on where an attribute starts.
- A smaller hardening that closes this case: in the unquoted pass, let the value of a URL attribute start with a quote (strip one leading quote before `hasJavascriptScheme`), or add a pass that checks `(?:href|xlink:href|src|action|formaction)\s*=\s*["']?<value>` everywhere, regardless of what steps 1 and 2 matched.
- Add the three strings from the proof of concept as test cases.

##### Proof of concept

**1. The sanitizer leaves the strings unchanged.** I re-typed the patterns of `sanitize.ts` into a stand-alone script (no package loaded) and printed input and output. Output of my run:

```text
control: quoted href           | <a href="javascript:alert(1)">x</a>
                                -> <a href="about:blank">x</a>
control: unquoted src          | <iframe src=javascript:alert(1)>
                                -> <iframe src=about:blank>
control: entity-obfuscated     | <a href="jav&#x09;ascript&colon;alert(1)">x</a>
                                -> <a href="about:blank">x</a>
candidate A (a href)           | <a x=y"z="q href="javascript:alert(1)">x</a>
                                -> <a x=y"z="q href="javascript:alert(1)">x</a>
candidate B (iframe src)       | <iframe x=y"z="q src="javascript:alert(1)"></iframe>
                                -> <iframe x=y"z="q src="javascript:alert(1)"></iframe>
candidate C (single quotes)    | <a x=y'z='q href='javascript:alert(1)'>x</a>
                                -> <a x=y'z='q href='javascript:alert(1)'>x</a>
```

**2. The browser parses them as `javascript:` URLs.** `new DOMParser().parseFromString(html, 'text/html')` in Chrome, attributes of the first element:

```text
A       x = y"z="q    href = javascript:alert(1)
IFRAME  x = y"z="q    src  = javascript:alert(1)
A       x = y'z='q    href = javascript:alert(1)
```

**3. In an application.** I did not run this step with the published package; it is the setup used in the earlier sanitizer advisories:

```js
import { createI18n } from 'vue-i18n'

const i18n = createI18n({
  legacy: false,
  locale: 'en',
  escapeParameter: true,
  messages: {
    en: { banner: '<iframe x=y"z="q src="javascript:alert(document.domain)"></iframe>' }
  }
})
// template: <p v-html="$t('banner')"></p>
```

##### Impact

DOM XSS in the origin of the application for anyone who relies on `escapeParameter` / `sanitizeTranslatedHtml` to neutralize active content in translation messages that are rendered with `v-html` (or on the server), when the message markup can be influenced by an attacker: translations loaded from a CMS, a translation platform, user-contributed locales, and similar.

A parameter alone cannot trigger it: parameters are escaped by `escapeHtml`, which turns quotes and `=` into character references. The precondition is the same as "markup in a message" in GHSA-83rm-6c8r-g728 and GHSA-473g-cvf6-mfxj.

Severity: for the `<iframe src>` form, which needs no interaction, I used the vector of GHSA-83rm-6c8r-g728: CVSS 3.1 `AV:N/AC:L/PR:N/UI:N/S:C/C:L/I:L/A:N` (7.2). The `<a href>` form needs a click (`UI:R`, 6.1).

Affected packages share the sanitizer: `vue-i18n`, `petite-vue-i18n`, `@intlify/core`, `@intlify/core-base`, `@intlify/vue-i18n-core`, `@intlify/shared`.

CWE-79 (Cross-site Scripting).

I found no existing advisory or issue for this case. The published sanitizer advisories cover event handlers (GHSA-x8qp-wqqm-57ph), `srcdoc` (GHSA-83rm-6c8r-g728), SVG links (GHSA-473g-cvf6-mfxj) and `<script>` under SSR (GHSA-jrxq-gc2q-9357).

Prepared with AI assistance.

##### Patches

Fixed in `vue-i18n` 11.4.19 and 12.0.0-alpha.10, and in the same versions of `petite-vue-i18n`, `@intlify/core-base`, `@intlify/core`, `@intlify/vue-i18n-core` and `@intlify/shared`.

`sanitizeTranslatedHtml()` now reads tags and attributes with the rules of the HTML tokenizer, so that it agrees with browsers on where each attribute starts and ends, and it checks every attribute of every start tag. A tag, a comment, or an element like `<textarea>` that is not closed at the end of a translation is turned into text, so that it cannot take in the rest of the page when the HTML is rendered on the server.

v9 and v10 are not supported, and do not get a fix.

##### Workarounds

Do not render translation messages from untrusted sources with `v-html`, even with `escapeParameter` enabled. Use [Component interpolation](https://vue-i18n.intlify.dev/guide/advanced/component.html) instead.

##### Related

- [GHSA-9qc3-h48f-7h96](https://github.com/intlify/vue-i18n/security/advisories/GHSA-9qc3-h48f-7h96), which is fixed by the same change
- [HTML Message - Using the escape parameter option](https://vue-i18n.intlify.dev/guide/essentials/syntax.html#using-the-escape-parameter-option)

## References

- WEB: <https://github.com/intlify/vue-i18n/security/advisories/GHSA-7356-3q55-jvxm>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-144407>
- WEB: <https://github.com/intlify/vue-i18n/pull/2769>
- WEB: <https://github.com/intlify/vue-i18n/commit/addbc3aa1bebb5542541c4ef08968e2cd0ea2d71>
- WEB: <https://github.com/intlify/vue-i18n/commit/ef52989d0dde9e12fa3c7fc25494b306f7f05d93>
- PACKAGE: <https://github.com/intlify/vue-i18n>
- WEB: <https://github.com/intlify/vue-i18n/releases/tag/v11.4.19>
- WEB: <https://github.com/intlify/vue-i18n/releases/tag/v12.0.0-alpha.10>
