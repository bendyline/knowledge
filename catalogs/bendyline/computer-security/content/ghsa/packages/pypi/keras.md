---
id: "ghsa-package-pypi-keras"
title: "keras"
aliases:
  - "PyPI/keras"
  - "keras (PyPI)"
  - "pkg:pypi/keras"
ghsaPackage:
  ecosystem: "PyPI"
  name: "keras"
  advisories: 35
  moderate: 9
  high: 22
  low: 2
  critical: 2
  latest: "2026-08-10"
---

# keras

Security advisories reviewed by GitHub for the PyPI package keras: 35 advisories (2 critical, 22 high, 9 moderate, 2 low), most recently published 2026-08-10. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=keras>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-74m6-m3xx-3vmj](https://github.com/advisories/GHSA-74m6-m3xx-3vmj) (CVE-2026-12570) | MODERATE | Keras model loading is vulnerable to denial of service through HDF5 shape bombs | introduced 0, fixed 3.15.0 | 3.15.0 | 2026-08-10 |
| [GHSA-m8wh-29wm-52mv](https://github.com/advisories/GHSA-m8wh-29wm-52mv) (CVE-2026-9335) | MODERATE | Keras: HDF5 links can disclose local file contents | introduced 0, fixed 3.12.3 | 3.12.3 | 2026-08-02 |
| [GHSA-m8wh-29wm-52mv](https://github.com/advisories/GHSA-m8wh-29wm-52mv) (CVE-2026-9335) | MODERATE | Keras: HDF5 links can disclose local file contents | introduced 3.13.0, fixed 3.15.0 | 3.15.0 | 2026-08-02 |
| [GHSA-v2w2-w228-c444](https://github.com/advisories/GHSA-v2w2-w228-c444) (CVE-2026-12484) | HIGH | Keras: TorchModuleWrapper can deserialize unsafe PyTorch pickle data | introduced 0, fixed 3.12.3 | 3.12.3 | 2026-07-19 |
| [GHSA-v2w2-w228-c444](https://github.com/advisories/GHSA-v2w2-w228-c444) (CVE-2026-12484) | HIGH | Keras: TorchModuleWrapper can deserialize unsafe PyTorch pickle data | introduced 3.13.0, fixed 3.15.0 | 3.15.0 | 2026-07-19 |
| [GHSA-58hv-7753-xmfq](https://github.com/advisories/GHSA-58hv-7753-xmfq) (CVE-2026-12482) | LOW | Keras: tar extraction permits symlink-based path traversal | introduced 0, fixed 3.12.3 | 3.12.3 | 2026-07-14 |
| [GHSA-58hv-7753-xmfq](https://github.com/advisories/GHSA-58hv-7753-xmfq) (CVE-2026-12482) | LOW | Keras: tar extraction permits symlink-based path traversal | introduced 3.13.0, fixed 3.15.0 | 3.15.0 | 2026-07-14 |
| [GHSA-5gwj-m78q-7pq3](https://github.com/advisories/GHSA-5gwj-m78q-7pq3) (CVE-2026-12481) | HIGH | Keras: Lambda deserialization can bypass safe mode and execute code | introduced 0, fixed 3.12.3 | 3.12.3 | 2026-07-03 |
| [GHSA-5gwj-m78q-7pq3](https://github.com/advisories/GHSA-5gwj-m78q-7pq3) (CVE-2026-12481) | HIGH | Keras: Lambda deserialization can bypass safe mode and execute code | introduced 3.13.0, fixed 3.15.0 | 3.15.0 | 2026-07-03 |
| [GHSA-26c4-7vv6-867j](https://github.com/advisories/GHSA-26c4-7vv6-867j) (CVE-2026-12480) | MODERATE | Keras: HDF5 virtual datasets can disclose local files | introduced 0, fixed 3.12.3 | 3.12.3 | 2026-07-01 |
| [GHSA-26c4-7vv6-867j](https://github.com/advisories/GHSA-26c4-7vv6-867j) (CVE-2026-12480) | MODERATE | Keras: HDF5 virtual datasets can disclose local files | introduced 3.13.0, fixed 3.15.0 | 3.15.0 | 2026-07-01 |
| [GHSA-gh82-f9x8-5frx](https://github.com/advisories/GHSA-gh82-f9x8-5frx) (CVE-2026-12479) | MODERATE | Keras: DiskIOStore permits path traversal through crafted layer names | introduced 0, fixed 3.12.3 | 3.12.3 | 2026-06-22 |
| [GHSA-gh82-f9x8-5frx](https://github.com/advisories/GHSA-gh82-f9x8-5frx) (CVE-2026-12479) | MODERATE | Keras: DiskIOStore permits path traversal through crafted layer names | introduced 3.13.0, fixed 3.15.0 | 3.15.0 | 2026-06-22 |
| [GHSA-hqp4-2352-xf5r](https://github.com/advisories/GHSA-hqp4-2352-xf5r) (CVE-2026-11816) | HIGH | Keras archive extraction utilities allow path traversal and arbitrary file writes | introduced 0, fixed 3.14.0 | 3.14.0 | 2026-06-11 |
| [GHSA-mgx6-5cf9-rr43](https://github.com/advisories/GHSA-mgx6-5cf9-rr43) (CVE-2026-0897) | HIGH | Keras vulnerable to DoS via Malicious .keras Model (HDF5 Shape Bomb Causes Petabyte Allocation in KerasFileEditor) | introduced 3.0.0, fixed 3.12.1 | 3.12.1 | 2026-05-06 |
| [GHSA-mgx6-5cf9-rr43](https://github.com/advisories/GHSA-mgx6-5cf9-rr43) (CVE-2026-0897) | HIGH | Keras vulnerable to DoS via Malicious .keras Model (HDF5 Shape Bomb Causes Petabyte Allocation in KerasFileEditor) | introduced 3.13.0, fixed 3.13.2 | 3.13.2 | 2026-05-06 |
| [GHSA-4f3f-g24h-fr8m](https://github.com/advisories/GHSA-4f3f-g24h-fr8m) (CVE-2026-1462) | HIGH | Keras has an untrusted deserialization vulnerability | introduced 0, fixed 3.13.2 | 3.13.2 | 2026-04-13 |
| [GHSA-3m4q-jmj6-r34q](https://github.com/advisories/GHSA-3m4q-jmj6-r34q) (CVE-2026-1669) | HIGH | Keras has a Local File Disclosure via HDF5 External Storage During Keras Weight Loading | introduced 3.13.0, fixed 3.13.2 | 3.13.2 | 2026-02-18 |
| [GHSA-3m4q-jmj6-r34q](https://github.com/advisories/GHSA-3m4q-jmj6-r34q) (CVE-2026-1669) | HIGH | Keras has a Local File Disclosure via HDF5 External Storage During Keras Weight Loading | introduced 3.0.0, fixed 3.12.1 | 3.12.1 | 2026-02-18 |
| [GHSA-gfmx-qqqh-f38q](https://github.com/advisories/GHSA-gfmx-qqqh-f38q) (withdrawn) | HIGH | Duplicate Advisory: Keras vulnerable to arbitrary file read in the model loading mechanism (HDF5 integration) | introduced 3.0.0, last_affected 3.13.1 |  | 2026-02-12 |
| [GHSA-xfhx-r7ww-5995](https://github.com/advisories/GHSA-xfhx-r7ww-5995) (withdrawn) | HIGH | Duplicate Advisory: Google Keras Allocates Resources Without Limits or Throttling in the HDF5 weight loading component | introduced 3.0.0, fixed 3.12.1 | 3.12.1 | 2026-01-15 |
| [GHSA-xfhx-r7ww-5995](https://github.com/advisories/GHSA-xfhx-r7ww-5995) (withdrawn) | HIGH | Duplicate Advisory: Google Keras Allocates Resources Without Limits or Throttling in the HDF5 weight loading component | introduced 3.13.0, fixed 3.13.2 | 3.13.2 | 2026-01-15 |
| [GHSA-hjqc-jx6g-rwp9](https://github.com/advisories/GHSA-hjqc-jx6g-rwp9) (CVE-2025-12060) | HIGH | Keras Directory Traversal Vulnerability | introduced 0, fixed 3.12.0 | 3.12.0 | 2025-12-02 |
| [GHSA-28jp-44vh-q42h](https://github.com/advisories/GHSA-28jp-44vh-q42h) (withdrawn) | HIGH | Duplicate Advisory: Keras keras.utils.get_file API is vulnerable to a path traversal attack | introduced 0, fixed 3.12.0 | 3.12.0 | 2025-10-30 |
| [GHSA-mq84-hjqx-cwf2](https://github.com/advisories/GHSA-mq84-hjqx-cwf2) (CVE-2025-12058) | MODERATE | Keras is vulnerable to arbitrary local file loading and Server-Side Request Forgery | introduced 0, fixed 3.12.0 | 3.12.0 | 2025-10-29 |
| [GHSA-cvhh-q5g5-qprp](https://github.com/advisories/GHSA-cvhh-q5g5-qprp) (CVE-2025-49655) | CRITICAL | Keras framework vulnerable to deserialization of untrusted data | introduced 3.11.0, fixed 3.11.3 | 3.11.3 | 2025-10-17 |
| [GHSA-36rr-ww3j-vrjv](https://github.com/advisories/GHSA-36rr-ww3j-vrjv) (CVE-2025-9905) | HIGH | The Keras \`Model.load_model\` method \*\*silently\*\* ignores \`safe_mode=True\` and allows arbitrary code execution when a \`.h5\`/\`.hdf5\` file is loaded. | introduced 3.0.0, fixed 3.11.3 | 3.11.3 | 2025-09-19 |
| [GHSA-36fq-jgmw-4r9c](https://github.com/advisories/GHSA-36fq-jgmw-4r9c) (CVE-2025-9906) | HIGH | Keras is vulnerable to Deserialization of Untrusted Data | introduced 0, fixed 3.11.0 | 3.11.0 | 2025-09-19 |
| [GHSA-77wq-646f-jrm2](https://github.com/advisories/GHSA-77wq-646f-jrm2) (withdrawn) | HIGH | Duplicate Advisory: The Keras \`Model.load_model\` method \*\*silently\*\* ignores \`safe_mode=True\` and allows arbitrary code execution when a \`.h5\`/\`.hdf5\` file is loaded. | introduced 3.0.0, fixed 3.11.3 | 3.11.3 | 2025-09-19 |
| [GHSA-c9rc-mg46-23w3](https://github.com/advisories/GHSA-c9rc-mg46-23w3) (CVE-2025-8747) | HIGH | Keras vulnerable to CVE-2025-1550 bypass via reuse of internal functionality | introduced 3.0.0, fixed 3.11.0 | 3.11.0 | 2025-08-12 |
| [GHSA-pwq7-2gvj-vg9v](https://github.com/advisories/GHSA-pwq7-2gvj-vg9v) (withdrawn) | HIGH | Duplicate Advisory: Keras safe mode bypass vulnerability | introduced 3.0.0, fixed 3.11.0 | 3.11.0 | 2025-08-11 |
| [GHSA-48g7-3x6r-xfhp](https://github.com/advisories/GHSA-48g7-3x6r-xfhp) (CVE-2025-1550) | HIGH | Arbitrary Code Execution via Crafted Keras Config for Model Loading | introduced 3.0.0, fixed 3.9.0 | 3.9.0 | 2025-03-11 |
| [GHSA-5478-v2w6-c6q7](https://github.com/advisories/GHSA-5478-v2w6-c6q7) (withdrawn) | HIGH | Duplicate Advisory: Keras arbitrary code execution vulnerability | introduced 0, fixed 3.9.0 | 3.9.0 | 2025-03-11 |
| [GHSA-cjgq-5qmw-rcj6](https://github.com/advisories/GHSA-cjgq-5qmw-rcj6) (CVE-2024-55459) | MODERATE | keras Path Traversal vulnerability | introduced 0, last_affected 3.7.0 |  | 2025-01-08 |
| [GHSA-x4wf-678h-2pmq](https://github.com/advisories/GHSA-x4wf-678h-2pmq) (CVE-2024-3660) | CRITICAL | Keras code injection vulnerability | introduced 0, fixed 2.13.1rc0 | 2.13.1rc0 | 2024-04-16 |
