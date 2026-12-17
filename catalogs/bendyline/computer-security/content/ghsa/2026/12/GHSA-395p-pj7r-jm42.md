---
id: "ghsa-395p-pj7r-jm42"
title: "GHSA-395p-pj7r-jm42: Fulgur is vulnerable to denial of service via unbounded CSS counters() expansion"
aliases:
  - "GHSA-395p-pj7r-jm42"
  - "CVE-2026-68538"
order: 79738795
ghsa:
  id: "GHSA-395p-pj7r-jm42"
  severity: "HIGH"
  published: "2026-12-04T21:13:48Z"
  modified: "2026-12-04T21:13:48Z"
  ecosystems:
    - "crates.io"
  packages:
    - "fulgur"
  cwes:
    - "CWE-400"
---

# GHSA-395p-pj7r-jm42: Fulgur is vulnerable to denial of service via unbounded CSS counters() expansion

| Field | Value |
| --- | --- |
| Advisory | GHSA-395p-pj7r-jm42 |
| Aliases | CVE-2026-68538 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html) |
| Published | 2026-12-04T21:13:48Z |
| Modified | 2026-12-04T21:13:48Z |
| Reviewed by GitHub | 2026-12-04T21:13:48Z |
| Published by NVD | 2026-11-11T22:17:30Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| crates.io | fulgur | introduced 0.15.0, fixed 0.27.0 |  |

## Details

`fulgur` converts untrusted HTML/CSS into PDF, commonly on a server that processes input supplied by many tenants. In versions from 0.15.0 up to (but not including) the patched release, resolving the CSS `counters(name, sep)` function in generated content was bounded neither in the size of a single expansion nor in the aggregate work across an element tree.

A CSS counter chain grows by one entry per `counter-reset`, and per CSS Lists 3 §4.4 a reset is scoped to the originating element, its descendants, and its following siblings — so among N sibling elements the i-th element's active chain has about `i` entries. `counters(name, sep)` joins that chain with an attacker-controlled separator string, and each matching element emits its own resolved copy. A document such as:

```html
<style>
  div { counter-reset: x }
  div::before { content: counters(x, "……long separator……") }
</style>
<div></div>  <!-- repeated many times -->
```

therefore expands to roughly `separator_len × N² / 2` bytes of generated content from a few kilobytes of input — a super-linear amplification. The same `counters()` resolution feeds three sinks: the generated CSS injected for `::before` / `::after`, the PDF outline built from `bookmark-label`, and the per-node counter-state snapshots retained during resolution (the last is an O(N²) **memory** sink even when it produces no visible output). An attacker able to submit HTML/CSS to a fulgur-based conversion service can trigger CPU and memory exhaustion with a trivially small payload, denying service to the host and any co-tenants.

#### Patches

Fixed in **0.27.0**. Each single `counters()` expansion is capped
(`MAX_COUNTER_CHAIN_BYTES`), and the aggregate of each sink — the generated CSS
(`MAX_GENERATED_CSS_BYTES`), the outline labels (`MAX_OUTLINE_LABEL_BYTES`), and
the retained per-node counter snapshots (`MAX_COUNTER_SNAPSHOT_ENTRIES`) — is
separately bounded, so a crafted document can no longer amplify a small input                                 into unbounded output or memory. The caps are far above any realistic document.

#### Workarounds

Upgrade to 0.27.0 or later. If upgrading is not immediately possible, validate or constrain untrusted CSS (in particular `counter-reset` on many sibling elements combined with a long `counters()` separator) before passing HTML to fulgur.

#### Attack Vector rationale

`fulgur` performs no network I/O of its own; it renders HTML/CSS handed to it by the embedding application. This advisory scores the crate independent of any specific adopting program, so per the CVSS v3.1 User Guide §3.7 (scoring library vulnerabilities related to incoming data) the Attack Vector is assessed as **Network** for the reasonable worst-case deployment — a network-facing service that renders untrusted, attacker-supplied HTML without user interaction. A concrete system that receives the HTML in one component and passes it to fulgur in a separate component may assess a lower environmental Attack Vector (Local, per §3.10).

#### Resources

- Fixed in release: https://github.com/fulgur-rs/fulgur/releases/tag/v0.27.0

## References

- WEB: <https://github.com/fulgur-rs/fulgur/security/advisories/GHSA-395p-pj7r-jm42>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-68538>
- WEB: <https://github.com/fulgur-rs/fulgur/commit/ebc75691ad368f1c1a211543313b04da2af466d6>
- PACKAGE: <https://github.com/fulgur-rs/fulgur>
- WEB: <https://github.com/fulgur-rs/fulgur/releases/tag/v0.27.0>
