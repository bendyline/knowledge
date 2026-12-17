---
id: "ghsa-4vh2-39rq-rq8j"
title: "GHSA-4vh2-39rq-rq8j: Vikunja: Unbounded image decode on avatar and project-background uploads enables decode/resize amplification"
aliases:
  - "GHSA-4vh2-39rq-rq8j"
  - "CVE-2026-91971"
order: 79738990
ghsa:
  id: "GHSA-4vh2-39rq-rq8j"
  severity: "HIGH"
  published: "2026-10-09T20:52:15Z"
  modified: "2026-10-09T20:52:16Z"
  ecosystems:
    - "Go"
  packages:
    - "code.vikunja.io/api"
  cwes:
    - "CWE-400"
---

# GHSA-4vh2-39rq-rq8j: Vikunja: Unbounded image decode on avatar and project-background uploads enables decode/resize amplification

| Field | Value |
| --- | --- |
| Advisory | GHSA-4vh2-39rq-rq8j |
| Aliases | CVE-2026-91971 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html) |
| Published | 2026-10-09T20:52:15Z |
| Modified | 2026-10-09T20:52:16Z |
| Reviewed by GitHub | 2026-10-09T20:52:15Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | code.vikunja.io/api | introduced 0, fixed 2.6.0 | \<= 2.5.0 |

## Details

##### Summary
The 50-megapixel decode guard exists only on the task-attachment preview path. Avatar and project-background uploads decode uploaded images with no pixel cap. Worse, the avatar resize fixes the output height at 1024 and derives the width from the aspect ratio, so a tiny extreme-aspect-ratio PNG expands to an enormous output image — an input-side pixel cap would not catch it.

##### Details
The only `maxPixels` check (50MP) is in `TaskAttachment.GetPreview` (`pkg/models/task_attachment.go` ~lines 332-338). No such check guards:
- avatar upload: `pkg/modules/avatar/upload/upload.go` (~lines 82, 137, 141)
- project background: `pkg/modules/background/handler/background.go` (~lines 174, 269, 289)

`imaging.Resize(img, 0, 1024, imaging.Lanczos)` (upload.go ~line 141) fixes height=1024 and derives width from the aspect ratio: a 20000x10 input yields a ~2,048,000 x 1024 output (~2.1 billion pixels), so a few-hundred-byte file drives huge CPU and memory.

##### PoC (verified at runtime against v2.5.0)
```
PUT /api/v1/user/settings/avatar/upload   avatar=8000x8000 PNG (64MP, 192KB) -> 200 (accepted; exceeds the 50MP attachment cap)
PUT /api/v1/user/settings/avatar/upload   avatar=20000x10 PNG (681 bytes)    -> 200 after ~19.6s of server processing
```
Contrast (guard present): uploading the 64MP PNG as a task attachment and requesting its preview returns in ~1ms without decoding — `GetPreview` rejects it via `maxPixels` and falls back to the raw file.

##### Impact
A small crafted upload drives disproportionate CPU and memory on the avatar and background paths. Repeated or concurrent requests can exhaust server resources. Amplification comes from both the missing input pixel cap and the height-fixed resize, so an input-side cap alone is insufficient.

##### Fix
Apply a pixel-dimension cap (as on the attachment path) to the avatar and background decode paths, and bound the resize output dimensions (cap width as well as height).

## References

- WEB: <https://github.com/go-vikunja/vikunja/security/advisories/GHSA-4vh2-39rq-rq8j>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-91971>
- WEB: <https://github.com/go-vikunja/vikunja/pull/3688>
- PACKAGE: <https://github.com/go-vikunja/vikunja>
- WEB: <https://github.com/go-vikunja/vikunja/releases/tag/v2.6.0>
- WEB: <https://www.vulncheck.com/advisories/vikunja-before-2.6.0-denial-of-service-via-avatar-upload>
