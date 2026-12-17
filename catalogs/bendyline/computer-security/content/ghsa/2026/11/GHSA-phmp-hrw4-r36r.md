---
id: "ghsa-phmp-hrw4-r36r"
title: "GHSA-phmp-hrw4-r36r: Mistune: Quadratic-time DoS in parse_link_href via unbounded parenthesis scan on empty-label links"
aliases:
  - "GHSA-phmp-hrw4-r36r"
  - "CVE-2026-97698"
order: 79738880
ghsa:
  id: "GHSA-phmp-hrw4-r36r"
  severity: "HIGH"
  published: "2026-11-19T22:44:42Z"
  modified: "2026-11-19T22:44:42Z"
  ecosystems:
    - "PyPI"
  packages:
    - "mistune"
  cwes:
    - "CWE-400"
    - "CWE-407"
---

# GHSA-phmp-hrw4-r36r: Mistune: Quadratic-time DoS in parse_link_href via unbounded parenthesis scan on empty-label links

| Field | Value |
| --- | --- |
| Advisory | GHSA-phmp-hrw4-r36r |
| Aliases | CVE-2026-97698 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-407](https://cwe.mitre.org/data/definitions/407.html) |
| Published | 2026-11-19T22:44:42Z |
| Modified | 2026-11-19T22:44:42Z |
| Reviewed by GitHub | 2026-11-19T22:44:42Z |
| Published by NVD | 2026-11-17T20:18:00Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | mistune | introduced 0, fixed 3.3.4 |  |

## Details

#### Resolution

**Fixed in Mistune 3.3.4.** Upgrade to 3.3.4 or later.

- Affected versions: `< 3.3.4`
- First patched version: `3.3.4`
- Fix: https://github.com/lepture/mistune/compare/v3.3.3...v3.3.4

The reported payload was reproduced against the 3.3.3 release tag and verified to scale approximately linearly against the 3.3.4 release tag.

#### Original report

The following report describes the issue before the fix.

#### Summary
`parse_link_href` in mistune performs an unbounded parenthesis-balancing scan that runs to end-of-document on each unmatched `(`. Because the empty label `[]` bypasses the `no_close_bracket_before` high-water-mark guard, a single small document of the form `"[](" * N` causes O(N) openers to each drive an O(N) scan, producing O(N²) CPU on the **default** `mistune.html()` renderer with no plugins.

#### Root Cause
`parse_link` matches the empty label `[]` (`parse_link_label("[](",1)` returns `('', 2)`), so it reaches the `(` branch and calls `parse_link_href`. That function's scan loop (helpers.py:143-159) advances past characters and increments `level` on each `(`, never finding an unescaped `)` at `level==0`, so it runs to EOF and returns `None`. The cursor then advances only ~2 chars to the next `[](`. The `no_close_bracket_before` high-water mark that keeps the balanced-bracket link path linear is never entered because the empty label matches before that branch; `_mark_no_link_before` only advances past the 2-char label, not the href region.

#### Impact
A single unauthenticated request rendering untrusted markdown pins a worker at 100% CPU for tens of seconds. Measured on default `mistune.html`, no plugins: 6KB->0.80s, 12KB->3.15s, 24KB->12.5s, 48KB->49.8s (2x input -> ~3.9x time, clean O(n²)). This is the most severe of the mistune quadratic-DoS findings.

#### Proof of Concept
```python
import mistune
md = mistune.create_markdown()   # default HTML renderer, no plugins
md("[](" * 16000)                # ~48KB input stalls a worker ~50s
```

#### Attack Chain
1. Entry: rendered markdown body -> `"[](" * N` (3 bytes/unit, no plugins). Guard: none on input size (grep of markdown.py/core.py = no size/time cap). Bypass proof: no global guard exists.
2. Check: `parse_link` guards at inline_parser.py:141 (`no_link_before`), :150 (`no_close_bracket_before`). Guard: high-water marks that linearize balanced-bracket links. Bypass proof: empty label matches (label != None) so the :150 branch is skipped entirely; `no_link_before` only crawls +2/opener because `parse_link_label` returns `('',2)`.
3. Processing: `parse_link_href` (helpers.py:143) scans to EOF per `(` (unbalanced parens), returns `None`.
4. Sink: O(N) openers x O(N) scan each -> O(N²) CPU.
5. Impact: single ~48KB request stalls a worker ~50s (single-threaded); ~200KB approx minutes.

#### Bypass Evidence
- `parse_link_label("[](",1)` returns `('', 2)` — the empty label matches, so the balanced-bracket branch owning `no_close_bracket_before` is never entered.
- `git log -S "if c == \"(\":" -- helpers.py` returns only refactor `5de41fb`; `parse_link_href` has NEVER received a DoS fix (all helpers.py DoS fixes targeted `parse_link_text`).
- Empirical: the `[`*n unbalanced-bracket payload is LINEAR on HEAD (0.03->0.12s) while `[](`*n is O(n²) (3.99x per 2x) — proving the fix does not cover this branch.

#### Affected Versions
`<= 3.3.3` (present on latest release tag v3.3.3 and HEAD `719107f`; no fix on HEAD).

#### Suggested Fix
Add a high-water mark for `parse_link_href` failed scans (mirroring `no_link_before`/`no_close_bracket_before`), or bound the parenthesis scan to a maximum length, so repeated failed href scans cannot each traverse the remaining document.

---
Reported by **zx (Jace)** — GitHub: @manus-use

## References

- WEB: <https://github.com/lepture/mistune/security/advisories/GHSA-phmp-hrw4-r36r>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-97698>
- WEB: <https://github.com/lepture/mistune/commit/b4dd3284e52ec741ed9a227db29ade9017828e90>
- PACKAGE: <https://github.com/lepture/mistune>
- WEB: <https://github.com/lepture/mistune/releases/tag/v3.3.4>
