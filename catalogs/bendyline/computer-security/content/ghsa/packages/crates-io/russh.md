---
id: "ghsa-package-crates-io-russh"
title: "russh"
aliases:
  - "crates.io/russh"
  - "russh (crates.io)"
  - "pkg:cargo/russh"
ghsaPackage:
  ecosystem: "crates.io"
  name: "russh"
  advisories: 29
  low: 6
  high: 7
  moderate: 16
  latest: "2026-11-13"
---

# russh

Security advisories reviewed by GitHub for the crates.io package russh: 29 advisories (7 high, 16 moderate, 6 low), most recently published 2026-11-13. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=crates.io&q=russh>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-9264-jvgf-6w2f](https://github.com/advisories/GHSA-9264-jvgf-6w2f) (CVE-2026-128087) | LOW | russh kex_done: Shared-secret callback runs before server host-key verification | introduced 0.55.0, fixed 0.65.1 | 0.65.1 | 2026-11-13 |
| [GHSA-736f-c93q-9fwx](https://github.com/advisories/GHSA-736f-c93q-9fwx) (CVE-2026-128088) | LOW | russh try_sign: asynchronous confirmation can sign after agent lock | introduced 0.65.0, fixed 0.65.1; versions 0.65.0 | 0.65.1 | 2026-11-13 |
| [GHSA-vp5q-ff62-jwqv](../../2026/10/GHSA-vp5q-ff62-jwqv.md) (CVE-2026-116794) | HIGH | russh: Agent server never calls \`Agent:\:confirm\`, so keys added with the confirm constraint (\`ssh-add -c\`) sign without confirmation | introduced 0, fixed 0.65 | 0.65 | 2026-10-30 |
| [GHSA-fw5c-8223-6h42](https://github.com/advisories/GHSA-fw5c-8223-6h42) (CVE-2026-116774) | MODERATE | russh: peer-declared zero maximum packet size permanently stalls channel writes (silent AsyncWrite hang) | introduced 0.60.0, fixed 0.65 | 0.65 | 2026-10-30 |
| [GHSA-9wfm-jcj8-jfv9](https://github.com/advisories/GHSA-9wfm-jcj8-jfv9) (CVE-2026-116696) | LOW | russh's SSH agent server is susceptible to unbound allocations via repeated SSH_AGENT_CONSTRAIN_CONFIRM messages | introduced 0, fixed 0.65.0 | 0.65.0 | 2026-10-30 |
| [GHSA-4p9f-7p9m-5vfg](https://github.com/advisories/GHSA-4p9f-7p9m-5vfg) (CVE-2026-116773) | MODERATE | russh's SSH client is susceptible to unbounded allocations via EXT_INFO packets | introduced 0, fixed 0.65 | 0.65 | 2026-10-30 |
| [GHSA-4wc5-f2rc-q74m](https://github.com/advisories/GHSA-4wc5-f2rc-q74m) (CVE-2026-111061) | MODERATE | russh: Unbounded memory allocation in agent protocol server via crafted constraint records | introduced 0, fixed 0.64.1 | 0.64.1 | 2026-10-19 |
| [GHSA-j7h2-66j4-ghjf](https://github.com/advisories/GHSA-j7h2-66j4-ghjf) (CVE-2026-111062) | LOW | A russh SSH server accepts a publickey authentication whose signature uses a different algorithm than the one named in the request | introduced 0.34.0-beta.1, fixed 0.64.0 | 0.64.0 | 2026-10-19 |
| [GHSA-35g8-35p8-c8fw](https://github.com/advisories/GHSA-35g8-35p8-c8fw) (CVE-2026-102821) | MODERATE | Russh: Unbounded memory exhaustion via CHANNEL_OPEN flood during a client-stalled rekey | introduced 0, fixed 0.63.2 | 0.63.2 | 2026-09-30 |
| [GHSA-p8qx-h547-fjw9](https://github.com/advisories/GHSA-p8qx-h547-fjw9) (CVE-2026-102822) | LOW | russh: negotiating a MAC-requiring block cipher (CTR/CBC) with mac=none causes a slice-index-out-of-range panic | introduced 0, fixed 0.63.1 | 0.63.1 | 2026-09-30 |
| [GHSA-47hw-gvq5-r2gm](https://github.com/advisories/GHSA-47hw-gvq5-r2gm) (CVE-2026-102823) | HIGH | russh: Client-side channel-scoped Handler callbacks fire for channel IDs the client never opened | introduced 0, fixed 0.63.1 | 0.63.1 | 2026-09-30 |
| [GHSA-w3jg-pjxf-73p4](https://github.com/advisories/GHSA-w3jg-pjxf-73p4) (CVE-2026-102824) | MODERATE | Russh: Missing X25519 zero-point validation in hybrid ML-KEM key exchange | introduced 0, fixed 0.63.0 | 0.63.0 | 2026-09-30 |
| [GHSA-g6xm-f9xp-qq35](https://github.com/advisories/GHSA-g6xm-f9xp-qq35) (CVE-2026-102825) | LOW | Russh: Configured server auth-attempt cap is not enforced in the USERAUTH_REQUEST runtime path | introduced 0, fixed 0.62.6 | 0.62.6 | 2026-09-30 |
| [GHSA-m65r-rprj-r5rg](https://github.com/advisories/GHSA-m65r-rprj-r5rg) (CVE-2026-68930) | MODERATE | Russh: Channel-scoped server callbacks can be reached without an open channel | introduced 0, fixed 0.62.5 | 0.62.5 | 2026-08-03 |
| [GHSA-g9hv-x236-4qp3](https://github.com/advisories/GHSA-g9hv-x236-4qp3) (CVE-2026-73429) | MODERATE | Russh: client wrong-length X25519 \`clone_from_slice\` panic (pre-auth DoS) | introduced 0, fixed 0.62.4 | 0.62.4 | 2026-07-24 |
| [GHSA-cqjc-rmpq-xprq](https://github.com/advisories/GHSA-cqjc-rmpq-xprq) (CVE-2026-73489) | MODERATE | Russh: Post-auth remote panic via pty-req with more than 130 terminal-mode records | introduced 0, fixed 0.62.4 | 0.62.4 | 2026-07-24 |
| [GHSA-5xvq-cp9x-6p6r](https://github.com/advisories/GHSA-5xvq-cp9x-6p6r) (CVE-2026-73430) | MODERATE | Russh: Pre-auth remote panic via all-zero Curve25519 peer public value (encode_mpint OOB) | introduced 0, fixed 0.62.4 | 0.62.4 | 2026-07-24 |
| [GHSA-4r3c-5hpg-58qr](https://github.com/advisories/GHSA-4r3c-5hpg-58qr) (CVE-2026-48110) | HIGH | Russh SSH message fields were decoded through allocation-first parsers before field-specific bounds | introduced 0.34.0, fixed 0.61.0 | 0.61.0 | 2026-06-11 |
| [GHSA-76r6-x97p-67vr](https://github.com/advisories/GHSA-76r6-x97p-67vr) (CVE-2026-48108) | MODERATE | Russh: SSH identification parsing accepted non-canonical client banners and did not bound pre-banner input | introduced 0.34.0-beta.1, fixed 0.61.0 | 0.61.0 | 2026-06-11 |
| [GHSA-g9g7-5cgw-6v28](https://github.com/advisories/GHSA-g9g7-5cgw-6v28) (CVE-2026-48107) | MODERATE | Russh: Unchecked keyboard-interactive prompt count in client auth path | introduced 0.37.0, fixed 0.61.0 | 0.61.0 | 2026-06-11 |
| [GHSA-hpv4-5h6f-wqr3](https://github.com/advisories/GHSA-hpv4-5h6f-wqr3) (CVE-2026-46705) | MODERATE | russh server userauth state is not reset when authentication principal changes | introduced 0.34.0-beta.1, fixed 0.61.0 | 0.61.0 | 2026-05-29 |
| [GHSA-wwx6-x28x-8259](https://github.com/advisories/GHSA-wwx6-x28x-8259) (CVE-2026-46702) | HIGH | russh: Post-decompression SSH packet size was not bounded, allowing remote oversized compressed packets | introduced 0.34.0, fixed 0.61.1 | 0.61.1 | 2026-05-29 |
| [GHSA-g9f8-wqj9-fjw5](https://github.com/advisories/GHSA-g9f8-wqj9-fjw5) (CVE-2026-46673) | HIGH | Russh: Unchecked CryptoVec allocation and growth handling is reachable | introduced 0, fixed 0.60.3 | 0.60.3 | 2026-05-21 |
| [GHSA-f5v4-2wr6-hqmg](https://github.com/advisories/GHSA-f5v4-2wr6-hqmg) (CVE-2026-42189) | HIGH | russh has pre-auth DoS via unbounded allocation in its keyboard-interactive auth handler | introduced 0, fixed 0.60.1 | 0.60.1 | 2026-04-24 |
| [GHSA-h5rc-j5f5-3gcm](https://github.com/advisories/GHSA-h5rc-j5f5-3gcm) (CVE-2025-54804) | MODERATE | russh is missing overflow checks during channel windows adjust | introduced 0, fixed 0.54.1 | 0.54.1 | 2025-08-04 |
| [GHSA-vgvv-x7xg-6cqg](https://github.com/advisories/GHSA-vgvv-x7xg-6cqg) (CVE-2024-43410) | HIGH | Russh has an OOM Denial of Service due to allocation of untrusted amount | introduced 0, fixed 0.44.1 | 0.44.1 | 2024-08-14 |
| [GHSA-45x7-px36-x8w8](https://github.com/advisories/GHSA-45x7-px36-x8w8) (CVE-2023-48795) | MODERATE | Prefix Truncation Attack against ChaCha20-Poly1305 and Encrypt-then-MAC aka Terrapin | introduced 0, fixed 0.40.2 | 0.40.2 | 2023-12-18 |
| [GHSA-cqvm-j2r2-hwpg](https://github.com/advisories/GHSA-cqvm-j2r2-hwpg) (CVE-2023-28113) | MODERATE | russh may use insecure Diffie-Hellman keys | introduced 0, fixed 0.36.2 | 0.36.2 | 2023-03-17 |
| [GHSA-cqvm-j2r2-hwpg](https://github.com/advisories/GHSA-cqvm-j2r2-hwpg) (CVE-2023-28113) | MODERATE | russh may use insecure Diffie-Hellman keys | introduced 0.37.0, fixed 0.37.1 | 0.37.1 | 2023-03-17 |
