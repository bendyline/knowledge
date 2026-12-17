---
id: "ghsa-4rf6-qx84-q9fv"
title: "GHSA-4rf6-qx84-q9fv: Fulgur: Non-painting replaced elements amplify to thousands of blank PDF pages (denial of service)"
aliases:
  - "GHSA-4rf6-qx84-q9fv"
  - "CVE-2026-68537"
order: 79739082
ghsa:
  id: "GHSA-4rf6-qx84-q9fv"
  severity: "HIGH"
  published: "2026-09-17T18:49:15Z"
  modified: "2026-09-17T18:49:15Z"
  ecosystems:
    - "crates.io"
  packages:
    - "fulgur"
  cwes:
    - "CWE-400"
---

# GHSA-4rf6-qx84-q9fv: Fulgur: Non-painting replaced elements amplify to thousands of blank PDF pages (denial of service)

| Field | Value |
| --- | --- |
| Advisory | GHSA-4rf6-qx84-q9fv |
| Aliases | CVE-2026-68537 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html) |
| Published | 2026-09-17T18:49:15Z |
| Modified | 2026-09-17T18:49:15Z |
| Reviewed by GitHub | 2026-09-17T18:49:15Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| crates.io | fulgur | introduced 0, fixed 0.26.0 |  |

## Details

`fulgur` converts untrusted HTML/CSS into PDF, commonly on a server that
processes input supplied by many tenants. In versions prior to 0.26.0, a
childless box that resolves to a pathologically tall height was amplified into
thousands of blank PDF pages, even when it produces no visible output.

The childless-collapse defense that would normally collapse such a box was gated
by a tag-only "replaced content" check, so any **non-painting replaced element**
bypassed it, including:

- an unresolved `src` (the common offline-first case),
- a `visibility:hidden` image,
- an undecodable image format, and
- an empty `<svg>`.

A trailing-sibling variant of the same gap was also open. A few bytes of HTML
therefore amplified into roughly `MAX_PAGES` (10,000) blank pages; the renderer
allocates and runs a per-page loop over them, producing CPU and memory
exhaustion. An attacker able to submit HTML to a fulgur-based conversion service
can trigger this with a trivially small payload, denying service to the host and
any co-tenants.

#### Patches

Fixed in **0.26.0** (PR #575). The tag-only gate was removed so that any
pathologically tall childless box collapses regardless of whether it is a
replaced element, closing the missing-`src`, `visibility:hidden`,
undecodable-format, and empty-`<svg>` vectors at once, along with the
trailing-sibling variant.

#### Workarounds

Upgrade to 0.26.0 or later. If upgrading is not immediately possible, validate
or constrain untrusted CSS (in particular very large `height` / `vh` on
elements) before passing HTML to fulgur.

#### Related

Versions prior to 0.19.0 additionally lacked any page-count cap, allowing an
unbounded (rather than 10,000-page) variant of this amplification and a
non-terminating loop on non-finite heights. That earlier variant is tracked
separately as GHSA-j5cx-ph8g-95v3.

#### Attack Vector rationale

`fulgur` performs no network I/O of its own; it renders HTML/CSS handed to it by
the embedding application. This advisory scores the crate independent of any
specific adopting program, so per the CVSS v3.1 User Guide §3.7 (scoring library
vulnerabilities related to incoming data) the Attack Vector is assessed as
**Network** for the reasonable worst-case deployment — a network-facing service
that renders untrusted, attacker-supplied HTML without user interaction. A
concrete system that receives the HTML in one component and passes it to fulgur
in a separate component may assess a lower environmental Attack Vector (Local,
per §3.10).

#### References

- Fix: https://github.com/fulgur-rs/fulgur/pull/575

## References

- WEB: <https://github.com/fulgur-rs/fulgur/security/advisories/GHSA-4rf6-qx84-q9fv>
- WEB: <https://github.com/fulgur-rs/fulgur/pull/575>
- PACKAGE: <https://github.com/fulgur-rs/fulgur>
- WEB: <https://rustsec.org/advisories/RUSTSEC-2026-0201.html>
