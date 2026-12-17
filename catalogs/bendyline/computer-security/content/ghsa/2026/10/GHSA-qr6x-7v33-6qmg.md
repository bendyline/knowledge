---
id: "ghsa-qr6x-7v33-6qmg"
title: "GHSA-qr6x-7v33-6qmg: Rembg: Unauthenticated SAM model injection permits local-file disclosure through malicious ONNX graphs"
aliases:
  - "GHSA-qr6x-7v33-6qmg"
  - "CVE-2026-115924"
order: 79738972
ghsa:
  id: "GHSA-qr6x-7v33-6qmg"
  severity: "HIGH"
  published: "2026-10-27T14:45:36Z"
  modified: "2026-10-27T14:45:36Z"
  ecosystems:
    - "PyPI"
  packages:
    - "rembg"
  cwes:
    - "CWE-22"
---

# GHSA-qr6x-7v33-6qmg: Rembg: Unauthenticated SAM model injection permits local-file disclosure through malicious ONNX graphs

| Field | Value |
| --- | --- |
| Advisory | GHSA-qr6x-7v33-6qmg |
| Aliases | CVE-2026-115924 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:L/A:L` |
| Weaknesses | [CWE-22](https://cwe.mitre.org/data/definitions/22.html) |
| Published | 2026-10-27T14:45:36Z |
| Modified | 2026-10-27T14:45:36Z |
| Reviewed by GitHub | 2026-10-27T14:45:36Z |
| Published by NVD | 2026-10-26T20:17:52Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | rembg | introduced 0, fixed 2.0.82 |  |

## Details

The public `/api/remove` endpoint uses attacker-controlled `extras.sam_model` in both SAM filenames and GitHub download URLs. Path traversal plus a URL fragment lets an unauthenticated attacker place malicious ONNX models beside a target file. The models read the file as ONNX external data and encode its bytes into the returned PNG.

 This issue affects SAM's `sam_model` in 2.0.81 and returns complete file contents.


image

 *Screenshot 1 — First unauthenticated request primes the path and returns HTTP 500.*


##### Technical details

`rembg/commands/s_command.py:188-223,384-397` accepts public `extras` JSON and passes it to `new_session()`. `rembg/sessions/sam.py:313-355` inserts `sam_model` into encoder/decoder filenames and fixed GitHub URLs, then invokes `pooch.retrieve()` without a pinned hash.

Requests removes the URL `#fragment`; the local POSIX path retains it. Pooch creates attacker-selected parent directories without enforcing cache containment. The first request creates the path tree and returns HTTP 500. The identical second request downloads the attacker asset twice and stores it as both SAM models beside the target.

The graph uses a relative external tensor to read the target and maps every byte to mask pixels. rembg returns the mask as a PNG, which the attacker decodes back into the original bytes.


image

 *Screenshot 2 — The identical second request returns HTTP 200 with an encoded PNG.*
  
image


##### Proof of concept

The attached loopback-only PoC produced:

```text
VULNERABLE: unauthenticated SAM model injection disclosed the synthetic /flag
first-http=500 second-http=200
decoded-value=REMBG_AUDIT_SYNTHETIC_FLAG_2026_08_28
```

The `/etc/passwd` variant produced:

```text
VULNERABLE: disclosed /etc/passwd (839 bytes)
root:x:0:0:root:/root:/bin/bash
daemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin
...
nobody:x:65534:65534:nobody:/nonexistent:/usr/sbin/nologin
```

The decoded contents matched `/etc/passwd` inside the owned container. Testing used a local TLS stand-in for GitHub; no public target was contacted.


image

 *Screenshot 3 — The decoder reconstructs all 839 bytes of `/etc/passwd`.*

##### Impact

An unauthenticated attacker can execute arbitrary ONNX computation and disclose complete files that rembg can reach under the required filesystem permissions. The supplied root-running container exposed both `/flag` and `/etc/passwd`.

##### Remediation

Allow only fixed SAM identifiers mapped server-side to fixed filenames, URLs, and pinned hashes. Reject path and URL syntax; canonicalize destinations and enforce cache containment before creating directories. Run the container as a non-root user with a read-only root filesystem.

[decode_samfragment_png.py](https://github.com/user-attachments/files/31601255/decode_samfragment_png.py)
[samfragment_04.py](https://github.com/user-attachments/files/31601256/samfragment_04.py)
[samfragment_etc_passwd_lab.py](https://github.com/user-attachments/files/31601258/samfragment_etc_passwd_lab.py)

## References

- WEB: <https://github.com/danielgatis/rembg/security/advisories/GHSA-qr6x-7v33-6qmg>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-115924>
- WEB: <https://github.com/danielgatis/rembg/commit/b2758c6b39bb2b02df90a03128110339476984d3>
- PACKAGE: <https://github.com/danielgatis/rembg>
- WEB: <https://github.com/danielgatis/rembg/releases/tag/v2.0.82>
