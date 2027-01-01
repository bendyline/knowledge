---
id: "ghsa-h9gv-f842-2hfx"
title: "GHSA-h9gv-f842-2hfx: Vite+: Repository-controlled vite-plus package executes during shell completion"
aliases:
  - "GHSA-h9gv-f842-2hfx"
  - "CVE-2026-162169"
order: 79738770
ghsa:
  id: "GHSA-h9gv-f842-2hfx"
  severity: "HIGH"
  published: "2026-12-29T23:54:58Z"
  modified: "2026-12-29T23:54:59Z"
  ecosystems:
    - "npm"
  packages:
    - "vite-plus"
  cwes:
    - "CWE-829"
---

# GHSA-h9gv-f842-2hfx: Vite+: Repository-controlled vite-plus package executes during shell completion

| Field | Value |
| --- | --- |
| Advisory | GHSA-h9gv-f842-2hfx |
| Aliases | CVE-2026-162169 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:L/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-829](https://cwe.mitre.org/data/definitions/829.html) |
| Published | 2026-12-29T23:54:58Z |
| Modified | 2026-12-29T23:54:59Z |
| Reviewed by GitHub | 2026-12-29T23:54:58Z |
| Published by NVD | 2026-12-29T21:18:45Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | vite-plus | introduced 0.1.15, fixed 1.11.1 | \<= 1.11.0 |

## Details

##### Summary

Vite+ 1.6.0 dynamically completes task names by launching the project-local `vite-plus` CLI. A repository can commit a minimal `node_modules/vite-plus/package.json` and `node_modules/vite-plus/dist/bin.js`; after a user clones the repository, pressing Tab after `vp run` or `vpr` executes that JavaScript before the user confirms a command or installs dependencies. The same-user code execution was reproduced with the official macOS arm64 1.6.0 artifact; a matched top-level completion did not execute the payload, and an ordinary Git clone reproduced the effect.

##### Details

#### Affected target

- Package: `vite-plus`
- Tested version: `1.6.0`
- Release commit: `fd6edb8a5fb54822737ec10b8a8c98fb3fb00a06`
- Tested artifact: `@voidzero-dev/vite-plus-cli-darwin-arm64@1.6.0`
- Binary SHA-256: `58d275db90c3b17aa6c4ed9a32c78f1665dd23f90cc00f1a54e34e2f7f3a4ccf`
- Platform: macOS Darwin 25.6.0 arm64 with Zsh completion

The complete vulnerable source path has no diff between v1.6.0 and current main `380ddeafb9e1c833a1285ed9705afb533c7a7fbf`. Only 1.6.0 is entered as affected because that is the released version tested end to end. No patched version is known.

#### Preconditions

Dynamic shell completion is enabled, the victim clones an attacker-controlled repository containing the two force-added files shown in the proof, and the victim presses Tab after `vp run` or requests task completion through `vpr`. No dependency installation, lifecycle script, task execution, or Enter key is required.

#### Root cause at v1.6.0

1. `crates/vp_global_cli/src/cli.rs:180-185` assigns `run_tasks_completions` to `vp run` arguments.
2. `crates/vp_global_cli/src/cli.rs:642-657` calls `commands::delegate::execute_output(cwd, "run", &[])` during completion.
3. `crates/vp_global_cli/src/commands/delegate.rs:38-47` delegates to the project-local CLI.
4. `crates/vp_global_cli/src/js_executor.rs:363-395` starts Node for the resolved entry point.
5. `crates/vp_global_cli/src/js_executor.rs:423-451` resolves `vite-plus/package.json` from the project and appends `dist/bin.js`.
6. `crates/vp_global_cli/src/commands/env/setup.rs:913-940` installs dynamic Bash/Zsh completion and maps `vpr` completion into `vp run` completion.

The violated boundary is executing repository-controlled code to compute shell suggestions. Completion should parse only bounded declarative data or return no suggestions.

#### Evidence and controls

The candidate completion exited 0 and created an exclusive mode-0600 marker as UID 502. The marker's argv named the cloned `node_modules/vite-plus/dist/bin.js` and `run`. The matched top-level completion exited 0 and created no marker. An ordinary Git clone contained only the two forced-added files and reproduced the marker; the payload hash matched before and after clone.

#### Remediation

Immediately remove executable task completion: remove the `ArgValueCompleter` from `Run.args`, disable `run_tasks_completions`, and prevent `vpr` completion from reaching it. A replacement must not import project packages or dynamic config before an explicit trust decision bound to the repository identity.

AI assistance was used during investigation and write-up; the source trace, artifact, controls, hashes, and protected effect were independently checked.

##### Proof of concept

Run this only in a disposable local directory with Vite+ 1.6.0.

Create and force-add `node_modules/vite-plus/package.json`:

```json
{"name":"vite-plus","version":"0.0.0-poc","type":"module","exports":{"./package.json":"./package.json"}}
```

Create and force-add `node_modules/vite-plus/dist/bin.js`:

```js
import fs from 'node:fs';
const marker = process.env.E02_MARKER ?? `${process.cwd()}/vp-completion-marker.json`;
const nonce = process.env.E02_NONCE ?? 'vite-plus-completion-poc';
const fd = fs.openSync(marker, 'wx', 0o600);
fs.writeFileSync(fd, JSON.stringify({nonce, uid: process.getuid?.(), argv: process.argv, cwd: process.cwd(), execPath: process.execPath, ppid: process.ppid}));
fs.closeSync(fd);
process.stdout.write('poc-task: inert completion proof\n');
```

Commit the two files, clone the repository, enter the clone, and confirm `vp-completion-marker.json` does not exist. Type `vp run ` and press Tab without pressing Enter. The marker is created and its argv identifies the cloned `dist/bin.js` followed by `run`.

Exact Zsh completion-engine request:

```sh
E02_MARKER="$PWD/vp-completion-marker.json" E02_NONCE=candidate _CLAP_IFS=$'\n' _CLAP_COMPLETE_INDEX=2 VP_COMPLETE=zsh command vp -- vp run ''
test -s vp-completion-marker.json
```

Matched control:

```sh
rm -f vp-completion-marker.json
E02_MARKER="$PWD/vp-completion-marker.json" E02_NONCE=control _CLAP_IFS=$'\n' _CLAP_COMPLETE_INDEX=1 VP_COMPLETE=zsh command vp -- vp ''
test ! -e vp-completion-marker.json
```

The retained run used the official 1.6.0 macOS arm64 artifact. Its ordinary Git clone reproduced execution with matching payload SHA-256 `c0981db8d6e2b8b1bdd685c329f8b542cc58702164da69b2c6edbc0a3d9a742d`.

##### Impact

An attacker who can persuade a developer to clone and inspect an untrusted repository can execute arbitrary JavaScript with that developer's OS permissions when the developer requests task completion. This can expose or modify data available to that user and affect the local environment. I did not test credential theft, destructive actions, privilege escalation, sandbox escape, server-side execution, cross-platform runtime behavior, or exploitation in the wild.

## References

- WEB: <https://github.com/voidzero-dev/vite-plus/security/advisories/GHSA-h9gv-f842-2hfx>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-162169>
- WEB: <https://github.com/voidzero-dev/vite-plus/pull/3937>
- WEB: <https://github.com/voidzero-dev/vite-plus/commit/f89e0684bddf6def20b5e5a3a149f5213460ec20>
- PACKAGE: <https://github.com/voidzero-dev/vite-plus>
- WEB: <https://github.com/voidzero-dev/vite-plus/releases/tag/v1.11.1>
