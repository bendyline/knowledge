---
id: "ghsa-46pr-c5wc-xffx"
title: "GHSA-46pr-c5wc-xffx: vm2 crypto builtin loads attacker native code through setEngine"
aliases:
  - "GHSA-46pr-c5wc-xffx"
  - "CVE-2026-92939"
order: 79738998
ghsa:
  id: "GHSA-46pr-c5wc-xffx"
  severity: "CRITICAL"
  published: "2026-10-01T15:28:36Z"
  modified: "2026-10-01T15:28:36Z"
  ecosystems:
    - "npm"
  packages:
    - "vm2"
  cwes:
    - "CWE-114"
---

# GHSA-46pr-c5wc-xffx: vm2 crypto builtin loads attacker native code through setEngine

| Field | Value |
| --- | --- |
| Advisory | GHSA-46pr-c5wc-xffx |
| Aliases | CVE-2026-92939 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:H/A:H` |
| Weaknesses | [CWE-114](https://cwe.mitre.org/data/definitions/114.html) |
| Published | 2026-10-01T15:28:36Z |
| Modified | 2026-10-01T15:28:36Z |
| Reviewed by GitHub | 2026-10-01T15:28:36Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | vm2 | introduced 3.11.3, fixed 3.11.7 | \<= 3.11.6 |

## Details

Summary

vm2 3.11.6 exposes the host `crypto` module to a `NodeVM` when that single builtin is allowed. The module is presented through a read-only bridge, but its functions still execute with host-process authority. `crypto.setEngine()` accepts a filesystem path and asks OpenSSL to dynamically load the referenced native library.

An attacker whose untrusted plugin package contains a native library can therefore load that library into the host process by calling `crypto.setEngine()` from sandboxed JavaScript. The native library's constructor executes before OpenSSL finishes validating whether the file is a usable engine. Consequently, even the expected `ERR_CRYPTO_ENGINE_UNKNOWN` exception occurs only after arbitrary native code has already run.

The exploit requires only the `crypto` builtin. It does not require `fs`, `process`, `module`, `child_process`, `worker_threads`, `vm`, `inspector`, unrestricted builtins, or vm2 nesting.

##### Details

The vulnerable boundary is the generic builtin loader. Builtins that are not specially wrapped or classified as dangerous are imported in the host realm and exposed through a recursive read-only proxy:

```js
builtins.set(key, special ? special : vm => vm.readonly(hostRequire(key)));
```

Read-only prevents sandbox code from assigning properties on the module object. It does not reduce the authority of callable exports. Calls are forwarded to the original host function with bridge values converted back to host values.

The `crypto` module includes this callable export:

```js
crypto.setEngine(enginePath)
```

When `enginePath` names a dynamic library, OpenSSL loads that file into the current process. Operating-system dynamic loaders execute library constructors as part of loading. Engine-symbol validation happens afterward. A file does not have to become a functional cryptographic engine for its constructor to execute.

The resulting exploit flow is:

```text
attacker supplies an untrusted plugin package containing a native library
  -> host executes the plugin in NodeVM with only crypto allowed
  -> plugin calls crypto.setEngine(pathToBundledLibrary)
  -> vm2 forwards the call to the host crypto module
  -> OpenSSL asks the operating-system loader to load the library
  -> the library constructor executes native code in the host process
  -> OpenSSL may then reject the file, but host compromise has already occurred
```

This is different from merely granting JavaScript filesystem access. A plugin system commonly has to place an untrusted package on disk before running its JavaScript. The native file can therefore already exist inside that package even when the sandbox denies `fs` and all process-execution builtins. Allowing `crypto` for hashing or signature verification unexpectedly turns that inert package file into a native-code execution primitive.

##### PoC

The attached PoC is local and harmless. Its native library constructor creates a marker file; it does not spawn a process, open a network connection, or modify any other file.

1. Install Node.js with OpenSSL engine support, a C compiler, and npm.
2. In the attached `poc` directory, install the exact affected package:

   ```bash
   npm install --ignore-scripts
   ```

3. Build the marker library.

   On macOS:

   ```bash
   cc -dynamiclib -O2 -o probe-engine.dylib engine_probe.c
   node poc.js ./probe-engine.dylib
   ```

   On Linux:

   ```bash
   cc -shared -fPIC -O2 -o probe-engine.so engine_probe.c
   node poc.js ./probe-engine.so
   ```

4. A vulnerable result contains all of the following:

   - the sandbox configuration lists only `crypto` as an allowed builtin;
   - `crypto.setEngine()` reports `ERR_CRYPTO_ENGINE_UNKNOWN` or returns;
   - `vm2-setengine-native-marker.txt` exists afterward;
   - the marker contains `VM2_SETENGINE_NATIVE_CODE_EXECUTED`.

The exception is not a negative result. The marker proves that the native constructor ran before engine validation failed.

##### Impact

This is a sandbox escape to arbitrary native code execution. The code runs with the operating-system identity and privileges of the Node.js host process, outside all vm2 language and module restrictions.

An attacker can replace the marker-only constructor with native code that:

- reads application secrets, environment variables, credentials, and files available to the host user;
- modifies application data or executable files and establishes persistence;
- accesses internal services using the host's network identity;
- steals other tenants' data from the same process;
- terminates or corrupts the host process; and
- executes arbitrary operating-system actions permitted to the host account.

The realistic affected workflow is a plugin, automation, notebook, or multi-tenant code runner that stores attacker-supplied package contents on disk and runs the package's JavaScript in `NodeVM` while allowing `crypto`. The attacker does not need the sandbox to expose a file-write or command-execution module.

## References

- WEB: <https://github.com/patriksimek/vm2/security/advisories/GHSA-46pr-c5wc-xffx>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-92939>
- WEB: <https://github.com/patriksimek/vm2/commit/aa146a77f859325e079f3bfbfe6d8309af483daa>
- PACKAGE: <https://github.com/patriksimek/vm2>
- WEB: <https://github.com/patriksimek/vm2/releases/tag/v3.11.7>
- WEB: <https://www.vulncheck.com/advisories/vm2-3.11.3-through-3.11.6-native-code-execution-via-crypto-setengine>
