---
id: "codeql-js-bad-tag-filter"
title: "Bad HTML filtering regexp (JavaScript and TypeScript)"
aliases:
  - "js/bad-tag-filter"
  - "CWE-20"
  - "CWE-80"
  - "CWE-116"
  - "CWE-184"
  - "CWE-185"
  - "CWE-186"
codeql:
  id: "js/bad-tag-filter"
  language: "javascript"
  kind: "problem"
  severity: "warning"
  securitySeverity: 7.8
  precision: "high"
  cwes:
    - "CWE-20"
    - "CWE-80"
    - "CWE-116"
    - "CWE-184"
    - "CWE-185"
    - "CWE-186"
---

# Bad HTML filtering regexp

Matching HTML tags using regular expressions is hard to do right, and can easily lead to security issues.

| Field | Value |
| --- | --- |
| Query | `js/bad-tag-filter` |
| Language | JavaScript and TypeScript |
| Kind | problem |
| Severity | warning |
| Security severity (CVSS-style) | 7.8 |
| Precision | high |
| Weaknesses | [CWE-20](https://cwe.mitre.org/data/definitions/20.html), [CWE-80](https://cwe.mitre.org/data/definitions/80.html), [CWE-116](https://cwe.mitre.org/data/definitions/116.html), [CWE-184](https://cwe.mitre.org/data/definitions/184.html), [CWE-185](https://cwe.mitre.org/data/definitions/185.html), [CWE-186](https://cwe.mitre.org/data/definitions/186.html) |
| Tags | `correctness`, `security` |

## Overview

It is possible to match some single HTML tags using regular expressions (parsing general HTML using regular expressions is impossible). However, if the regular expression is not written well it might be possible to circumvent it, which can lead to cross-site scripting or other security issues.

Some of these mistakes are caused by browsers having very forgiving HTML parsers, and will often render invalid HTML containing syntax errors. Regular expressions that attempt to match HTML should also recognize tags containing such syntax errors.

## Recommendation

Use a well-tested sanitization or parser library if at all possible. These libraries are much more likely to handle corner cases correctly than a custom implementation.

## Example

The following example attempts to filters out all `<script>` tags.

```javascript
function filterScript(html) {
    var scriptRegex = /<script\b[^>]*>([\s\S]*?)<\/script>/gi;
    var match;
    while ((match = scriptRegex.exec(html)) !== null) {
        html = html.replace(match[0], match[1]);
    }
    return html;
}
```

The above sanitizer does not filter out all `<script>` tags. Browsers will not only accept `</script>` as script end tags, but also tags such as `</script foo="bar">` even though it is a parser error. This means that an attack string such as `<script>alert(1)</script foo="bar">` will not be filtered by the function, and `alert(1)` will be executed by a browser if the string is rendered as HTML.

Other corner cases include that HTML comments can end with `--!>`, and that HTML tag names can contain upper case characters.

## References

- Securitum: [The Curious Case of Copy & Paste](https://research.securitum.com/the-curious-case-of-copy-paste/).
- stackoverflow.com: [You can't parse \[X\]HTML with regex](https://stackoverflow.com/questions/1732348/regex-match-open-tags-except-xhtml-self-contained-tags#answer-1732454).
- HTML Standard: [Comment end bang state](https://html.spec.whatwg.org/multipage/parsing.html#comment-end-bang-state).
- stackoverflow.com: [Why aren't browsers strict about HTML?](https://stackoverflow.com/questions/25559999/why-arent-browsers-strict-about-html).
