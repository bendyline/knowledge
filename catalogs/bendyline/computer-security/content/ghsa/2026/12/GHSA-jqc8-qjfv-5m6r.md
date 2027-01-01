---
id: "ghsa-jqc8-qjfv-5m6r"
title: "GHSA-jqc8-qjfv-5m6r: numcodecs: Arbitrary code execution when decoding data with the Pickle codec"
aliases:
  - "GHSA-jqc8-qjfv-5m6r"
  - "CVE-2026-149205"
order: 79738778
ghsa:
  id: "GHSA-jqc8-qjfv-5m6r"
  severity: "HIGH"
  published: "2026-12-21T22:57:01Z"
  modified: "2026-12-21T22:57:02Z"
  ecosystems:
    - "PyPI"
  packages:
    - "numcodecs"
  cwes:
    - "CWE-502"
---

# GHSA-jqc8-qjfv-5m6r: numcodecs: Arbitrary code execution when decoding data with the Pickle codec

| Field | Value |
| --- | --- |
| Advisory | GHSA-jqc8-qjfv-5m6r |
| Aliases | CVE-2026-149205 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-502](https://cwe.mitre.org/data/definitions/502.html) |
| Published | 2026-12-21T22:57:01Z |
| Modified | 2026-12-21T22:57:02Z |
| Reviewed by GitHub | 2026-12-21T22:57:01Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | numcodecs | introduced 0.17.0, fixed 0.17.1 |  |
| PyPI | numcodecs | introduced 0.16.0, fixed 0.16.6 |  |
| PyPI | numcodecs | introduced 0.1.0, fixed 0.15.2 |  |

## Details

##### Summary

The `numcodecs.pickles.Pickle` codec decodes data by calling `pickle.loads` on
the input buffer. Deserializing untrusted pickle data can execute arbitrary code
during decoding. Because the `Pickle` codec is registered by default and is
selected from the codec id stored in array metadata, a maliciously crafted
array can cause arbitrary code execution in the reading process the moment a
chunk is read — the victim never has to choose the codec or call `pickle`
themselves.

##### Details

`numcodecs` codecs are looked up by a string id. `get_codec({"id": "pickle"})`
resolves to the `Pickle` class, which is registered at import time. Array
containers such as Zarr v2 store the codec id and its configuration in the
array's metadata (`.zarray` `compressor` / `filters` fields). When a chunk is
read, the library instantiates the codec named in that metadata and calls its
`decode` method on the chunk bytes.

For the `Pickle` codec, `decode` runs `pickle.loads` on those bytes. The Python
`pickle` format is not a safe data format: a pickle stream can instruct the
interpreter to import modules and invoke callables during loading (see the
security warning in the standard library `pickle` documentation). The vulnerable
operation is the decode path, `numcodecs.pickles.Pickle.decode` →
`pickle.loads(buf)`. `encode` is not affected.

The codec id that selects `Pickle`, and the chunk bytes fed to it, both come from
the array being read. Selecting the dangerous codec is therefore entirely under
the attacker's control via the stored metadata; no call to `pickle` or to the
`Pickle` codec appears in the victim's own code.

##### Proof of concept

The following demonstrates that decoding attacker-controlled bytes invokes a
callable chosen by those bytes. It uses a harmless, observable side effect (a
module-level flag) in place of any real payload; a `__reduce__` method can name
any importable callable, which is the root of the issue.

```python
import pickle
import numcodecs

executed = {"ran": False}

def _mark():
    # stands in for an attacker-chosen callable
    executed["ran"] = True

class Evil:
    def __reduce__(self):
        return (_mark, ())

# Attacker produces bytes; victim's library decodes them.
malicious_bytes = pickle.dumps(Evil())
numcodecs.Pickle().decode(malicious_bytes)

assert executed["ran"] is True  # the callable ran during decode
```
In a realistic attack the victim never calls `Pickle` directly. Instead the
codec id travels in array metadata (e.g. a Zarr v2 `.zarray` `compressor` or
`filters` entry set to `{"id": "pickle"}`), and the malicious bytes are stored as
an ordinary chunk. Reading any such chunk resolves the `pickle` id via
`get_codec` and runs `Pickle.decode` on the attacker's bytes, so simply opening
and reading the array triggers execution.

##### Impact

An attacker who can influence the bytes or metadata that a victim reads — for
example by publishing a dataset, sharing a file, or serving array data over a
network — can achieve arbitrary code execution in the victim's process, with the
victim's privileges. The victim only needs to read the array with a stack that
uses `numcodecs` for decoding (for example Zarr v2).

This affects `numcodecs` installed from any source, including conda-forge; the
"Affected products" versions above use the pip ecosystem because that is what
GitHub records, but the same version ranges apply to the conda-forge package.

## References

- WEB: <https://github.com/zarr-developers/numcodecs/security/advisories/GHSA-jqc8-qjfv-5m6r>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-149205>
- WEB: <https://github.com/zarr-developers/numcodecs/commit/40c29ef2a886f74df10a5debe5db868c11432f4d>
- WEB: <https://github.com/zarr-developers/numcodecs/commit/54fc2744c5d08adcb1f987204d690d41dfc48785>
- WEB: <https://github.com/zarr-developers/numcodecs/commit/c00099581671a7bb5b8d7db6a90ade4d02212891>
- PACKAGE: <https://github.com/zarr-developers/numcodecs>
- WEB: <https://github.com/zarr-developers/numcodecs/blob/v0.17.0/src/numcodecs/__init__.py#L92-L94>
- WEB: <https://github.com/zarr-developers/numcodecs/blob/v0.17.0/src/numcodecs/pickles.py#L41-L43>
- WEB: <https://github.com/zarr-developers/numcodecs/releases/tag/v0.15.2>
- WEB: <https://github.com/zarr-developers/numcodecs/releases/tag/v0.16.6>
- WEB: <https://github.com/zarr-developers/numcodecs/releases/tag/v0.17.1>
- WEB: <https://www.vulncheck.com/advisories/numcodecs-0.1.0-before-0.15.2-0.16.0-before-0.16.6-and-0.17.0-before-0.17.1-rce-via-pickle-codec>
