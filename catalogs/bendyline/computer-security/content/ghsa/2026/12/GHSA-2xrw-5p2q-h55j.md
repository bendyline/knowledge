---
id: "ghsa-2xrw-5p2q-h55j"
title: "GHSA-2xrw-5p2q-h55j: js-yaml: Uncontrolled Resource Consumption"
aliases:
  - "GHSA-2xrw-5p2q-h55j"
  - "CVE-2026-162278"
order: 79738769
ghsa:
  id: "GHSA-2xrw-5p2q-h55j"
  severity: "HIGH"
  published: "2026-12-30T21:02:36Z"
  modified: "2026-12-30T21:02:37Z"
  ecosystems:
    - "npm"
  packages:
    - "js-yaml"
  cwes:
    - "CWE-400"
    - "CWE-407"
---

# GHSA-2xrw-5p2q-h55j: js-yaml: Uncontrolled Resource Consumption

| Field | Value |
| --- | --- |
| Advisory | GHSA-2xrw-5p2q-h55j |
| Aliases | CVE-2026-162278 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-407](https://cwe.mitre.org/data/definitions/407.html) |
| Published | 2026-12-30T21:02:36Z |
| Modified | 2026-12-30T21:02:37Z |
| Reviewed by GitHub | 2026-12-30T21:02:36Z |
| Published by NVD | 2026-12-29T22:19:39Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | js-yaml | introduced 3.0.0, fixed 3.15.3 |  |
| npm | js-yaml | introduced 4.0.0, fixed 4.3.3 |  |

## Details

##### Summary

Unbounded CPU and memory amplification (quadratic in input size, leading to an uncatchable process crash) when loading a YAML document that uses alias fan-out inside complex (sequence) mapping keys. The key-normalization step stringifies such keys by joining the sequence, and the existing guard only rejects *nested* arrays, not repeated alias references inside a flat array.

- **Affected (default configuration):** js-yaml 3.x (latest 3.14.0, via
  `safeLoad`) and 4.x (latest 4.3.2, via `load`)

Measured with the one-command PoC package (3 consecutive green runs): js-yaml 4.3.2 load() retains a 3.4 GB heap from a 972 KB document (>3,500x amplification); 3.14.0 safeLoad() 1.38 GB from 480 KB. A 1.2 MB input against a 512 MB heap cap kills the process with V8 'FATAL ERROR: JavaScript heap out of memory' (exit 134) - uncatchable by try/catch, so a service cannot convert it into a handled 4xx.

##### Details

When a mapping key is a sequence (`? [ ... ]`), js-yaml converts it to a string for the `{}`-object mapping representation:

- v3: `lib/js-yaml/loader.js`, `storeMappingPair()` (L318) → `String(keyNode)`
- v4: `lib/loader.js`, `storeMappingPair()` (L404) → `String(keyNode)`

Both versions contain a guard against arrays nested inside keys, introduced because nested arrays "explode exponentially when stringified via aliases". However, a **flat** array key may repeat the *same alias* any number of times. Joining `[*s, *s, ...]` where `&s` is a string of length `L` costs `F * L` characters of work and produces a `F * L`-character property key, while the input only spends `L + 6*F` bytes. Balancing `L ≈ 6F` makes total cost quadratic in input size, and the joined strings are retained as property names of the result object, so heap consumption scales with the work.

The duplicate-key check does not mitigate this: making each joined key unique (a short distinct prefix per key) bypasses it, and every added key allocates another joined string.

A single oversized key eventually throws a catchable `RangeError: Invalid string length` (V8's per-string limit is ~512 MB), but an
attacker can keep each key below that limit and use many keys to exceed the heap, producing `FATAL ERROR: CALL_AND_RETRY_LAST Allocation failed — JavaScript heap out of memory`, which cannot be caught by `try/catch` and terminates the process.

#### Suggested fix directions
1. Charge complex-key normalization work against a budget analogous to
   `maxTotalMergeKeys` (e.g. count every element joined during key
   normalization), throwing `YAMLException` when exceeded.
2. Or bound the joined key length / the number of identical alias references
   within a single sequence key.

#### Differentiation from published advisories
The nine published GHSAs for this repository cover merge-key quadratic DoS (CVE-2026-53550 / 59868 / 59869 / 84375), omap quadratic DoS (CVE-2026-59870), flow-collection exponential parse time (CVE-2026-73643), and merge prototype pollution (CVE-2025-64718). None address complex-key stringification. The in-code mitigation comment for complex keys ("deeply nested arrays that explode exponentially using aliases") demonstrates the nested-array case was considered; the flat alias-repetition case was not. `docs/safety.md` covers alias-driven graph growth ("billion laughs") but not key-join amplification.

##### Proof of concept

One-command PoC package (secret gist - generator, victim harness, 6-assertion runner, README with the measurement note):

  https://gist.github.com/Haruka-Kaya/7e547eb4d5528ea1d8b596105f8b69dd

```js
// node poc.mjs K F L   (keys, alias fan-out per key, aliased string length)
import yaml from 'js-yaml'   // 4.3.2; for 3.14.0 use safeLoad

const [K, F, L] = [12, 7000, 60000]  // ~1.2 MB input
let src = ''
for (let k = 0; k < K; k++) {
  // unique 3-char prefix keeps joined keys distinct (defeats duplicate-key check)
  const tag = [0, 1, 2].map(i => String.fromCharCode(65 + (Math.floor(k / 26 ** i) % 26))).join('')
  src += `s${k}: &s${k} "${tag}${'A'.repeat(L - 3)}"\n`
}
for (let k = 0; k < K; k++) {
  src += `? [${('*s' + k + ', ').repeat(F).slice(0, -2)}]\n: ${k}\n`
}
yaml.load(src)   // FATAL ERROR: CALL_AND_RETRY_LAST — heap out of memory
```

Measured (Node v26.7.0, arm64, default 4 GB heap):

| Version / config | Input | Result |
| --- | ---: | --- |
| 4.3.2 `load` (default schema) | 1.0 MB | 117 ms, peak RSS 583 MB (~474x) |
| 4.3.2 `load` (default schema) | 1.2 MB | heap OOM, process killed (uncatchable) |
| 3.14.0 `safeLoad` | 5.2 MB | heap OOM, process killed |

Re-verified 2026-10-23 before submission: 4.3.2 972,222 B -> retained heap 3,440 MB x3 runs; 3.14.0 480,144 B -> 1,380 MB; OOM variant exit 134 with FATAL ERROR; catchable RangeError control.

##### Impact

Any service that parses attacker-controlled YAML with `load`/`safeLoad` on js-yaml 3.x or 4.x (CI config ingestion, manifest validation, translation or data pipelines) can be killed by a ~1 MB document. The crash is an uncatchable V8 fatal error, so it cannot be converted into a handled 4xx. CPU-only variants (smaller per-key joins) are also possible for sustained amplification (~500–1000x observed) without crashing. Availability only; no code execution, no data exposure.

##### v5 context (outside the reported scope)

The reported scope is js-yaml 3.x/4.x. The v5 default configuration is unaffected. `legacyMapTag` is a discouraged compatibility option retained only for converting old data, not for regular use. The same behavior was observed with that opt-in option, but it is noted here only as context, outside the primary reported scope.

## References

- WEB: <https://github.com/nodeca/js-yaml/security/advisories/GHSA-2xrw-5p2q-h55j>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-162278>
- WEB: <https://github.com/nodeca/js-yaml/commit/2fbe17867418b25539505696c8f00894dc1e243f>
- WEB: <https://github.com/nodeca/js-yaml/commit/6fadd42338281b99b4d2d1cffe38e46b6adb3955>
- WEB: <https://gist.github.com/Haruka-Kaya/7e547eb4d5528ea1d8b596105f8b69dd>
- PACKAGE: <https://github.com/nodeca/js-yaml>
- WEB: <https://github.com/nodeca/js-yaml/releases/tag/3.15.3>
- WEB: <https://github.com/nodeca/js-yaml/releases/tag/4.3.3>
