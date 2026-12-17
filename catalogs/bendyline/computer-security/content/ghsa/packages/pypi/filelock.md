---
id: "ghsa-package-pypi-filelock"
title: "filelock"
aliases:
  - "PyPI/filelock"
  - "filelock (PyPI)"
  - "pkg:pypi/filelock"
ghsaPackage:
  ecosystem: "PyPI"
  name: "filelock"
  advisories: 51
  low: 30
  moderate: 20
  high: 1
  latest: "2026-12-04"
---

# filelock

Security advisories reviewed by GitHub for the PyPI package filelock: 51 advisories (1 high, 20 moderate, 30 low), most recently published 2026-12-04. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=filelock>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-jcqr-c9r9-vgjh](https://github.com/advisories/GHSA-jcqr-c9r9-vgjh) (CVE-2026-144342) | LOW | filelock: Read-only local account can stall strict lock acquisition on Windows | introduced 0, fixed 4.3.0 | 4.3.0 | 2026-12-04 |
| [GHSA-5qxg-3g64-7g62](https://github.com/advisories/GHSA-5qxg-3g64-7g62) (CVE-2026-144338) | LOW | filelock: Shared-directory entries delay read-write locks beyond timeout | introduced 0, fixed 4.3.0 | 4.3.0 | 2026-12-04 |
| [GHSA-fmp2-7mgr-gp5h](https://github.com/advisories/GHSA-fmp2-7mgr-gp5h) (CVE-2026-144334) | MODERATE | filelock: Planted Windows path prevents private soft-lock recovery | introduced 0, fixed 4.3.0 | 4.3.0 | 2026-12-04 |
| [GHSA-x9cq-qqfm-8972](https://github.com/advisories/GHSA-x9cq-qqfm-8972) (CVE-2026-144341) | LOW | filelock: Readable database oplock delays async cancellation on Windows | introduced 4.2.12, fixed 4.3.0; versions 4.2.12 | 4.3.0 | 2026-12-04 |
| [GHSA-7mx6-8qvh-pvc4](https://github.com/advisories/GHSA-7mx6-8qvh-pvc4) (CVE-2026-144382) | LOW | filelock: Linux overflow UID can admit attacker-owned lock trees | introduced 0, fixed 4.3.0 | 4.3.0 | 2026-12-04 |
| [GHSA-gqj6-5294-r46r](https://github.com/advisories/GHSA-gqj6-5294-r46r) (CVE-2026-144381) | LOW | filelock: Strict soft lock can chmod unrelated directory | introduced 0, fixed 4.3.0 | 4.3.0 | 2026-12-04 |
| [GHSA-hjx8-83j4-9x3q](https://github.com/advisories/GHSA-hjx8-83j4-9x3q) (CVE-2026-144353) | LOW | filelock: ReadWriteLock can delete a private file from a leftover SQLite journal | introduced 0, fixed 4.3.0 | 4.3.0 | 2026-12-04 |
| [GHSA-x3f4-g3q6-f985](https://github.com/advisories/GHSA-x3f4-g3q6-f985) (CVE-2026-144386) | LOW | filelock: SoftReadWriteLock heartbeat overwrites victim-owned files after inode reuse | introduced 0, fixed 4.3.0 | 4.3.0 | 2026-12-04 |
| [GHSA-69rv-9gxw-r2jh](https://github.com/advisories/GHSA-69rv-9gxw-r2jh) (CVE-2026-144351) | LOW | filelock: SoftFileLock recovery can admit two holders through a foreign-owned record | introduced 4.2.1, fixed 4.3.0 | 4.3.0 | 2026-12-04 |
| [GHSA-gvhc-qmqx-22pq](https://github.com/advisories/GHSA-gvhc-qmqx-22pq) (CVE-2026-144350) | LOW | filelock: SoftFileLock recovery can admit two holders through a live break name | introduced 4.2.1, fixed 4.3.0 | 4.3.0 | 2026-12-04 |
| [GHSA-vggp-mrgc-7g8j](https://github.com/advisories/GHSA-vggp-mrgc-7g8j) (CVE-2026-144385) | LOW | filelock: ReadWriteLock write holds overlap after WAL header race | introduced 0, fixed 4.3.0 | 4.3.0 | 2026-12-04 |
| [GHSA-j77v-qg7h-37qr](https://github.com/advisories/GHSA-j77v-qg7h-37qr) (CVE-2026-144387) | LOW | filelock: SoftReadWriteLock timeout overrun on growing generation log | introduced 0, fixed 4.3.0 | 4.3.0 | 2026-12-04 |
| [GHSA-v72p-9mx4-gh3c](https://github.com/advisories/GHSA-v72p-9mx4-gh3c) (CVE-2026-144352) | LOW | filelock: ReadWriteLock write holds overlap on read-only SQLite header | introduced 0, fixed 4.3.0 | 4.3.0 | 2026-12-04 |
| [GHSA-h4mc-mqxc-5vrm](https://github.com/advisories/GHSA-h4mc-mqxc-5vrm) (CVE-2026-144384) | LOW | filelock: Soft locks admit overlapping holders with a foreign procfs mount | introduced 0, fixed 4.3.0 | 4.3.0 | 2026-12-04 |
| [GHSA-6hxh-7x44-pwfg](https://github.com/advisories/GHSA-6hxh-7x44-pwfg) (CVE-2026-144389) | LOW | filelock: Windows read-handle oplock holds stale soft-lock recovery past timeout | introduced 0, fixed 4.3.0 | 4.3.0 | 2026-12-04 |
| [GHSA-8f2v-28m2-26xx](https://github.com/advisories/GHSA-8f2v-28m2-26xx) (CVE-2026-144388) | LOW | filelock: Temporary-directory exhaustion can expose files through strict lock publication | introduced 0, fixed 4.3.0 | 4.3.0 | 2026-12-04 |
| [GHSA-f37p-fqrx-f498](https://github.com/advisories/GHSA-f37p-fqrx-f498) (CVE-2026-144392) | LOW | filelock: Read-only oplock can hold strict lock acquisition past its timeout | introduced 0, fixed 4.3.0 | 4.3.0 | 2026-12-04 |
| [GHSA-q5j8-xrw5-8mhf](https://github.com/advisories/GHSA-q5j8-xrw5-8mhf) (CVE-2026-144391) | LOW | filelock: Writable strict sentinel can admit a soft lock beside its holder | introduced 0, fixed 4.3.0 | 4.3.0 | 2026-12-04 |
| [GHSA-8gxc-gmm5-cjc4](https://github.com/advisories/GHSA-8gxc-gmm5-cjc4) (CVE-2026-144383) | LOW | filelock: Failed async release can unlock under a later holder | introduced 0, fixed 4.3.0 | 4.3.0 | 2026-12-04 |
| [GHSA-jw9g-h6rh-jp8v](https://github.com/advisories/GHSA-jw9g-h6rh-jp8v) (CVE-2026-144393) | LOW | filelock: SoftReadWriteLock admits overlapping writers through a moved writable tree | introduced 0, fixed 4.3.0 | 4.3.0 | 2026-12-04 |
| [GHSA-6w8w-m5rc-xhvp](https://github.com/advisories/GHSA-6w8w-m5rc-xhvp) (CVE-2026-144403) | LOW | filelock: Mixed strict and soft locks can overlap after foreign sentinel removal | introduced 0, fixed 4.3.0 | 4.3.0 | 2026-12-04 |
| [GHSA-fff3-xpx8-wvvv](https://github.com/advisories/GHSA-fff3-xpx8-wvvv) (CVE-2026-144394) | LOW | filelock: SoftReadWriteLock admits overlapping writers after directory inode reuse | introduced 0, fixed 4.3.0 | 4.3.0 | 2026-12-04 |
| [GHSA-22wc-j8c9-7gxg](https://github.com/advisories/GHSA-22wc-j8c9-7gxg) (CVE-2026-144395) | MODERATE | filelock: ReadWriteLock can overwrite victim-owned files through a directory swap | introduced 0, fixed 4.3.0 | 4.3.0 | 2026-12-04 |
| [GHSA-qhq2-c99f-cqjv](https://github.com/advisories/GHSA-qhq2-c99f-cqjv) (CVE-2026-144404) | LOW | filelock: Read-only handles can strand strict lock claims on Windows | introduced 0, fixed 4.3.0 | 4.3.0 | 2026-12-04 |
| [GHSA-386w-3w6q-9c53](https://github.com/advisories/GHSA-386w-3w6q-9c53) (CVE-2026-144405) | LOW | FileLock on Unix lets two processes hold one lock after another user removes the lock file | introduced 3.13.2, fixed 4.2.12 | 4.2.12 | 2026-12-04 |
| [GHSA-qg3h-xpfc-449f](https://github.com/advisories/GHSA-qg3h-xpfc-449f) (CVE-2026-144336) | LOW | filelock: Crafted lock database delays free ReadWriteLock acquisition | introduced 0, fixed 4.3.0 | 4.3.0 | 2026-12-04 |
| [GHSA-cx2x-xp53-fq3w](https://github.com/advisories/GHSA-cx2x-xp53-fq3w) (CVE-2026-144335) | MODERATE | filelock: Failed async lock construction disables fork resets for other locks | introduced 0, fixed 4.3.0 | 4.3.0 | 2026-12-04 |
| [GHSA-f65c-c2qh-wf3m](https://github.com/advisories/GHSA-f65c-c2qh-wf3m) (CVE-2026-144333) | LOW | filelock: Planted claims delay bounded StrictSoftFileLock acquires | introduced 0, fixed 4.3.0 | 4.3.0 | 2026-12-04 |
| [GHSA-c7vg-7rqj-fjhq](https://github.com/advisories/GHSA-c7vg-7rqj-fjhq) (CVE-2026-144340) | MODERATE | filelock: Untrusted lock waits can stall release of private async locks | introduced 0, fixed 4.3.0 | 4.3.0 | 2026-12-04 |
| [GHSA-57mc-wxv7-332q](https://github.com/advisories/GHSA-57mc-wxv7-332q) (CVE-2026-144339) | LOW | filelock: Read-handle oplock stalls unrelated async tasks on Windows | introduced 0, fixed 4.3.0 | 4.3.0 | 2026-12-04 |
| [GHSA-jcf5-mpj4-xfg8](https://github.com/advisories/GHSA-jcf5-mpj4-xfg8) (CVE-2026-144349) | MODERATE | filelock: ReadWriteLock can remove unrelated empty directories | introduced 4.2.1, fixed 4.3.0 | 4.3.0 | 2026-12-04 |
| [GHSA-wfhq-q4j2-c37m](https://github.com/advisories/GHSA-wfhq-q4j2-c37m) (CVE-2026-112941) | LOW | filelock: SoftReadWriteLock follows a lock tree swapped in after its first acquire and writes lock records into directories of the user running the lock | introduced 4.1.0, fixed 4.2.1 | 4.2.1 | 2026-10-28 |
| [GHSA-6627-m3xw-93mp](https://github.com/advisories/GHSA-6627-m3xw-93mp) (CVE-2026-112908) | MODERATE | filelock: StrictSoftFileLock creates its claim directories without the lock mode, so another local user with a write bit on them can end a live hold | introduced 3.30.0, fixed 4.2.1 | 4.2.1 | 2026-10-28 |
| [GHSA-9c4x-gm8v-wgc4](https://github.com/advisories/GHSA-9c4x-gm8v-wgc4) (CVE-2026-112911) | MODERATE | filelock: StrictSoftFileLock and SoftReadWriteLock adopt a protocol directory another user created first, losing mutual exclusion | introduced 3.30.0, fixed 4.2.1 | 4.2.1 | 2026-10-28 |
| [GHSA-8mx5-7m5m-r77g](https://github.com/advisories/GHSA-8mx5-7m5m-r77g) (CVE-2026-112910) | MODERATE | filelock: WindowsFileLock ignores mode: a 0o600 lock file and the ReadWriteLock database inherit the directory ACL | introduced 3.10.0, fixed 4.2.1 | 4.2.1 | 2026-10-28 |
| [GHSA-cwqr-hh33-gh44](https://github.com/advisories/GHSA-cwqr-hh33-gh44) (CVE-2026-112915) | MODERATE | filelock ReadWriteLock: a crafted lock database makes every acquire stall or hang regardless of timeout | introduced 3.20.4, fixed 4.2.1 | 4.2.1 | 2026-10-28 |
| [GHSA-rfpc-qcw5-3pc4](https://github.com/advisories/GHSA-rfpc-qcw5-3pc4) (CVE-2026-112939) | MODERATE | filelock: SoftFileLock removes a live holder's marker when another user forges the PID in a writable marker | introduced 3.22.0, fixed 4.2.1 | 4.2.1 | 2026-10-28 |
| [GHSA-9j6q-wvj5-jgjg](https://github.com/advisories/GHSA-9j6q-wvj5-jgjg) (CVE-2026-112912) | LOW | filelock: Symlink swap during SoftFileLock's writability check leaks whether a path exists and is writable by the lock taker | introduced 3.32.6, fixed 4.2.1 | 4.2.1 | 2026-10-28 |
| [GHSA-69hj-f68j-2879](https://github.com/advisories/GHSA-69hj-f68j-2879) (CVE-2026-112909) | MODERATE | filelock: UnixFileLock truncates and chmods any regular file another user renames or hard-links onto the lock path | introduced 0, fixed 4.2.1 | 4.2.1 | 2026-10-28 |
| [GHSA-j8f7-rjxc-mr56](https://github.com/advisories/GHSA-j8f7-rjxc-mr56) (CVE-2026-112936) | MODERATE | filelock: ReadWriteLock follows a symlink at the lock path into SQLite | introduced 3.20.4, fixed 4.0.9 | 4.0.9 | 2026-10-28 |
| [GHSA-m462-7rxw-wvpg](https://github.com/advisories/GHSA-m462-7rxw-wvpg) (CVE-2026-112938) | MODERATE | filelock: StrictSoftFileLock follows a symbolic link swapped in at \<path\>.filelock and creates claim files in a directory another local user chooses | introduced 3.30.0, fixed 4.2.1 | 4.2.1 | 2026-10-28 |
| [GHSA-fj95-fr6c-h845](https://github.com/advisories/GHSA-fj95-fr6c-h845) (CVE-2026-112934) | MODERATE | filelock: SoftReadWriteLock holder refresh writes through a hard link and hangs on a named pipe that another local user renames over its record | introduced 4.0.0, fixed 4.2.1 | 4.2.1 | 2026-10-28 |
| [GHSA-fq56-3cx3-fjxp](https://github.com/advisories/GHSA-fq56-3cx3-fjxp) (CVE-2026-112935) | MODERATE | filelock: SoftFileLock stale-lock break removes a live lock file on a reused inode number and admits two holders | introduced 3.22.0, fixed 4.2.1 | 4.2.1 | 2026-10-28 |
| [GHSA-jqc4-5cvw-7w85](https://github.com/advisories/GHSA-jqc4-5cvw-7w85) (CVE-2026-112937) | MODERATE | filelock: ReadWriteLock on the hard-link route deletes any directory another user renames onto its .filelock-\* link directory name | introduced 4.1.0, fixed 4.2.1 | 4.2.1 | 2026-10-23 |
| [GHSA-9vhv-jxww-xfm5](https://github.com/advisories/GHSA-9vhv-jxww-xfm5) (CVE-2026-112913) | LOW | filelock: ReadWriteLock on Windows acts on SQLite side files another local user places beside its database | introduced 3.20.4, fixed 4.2.1 | 4.2.1 | 2026-10-23 |
| [GHSA-567q-5qvw-pf92](https://github.com/advisories/GHSA-567q-5qvw-pf92) (CVE-2026-112907) | LOW | filelock: On Windows an oplock on a soft lock's marker holds SoftFileLock.acquire() past its timeout and blocks the stale break | introduced 3.22.0, fixed 4.2.1 | 4.2.1 | 2026-10-23 |
| [GHSA-2g95-wg33-c5x2](https://github.com/advisories/GHSA-2g95-wg33-c5x2) (CVE-2026-112906) | MODERATE | filelock: SoftFileLock evicts a fresh lock file whose watched age another local user's pre-dated file passed on through inode reuse | introduced 4.1.0, fixed 4.2.1 | 4.2.1 | 2026-10-23 |
| [GHSA-crv4-6mhj-j5jh](https://github.com/advisories/GHSA-crv4-6mhj-j5jh) (CVE-2026-112914) | MODERATE | filelock: SoftFileLock stale-break restore follows a swapped-in symbolic link and hard-links a file of the user running the lock into the lock directory | introduced 4.1.0, fixed 4.2.1 | 4.2.1 | 2026-10-23 |
| [GHSA-v4x8-3wr5-3wq8](../../2026/10/GHSA-v4x8-3wr5-3wq8.md) (CVE-2026-112940) | HIGH | filelock ReadWriteLock: SQLite reopens the lock database by name, so a planted symlink or journal file makes the lock user's process overwrite or unlink its own files | introduced 3.20.4, fixed 4.2.1 | 4.2.1 | 2026-10-23 |
| [GHSA-qmgc-5h2g-mvrw](https://github.com/advisories/GHSA-qmgc-5h2g-mvrw) (CVE-2026-22701) | MODERATE | filelock Time-of-Check-Time-of-Use (TOCTOU) Symlink Vulnerability in SoftFileLock | introduced 0, fixed 3.20.3 | 3.20.3 | 2026-01-13 |
| [GHSA-w853-jp5j-5j7f](https://github.com/advisories/GHSA-w853-jp5j-5j7f) (CVE-2025-68146) | MODERATE | filelock has a TOCTOU race condition which allows symlink attacks during lock file creation | introduced 0, fixed 3.20.1 | 3.20.1 | 2025-12-16 |
