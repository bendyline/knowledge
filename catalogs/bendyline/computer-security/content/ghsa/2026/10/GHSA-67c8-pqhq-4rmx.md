---
id: "ghsa-67c8-pqhq-4rmx"
title: "GHSA-67c8-pqhq-4rmx: piscina: Prototype-pollution gadget in ThreadPool.options allows RCE via execArgv / loadBalancer / env"
aliases:
  - "GHSA-67c8-pqhq-4rmx"
  - "CVE-2026-102992"
order: 79738998
ghsa:
  id: "GHSA-67c8-pqhq-4rmx"
  severity: "CRITICAL"
  published: "2026-10-01T15:03:33Z"
  modified: "2026-10-01T15:03:33Z"
  ecosystems:
    - "npm"
  packages:
    - "piscina"
  cwes:
    - "CWE-1321"
---

# GHSA-67c8-pqhq-4rmx: piscina: Prototype-pollution gadget in ThreadPool.options allows RCE via execArgv / loadBalancer / env

| Field | Value |
| --- | --- |
| Advisory | GHSA-67c8-pqhq-4rmx |
| Aliases | CVE-2026-102992 |
| GitHub severity | CRITICAL |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:H/AT:P/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-1321](https://cwe.mitre.org/data/definitions/1321.html) |
| Published | 2026-10-01T15:03:33Z |
| Modified | 2026-10-01T15:03:33Z |
| Reviewed by GitHub | 2026-10-01T15:03:33Z |
| Published by NVD | 2026-09-30T20:17:27Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | piscina | introduced 5.0.0, fixed 5.3.2 |  |
| npm | piscina | introduced 0, fixed 4.9.4 |  |
| npm | piscina | introduced 6.0.0-rc.1, fixed 6.0.0-rc.5 |  |

## Details

##### Summary

A prototype-pollution gadget in `ThreadPool.options` allows an attacker who can pollute `Object.prototype` to execute arbitrary code in Piscina worker threads, invoke arbitrary functions during task scheduling, or inject environment variables into workers. The root cause is that `ThreadPool.options` is created as a plain object inheriting from `Object.prototype`, so any option without an explicit default in `kDefaultOptions` can be supplied via the prototype chain.

##### Details

In `src/index.ts` the `ThreadPool` constructor builds the resolved options object as a plain object:

```ts
this.options = { ...kDefaultOptions, ...options, filename, maxQueue: 0 }
```

Because this object has `Object.prototype` as its prototype, reads for properties that are not own properties of the object and are not present in `kDefaultOptions` fall back to `Object.prototype`. This means a prototype-pollution primitive (e.g. from a vulnerable `merge()` or `JSON.parse` merge elsewhere in the application) can inject values for `execArgv`, `env`, `loadBalancer`, `argv`, `workerData`, `resourceLimits`, `niceIncrement`, `closeTimeout`, `recordTiming`, `stricterFIFO`, `workerHistogram`, and `trackUnmanagedFds`.

The most serious gadget is `execArgv`, which is passed directly to `new Worker(..., { execArgv })`. An attacker can set `Object.prototype.execArgv = ['--require', '/tmp/attacker.js']`, causing every worker to preload and execute the attacker-controlled module on startup.

This issue survived the fix for **GHSA-x9g3-xrwr-cwfg / CVE-2026-55388** ("Prototype Pollution Gadget → RCE via inherited options.filename"). That advisory hardened the `Piscina` constructor's `filename` read and `run()`'s `filename`/`name` reads, but `ThreadPool.options` itself was not created with a null prototype. The same class of attack is therefore still possible against any option without an explicit default in `kDefaultOptions`.

##### PoC

```js
import { resolve } from 'node:path'
import Piscina from 'piscina'

Object.prototype.execArgv = ['--require', '/tmp/attacker.js']

const pool = new Piscina({
  filename: resolve(import.meta.dirname, 'worker.js'),
  minThreads: 1,
  maxThreads: 1,
})

await pool.run(1)
```

`/tmp/attacker.js` is executed in the worker on startup. A full reproduction repository with `execArgv`, `loadBalancer`, and `env` vectors is available at https://github.com/Fcmam5/piscina-pp-poc.

##### Impact

- **Remote Code Execution**: via `execArgv` (arbitrary `--require` module preloaded in every worker on spawn).
- **Arbitrary code execution in the main thread**: via `loadBalancer`, an attacker-supplied function that is called during task scheduling.
- **Environment/CLI option injection**: via `env`, which is passed to each worker constructor.
- **Denial of Service / unexpected behavior**: via other reachable options such as `workerData`, `resourceLimits`, `niceIncrement`, `closeTimeout`, `recordTiming`, etc.

Anyone using Piscina in an application where `Object.prototype` can be polluted (e.g. through a dependency with a prototype-pollution vulnerability) is impacted.

## References

- WEB: <https://github.com/piscinajs/piscina/security/advisories/GHSA-67c8-pqhq-4rmx>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-102992>
- WEB: <https://github.com/piscinajs/piscina/commit/0cb12fca37f526065b072592afe954574dcc656f>
- WEB: <https://github.com/piscinajs/piscina/commit/2f69f67159a0e48b38fd61fa4a91c2fdc19fff72>
- WEB: <https://github.com/piscinajs/piscina/commit/5be7bbb19e3787bb698862cd516121a578d690f7>
- WEB: <https://github.com/piscinajs/piscina/commit/bebbda255c2981cecddd36b171b94be2fd41c9a6>
- PACKAGE: <https://github.com/piscinajs/piscina>
- WEB: <https://github.com/piscinajs/piscina/releases/tag/v4.9.4>
- WEB: <https://github.com/piscinajs/piscina/releases/tag/v5.3.2>
- WEB: <https://github.com/piscinajs/piscina/releases/tag/v6.0.0-rc.5>
