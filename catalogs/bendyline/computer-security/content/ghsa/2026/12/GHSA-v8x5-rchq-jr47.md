---
id: "ghsa-v8x5-rchq-jr47"
title: "GHSA-v8x5-rchq-jr47: fulgur denial of service via quadratic style processing"
aliases:
  - "GHSA-v8x5-rchq-jr47"
  - "CVE-2026-68540"
order: 79738782
ghsa:
  id: "GHSA-v8x5-rchq-jr47"
  severity: "HIGH"
  published: "2026-12-17T20:43:17Z"
  modified: "2026-12-17T20:43:18Z"
  ecosystems:
    - "crates.io"
  packages:
    - "fulgur"
  cwes:
    - "CWE-400"
    - "CWE-405"
    - "CWE-407"
---

# GHSA-v8x5-rchq-jr47: fulgur denial of service via quadratic style processing

| Field | Value |
| --- | --- |
| Advisory | GHSA-v8x5-rchq-jr47 |
| Aliases | CVE-2026-68540 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-405](https://cwe.mitre.org/data/definitions/405.html), [CWE-407](https://cwe.mitre.org/data/definitions/407.html) |
| Published | 2026-12-17T20:43:17Z |
| Modified | 2026-12-17T20:43:18Z |
| Reviewed by GitHub | 2026-12-17T20:43:17Z |
| Published by NVD | 2026-11-11T22:17:30Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| crates.io | fulgur | introduced 0.6.0, fixed 0.33.0 |  |

## Details

`fulgur` converts untrusted HTML/CSS into PDF, commonly on a server that
processes input supplied by many tenants. In versions from 0.6.0 up to (but
not including) the patched release, resolving the containing block for
absolutely-positioned `::before` / `::after` pseudo-elements walked
positioned ancestors and, at each match plus the body fallback, invoked
the full visual-style extractor (`extract_block_style`) just to read four
border-width scalars. That extractor also clones and iterates the
element's `box-shadow` list, allocates one `BoxShadow` entry per shadow,
and emits `log::warn!` per unsupported `inset` or blurred shadow.

The containing-block helper (`cb_padding_box`) is invoked from
`resolve_cb_for_absolute` once per positioned ancestor walked, and again
from the `::before` / `::after` pseudo-walker for each element whose
pseudo is absolutely positioned. An attacker who can inject untrusted CSS
into a rendered document can therefore force this amplification with two
standard CSS constructs:

```html
<style>
  body { box-shadow: /* … N entries … */; }
  *::before { content: ""; position: absolute; }
</style>
<div></div>  <!-- repeated M times -->
```

Each of the `M` matching elements resolves its containing block by
walking up to `body`, then invokes `cb_padding_box(body)`, which
reprocesses the `N` `box-shadow` entries every time — turning
`O(M + N)` conversion work into roughly `O(M × N)`, with an additional
`log::warn!` written per blurred / inset shadow entry per pass. Both `M`
and `N` are attacker-controlled and unbounded; a compact input can be
crafted to burn CPU and flood log sinks, denying service to the host and
any co-tenants.

#### Patches

Fixed in **0.33.0**. `cb_padding_box` now reads border widths directly
from `node.final_layout.border` (Taffy's already-computed layout metrics),
so the containing-block walk never re-processes ancestor style. Behaviour
is otherwise preserved.

#### Workarounds

Upgrade to 0.33.0 or later. If upgrading is not immediately possible,
validate or constrain untrusted CSS before passing HTML to fulgur — in
particular reject or sanitise long `box-shadow` lists on the `<body>` /
positioned ancestors combined with rules that assign `position: absolute`
to `::before` / `::after` on many elements.

#### Attack Vector rationale

`fulgur` performs no network I/O of its own; it renders HTML/CSS handed
to it by the embedding application. This advisory scores the crate
independent of any specific adopting program, so per the CVSS v3.1 User
Guide §3.7 (scoring library vulnerabilities related to incoming data) the
Attack Vector is assessed as **Network** for the reasonable worst-case
deployment — a network-facing service that renders untrusted,
attacker-supplied HTML without user interaction. A concrete system that
receives the HTML in one component and passes it to fulgur in a separate
component may assess a lower environmental Attack Vector (Local, per
§3.10).

#### Related

- Fix PR: https://github.com/fulgur-rs/fulgur/pull/602
- Fixed in release: https://github.com/fulgur-rs/fulgur/releases/tag/v0.33.0

## References

- WEB: <https://github.com/fulgur-rs/fulgur/security/advisories/GHSA-v8x5-rchq-jr47>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-68540>
- WEB: <https://github.com/fulgur-rs/fulgur/pull/602>
- WEB: <https://github.com/fulgur-rs/fulgur/commit/0b29bc50391e6911eb13710f41eef56f6aae43cb>
- WEB: <https://github.com/fulgur-rs/fulgur/commit/8fabbca271313c56ef48f1d20d0040e1cf130de5>
- PACKAGE: <https://github.com/fulgur-rs/fulgur>
- WEB: <https://github.com/fulgur-rs/fulgur/releases/tag/v0.33.0>
