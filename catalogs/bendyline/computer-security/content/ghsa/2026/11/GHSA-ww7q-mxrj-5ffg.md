---
id: "ghsa-ww7q-mxrj-5ffg"
title: "GHSA-ww7q-mxrj-5ffg: Mistune: Quadratic-time DoS in inline image parsing (precedence_scan) bypasses not-is-image guards"
aliases:
  - "GHSA-ww7q-mxrj-5ffg"
  - "CVE-2026-97699"
order: 79738880
ghsa:
  id: "GHSA-ww7q-mxrj-5ffg"
  severity: "HIGH"
  published: "2026-11-19T22:44:00Z"
  modified: "2026-11-19T22:44:00Z"
  ecosystems:
    - "PyPI"
  packages:
    - "mistune"
  cwes:
    - "CWE-400"
    - "CWE-407"
---

# GHSA-ww7q-mxrj-5ffg: Mistune: Quadratic-time DoS in inline image parsing (precedence_scan) bypasses not-is-image guards

| Field | Value |
| --- | --- |
| Advisory | GHSA-ww7q-mxrj-5ffg |
| Aliases | CVE-2026-97699 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-407](https://cwe.mitre.org/data/definitions/407.html) |
| Published | 2026-11-19T22:44:00Z |
| Modified | 2026-11-19T22:44:00Z |
| Reviewed by GitHub | 2026-11-19T22:44:00Z |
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
mistune's inline image parsing reaches `precedence_scan` for `![` openers because the two guards that keep the link path linear are both gated behind `not is_image`. A small default-renderer document of the form `"![" * N + "x" + "]" * N` produces O(N²) CPU with no plugins.

#### Root Cause
For `![` openers, `is_image` is True, so both linearizing guards are skipped: `if not is_image and pos <= state.no_link_before` (inline_parser.py:141) and `has_nested_link = not is_image and _label_contains_link(...)` (:171). Execution reaches `precedence_scan` (:179) which runs `sc.search(state.src, mark_pos, end_pos)` over the whole image body — O(n) per outer opener, x O(n) openers -> O(n²). `max_image_depth` never fires because the failing scans never produce an image token (`image_depth` stays 0).

#### Impact
A single unauthenticated request pins a worker at 100% CPU. Measured on default `mistune.html`, no plugins: 6KB->0.28s, 12KB->1.07s, 24KB->4.20s, 48KB->15.8s (2x input -> ~3.8x time).

#### Proof of Concept
```python
import mistune
md = mistune.create_markdown()   # default, no plugins
md("![" * 16000 + "x" + "]" * 16000)
```

#### Attack Chain
1. Entry: rendered markdown -> `"!["*N + "x" + "]"*N` (no plugins). Guard: none on input size. Bypass proof: no global cap.
2. Check: `not is_image` guards at inline_parser.py:141 (`no_link_before`) and :171 (`_label_contains_link`). Guard: high-water mark + nested-link short-circuit. Bypass proof: `is_image` is True for `![`, so BOTH guards are gated out; `max_image_depth` (\:checked after) measured flat across all values because no image token is produced.
3. Processing: reaches `precedence_scan` (:179) -> `sc.search(state.src, mark_pos, end_pos)` over the full body per opener.
4. Sink: O(N) openers x O(N) scan -> O(N²) CPU.
5. Impact: 48KB -> ~16s single-threaded worker stall.

#### Bypass Evidence
- The LINK payload `"["*n+"x"+"]"*n` is LINEAR on HEAD (0.076s @ 16k, ~2x per 2x) because links get the `_label_contains_link` short-circuit; the IMAGE payload `"!["*n+"x"+"]"*n` is O(n²) (0.27->1.05->3.92s, ~3.8x). Same HEAD, only `is_image` differs — proves the guard asymmetry, not incidental input growth.
- `max_image_depth` set across 0..100 leaves runtime flat (no image token produced by failing scans).

#### Affected Versions
`<= 3.3.3` (present on latest release tag v3.3.3 and HEAD).

#### Suggested Fix
Generalize the `no_link_before` high-water mark (and/or the `_label_contains_link` short-circuit) to cover the image path, so failed `![` scans do not each re-traverse the document.

---
Reported by **zx (Jace)** — GitHub: @manus-use

## References

- WEB: <https://github.com/lepture/mistune/security/advisories/GHSA-ww7q-mxrj-5ffg>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-97699>
- WEB: <https://github.com/lepture/mistune/commit/b4dd3284e52ec741ed9a227db29ade9017828e90>
- PACKAGE: <https://github.com/lepture/mistune>
- WEB: <https://github.com/lepture/mistune/releases/tag/v3.3.4>
