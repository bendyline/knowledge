---
id: "ghsa-r7wg-f7r2-8wf7"
title: "GHSA-r7wg-f7r2-8wf7: Axon: Download of Code Without Integrity Check in axon-mcp"
aliases:
  - "GHSA-r7wg-f7r2-8wf7"
  - "CVE-2026-76818"
order: 79738880
ghsa:
  id: "GHSA-r7wg-f7r2-8wf7"
  severity: "HIGH"
  published: "2026-11-19T20:34:53Z"
  modified: "2026-11-19T20:34:53Z"
  ecosystems:
    - "PyPI"
  packages:
    - "axon-mcp"
  cwes:
    - "CWE-494"
---

# GHSA-r7wg-f7r2-8wf7: Axon: Download of Code Without Integrity Check in axon-mcp

| Field | Value |
| --- | --- |
| Advisory | GHSA-r7wg-f7r2-8wf7 |
| Aliases | CVE-2026-76818 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:R/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-494](https://cwe.mitre.org/data/definitions/494.html) |
| Published | 2026-11-19T20:34:53Z |
| Modified | 2026-11-19T20:34:53Z |
| Reviewed by GitHub | 2026-11-19T20:34:53Z |
| Published by NVD | 2026-11-18T22:17:24Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | axon-mcp | introduced 0, last_affected 0.1.0 |  |

## Details

##### Summary
axon rtk-install downloads a pre-built rtkx binary from GitHub releases and executes it via subprocess.run() on every text-compression call, without verifying its integrity — no checksum, signature, or attestation check anywhere in the download/install path. If the release pipeline or a maintainer token for sammyjdev/rtkx were ever compromised, every axon user who installs or auto-bootstraps rtkx would silently download and execute an unverified binary with the same privileges as the axon process.

##### Details
The download path lives in src/axon/context/rtk_bootstrap.py:

- _http_download() fetches the release archive over HTTPS via urllib.request.urlopen() and writes the raw response bytes to disk — no hash comparison against any published value.
- _extract_binary() unpacks the archive (zip/tar.gz) and sets the executable bit (out.chmod(... S_IXUSR | S_IXGRP | S_IXOTH)), again with no verification step.
- There is no reference to checksum, sha256, verify, signature, gpg, cosign, or sigstore anywhere in this file.

The binary is not dead code — it's on the active execution path. src/axon/context/rtk.py::rtk_binary_path() resolves to the bootstrapped binary at ~/.axon/bin/rtkx, and compress_text_with_rtk() invokes it directly:

`
result = subprocess.run(
    [path, "read", str(tmp_path)],
    capture_output=True, text=True, timeout=timeout_seconds,
)`


##### PoC
This is a missing-control finding rather than an active exploit, so reproduction is by code audit rather than a live payload:

Clone sammyjdev/axon and open src/axon/context/rtk_bootstrap.py.
Confirm _http_download() and _extract_binary() perform no hash/signature check before chmod +x.
Trace the call chain: bootstrap_rtkx() → _http_download() → _extract_binary() → rtk_binary_path() (in rtk.py) → subprocess.run() in compress_text_with_rtk().
Optionally demonstrate impact safely: point download_url() / the download callable (already injectable per the module's own docstring, "the download step is injectable so the extraction logic is testable offline") at a local HTTP server serving an attacker-controlled archive, and confirm it gets extracted, chmod +x'd, and executed with no rejection.

##### Impact
Type: CWE-494 (Download of Code Without Integrity Check), 
leading to potential arbitrary code execution.
Who's affected: Any axon user who runs axon rtk-install or triggers auto-bootstrap, if sammyjdev/rtkx's release pipeline or a maintainer's release credentials are ever compromised. Not exploitable today without that precondition, but the missing control removes the last line of defense against a supply-chain compromise of the binary dependency.

## References

- WEB: <https://github.com/sammyjdev/axon/security/advisories/GHSA-r7wg-f7r2-8wf7>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-76818>
- WEB: <https://github.com/sammyjdev/rtkx/pull/2>
- WEB: <https://github.com/sammyjdev/rtkx/pull/3>
- WEB: <https://github.com/sammyjdev/axon/commit/398e47d5d2b1e1ba88c8d2bac90ac30811a9152b>
- WEB: <https://github.com/sammyjdev/axon/commit/c5863e616688c6c60b2716db9ce4b1b522213b8c>
- WEB: <https://github.com/sammyjdev/axon/commit/d2cc7bccd99c76ec06ac7f7f04d3b2f765c9e741>
- PACKAGE: <https://github.com/sammyjdev/axon>
