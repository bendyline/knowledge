---
id: "ghsa-mcr4-qmvw-px4g"
title: "GHSA-mcr4-qmvw-px4g: yawkat LZ4 Java: Native library extraction to a shared temporary directory is vulnerable to file replacement by another local user"
aliases:
  - "GHSA-mcr4-qmvw-px4g"
  - "CVE-2026-106451"
order: 79738992
ghsa:
  id: "GHSA-mcr4-qmvw-px4g"
  severity: "HIGH"
  published: "2026-10-07T20:35:51Z"
  modified: "2026-10-07T20:35:51Z"
  ecosystems:
    - "Maven"
  packages:
    - "at.yawk.lz4:lz4-java"
    - "org.lz4:lz4-java"
  cwes:
    - "CWE-367"
    - "CWE-377"
---

# GHSA-mcr4-qmvw-px4g: yawkat LZ4 Java: Native library extraction to a shared temporary directory is vulnerable to file replacement by another local user

| Field | Value |
| --- | --- |
| Advisory | GHSA-mcr4-qmvw-px4g |
| Aliases | CVE-2026-106451 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:L/AC:H/AT:P/PR:L/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-367](https://cwe.mitre.org/data/definitions/367.html), [CWE-377](https://cwe.mitre.org/data/definitions/377.html) |
| Published | 2026-10-07T20:35:51Z |
| Modified | 2026-10-07T20:35:51Z |
| Reviewed by GitHub | 2026-10-07T20:35:51Z |
| Published by NVD | 2026-10-06T20:17:27Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `at.yawk.lz4:lz4-java` | introduced 0, fixed 1.11.4 | \<= 1.11.3 |
| Maven | `org.lz4:lz4-java` | introduced 1.7.0, last_affected 1.8.1 |  |

## Details

##### Summary

When no system-installed `liblz4-java` is found, `net.jpountz.util.Native.load()` extracts the bundled native library to `java.io.tmpdir` and loads it with `System.load`. The path of the extracted library can be predicted before it is created, and the library file is opened without exclusive creation. Another local user who can write to the same temporary directory can therefore create the file first and control the code that is loaded.

##### Details

```java
tempLibLock = File.createTempFile("liblz4-java-", "." + os().libExtension + ".lck");
tempLib = new File(tempLibLock.getAbsolutePath().replaceFirst(".lck$", ""));
// copy to tempLib
try (FileOutputStream out = new FileOutputStream(tempLib)) { ... }
...
System.load(tempLib.getAbsolutePath());
```

Only the `.lck` file is created safely, with a random name and exclusive creation. The library path is the `.lck` name without the `.lck` suffix, and nothing reserves it. `new FileOutputStream(tempLib)` opens it with `O_CREAT|O_TRUNC` and follows symlinks.

In a shared, world-writable temporary directory, another user can watch for the `.lck` file and create the corresponding library file before it is opened. If they win that race, they own the file. The victim then writes into the attacker-owned file, and the attacker can overwrite it again before `System.load`.

Whether this can be exploited depends on the host:

- With `fs.protected_regular = 0`, the attacker can pre-create a world-writable file, and their code is then loaded into the victim's JVM.
- With `fs.protected_regular >= 1` (the default on many systemd-based distributions), the victim's open fails. The library then fails to load and the library falls back to the Java implementations, so the attacker can only cause a denial of service.
- A symlink variant is blocked by `fs.protected_symlinks = 1`.
- Temporary directories without the sticky bit, or shared across users in containers, are exploitable whatever these settings are.

This behaviour was introduced upstream in commit c3ddae5 (lz4-java 1.7.0), which swapped which of the two files is created with `createTempFile`.

##### Impact

A local user who can write to the same temporary directory as a victim process that uses the bundled JNI library may be able to execute code as the victim. Exploitation requires a shared temporary directory, host settings that permit it, and winning a race.

The issue does not apply if `liblz4-java` is found on `java.library.path`, if `java.io.tmpdir` is private to the user (for example systemd `PrivateTmp`, or a per-user temporary directory), or if only the Java implementations are used.

##### Patch

Fixed in lz4-java 1.11.4. The native library is now extracted directly into a file created by `File.createTempFile`, which has a random name and is created exclusively, so a file or symlink planted in advance cannot be reused. The `.lck` lock files are no longer used. Instead, the startup cleanup removes stale `liblz4-java-*` temporary files (including `.lck` files left by older versions) only once they are more than one hour old.

For older versions, the workaround is to set `java.io.tmpdir` to a directory writable only by the application user, or install `liblz4-java` on `java.library.path`.

## References

- WEB: <https://github.com/yawkat/lz4-java/security/advisories/GHSA-mcr4-qmvw-px4g>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-106451>
- WEB: <https://github.com/yawkat/lz4-java/commit/7a48b7f6b8099b9dab6541e4ac2ee0979dc55aa3>
- PACKAGE: <https://github.com/yawkat/lz4-java>
- WEB: <https://github.com/yawkat/lz4-java/releases/tag/v1.11.4>
