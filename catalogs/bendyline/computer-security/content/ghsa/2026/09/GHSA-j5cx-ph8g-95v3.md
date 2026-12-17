---
id: "ghsa-j5cx-ph8g-95v3"
title: "GHSA-j5cx-ph8g-95v3: Fulgur: Unbounded page slicing from attacker-controlled CSS height causes denial of service"
aliases:
  - "GHSA-j5cx-ph8g-95v3"
  - "CVE-2026-68523"
order: 79739082
ghsa:
  id: "GHSA-j5cx-ph8g-95v3"
  severity: "HIGH"
  published: "2026-09-17T18:48:55Z"
  modified: "2026-09-17T18:48:55Z"
  ecosystems:
    - "crates.io"
  packages:
    - "fulgur"
  cwes:
    - "CWE-400"
    - "CWE-835"
---

# GHSA-j5cx-ph8g-95v3: Fulgur: Unbounded page slicing from attacker-controlled CSS height causes denial of service

| Field | Value |
| --- | --- |
| Advisory | GHSA-j5cx-ph8g-95v3 |
| Aliases | CVE-2026-68523 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-835](https://cwe.mitre.org/data/definitions/835.html) |
| Published | 2026-09-17T18:48:55Z |
| Modified | 2026-09-17T18:48:55Z |
| Reviewed by GitHub | 2026-09-17T18:48:55Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| crates.io | fulgur | introduced 0, fixed 0.19.0 |  |

## Details

`fulgur` converts untrusted HTML/CSS into PDF, commonly on a server that
processes input supplied by many tenants. In versions prior to 0.19.0, a
body-direct child whose CSS-resolved height greatly exceeds the page height was
sliced into one fragment per page with **no upper bound**.

The height is taken directly from attacker-controlled HTML/CSS (`height`, `vh`
units), so a few bytes such as:

```html
<div style="height:99999999px"></div>
```

forced on the order of 125,000 page fragments. The pagination code then
allocates `vec![Vec::new(); page_count]` and runs a per-page render loop,
resulting in CPU and memory exhaustion. A non-finite height (one that resolves
to `+inf`) additionally made the slicing loop's `remaining -= last_slice_h`
decrement never terminate, causing an infinite loop.

An attacker able to submit HTML/CSS to a fulgur-based conversion service can
trigger this with a trivially small payload, denying service to the host and
any co-tenants.

#### Patches

Fixed in **0.19.0**. A `MAX_PAGES` cap bounds the slice loop — halting it even
for a `+inf` height — and non-finite layout heights are sanitized so they can no
longer drive the loop.

#### Workarounds

Upgrade to 0.19.0 or later. If upgrading is not immediately possible, validate
or constrain untrusted CSS (in particular `height` / `vh` on body-level
elements) before passing HTML to fulgur.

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

- Fix: https://github.com/fulgur-rs/fulgur/pull/501

## References

- WEB: <https://github.com/fulgur-rs/fulgur/security/advisories/GHSA-j5cx-ph8g-95v3>
- WEB: <https://github.com/fulgur-rs/fulgur/pull/501>
- PACKAGE: <https://github.com/fulgur-rs/fulgur>
- WEB: <https://rustsec.org/advisories/RUSTSEC-2026-0200.html>
