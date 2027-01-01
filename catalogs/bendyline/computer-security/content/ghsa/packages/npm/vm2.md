---
id: "ghsa-package-npm-vm2"
title: "vm2"
aliases:
  - "npm/vm2"
  - "vm2 (npm)"
  - "pkg:npm/vm2"
ghsaPackage:
  ecosystem: "npm"
  name: "vm2"
  advisories: 112
  critical: 75
  high: 19
  moderate: 16
  low: 2
  latest: "2026-12-22"
---

# vm2

Security advisories reviewed by GitHub for the npm package vm2: 112 advisories (75 critical, 19 high, 16 moderate, 2 low), most recently published 2026-12-22. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=vm2>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-6454-5x88-m6jw](../../2026/12/GHSA-6454-5x88-m6jw.md) (CVE-2026-93606) | CRITICAL | vm2 host Promise species handling allows sandbox escape | introduced 0, fixed 3.12.1 | 3.12.1 | 2026-12-22 |
| [GHSA-j89j-5m6r-cr2q](../../2026/12/GHSA-j89j-5m6r-cr2q.md) (CVE-2026-93603) | CRITICAL | vm2: Sandbox escape to host RCE via nullish this-receiver on non-strict host function | introduced 0, fixed 3.12.1 | 3.12.1 | 2026-12-22 |
| [GHSA-pq68-rvw4-xp4r](../../2026/10/GHSA-pq68-rvw4-xp4r.md) (CVE-2026-93605) | CRITICAL | vm2 contains a sandbox escape vulnerability | introduced 0, fixed 3.12.1 | 3.12.1 | 2026-10-07 |
| [GHSA-5h3f-q97h-ccvc](../../2026/10/GHSA-5h3f-q97h-ccvc.md) (CVE-2026-100721) | CRITICAL | vm2: NodeVM custom resolution bypasses external path boundaries | introduced 0, fixed 3.12.2 | 3.12.2 | 2026-10-05 |
| [GHSA-2v2p-6j97-cjg9](../../2026/10/GHSA-2v2p-6j97-cjg9.md) (CVE-2026-100722) | HIGH | vm2: Host Promise rejection from an exposed constructor can terminate the vm2 host process | introduced 0, fixed 3.12.2 | 3.12.2 | 2026-10-05 |
| [GHSA-489w-w794-jq94](https://github.com/advisories/GHSA-489w-w794-jq94) (CVE-2026-100723) | MODERATE | vm2: NodeVM zlib Buffers expose pooled host memory across the VM boundary | introduced 0, fixed 3.12.2 | 3.12.2 | 2026-10-05 |
| [GHSA-f8gf-w286-fmq2](../../2026/10/GHSA-f8gf-w286-fmq2.md) (CVE-2026-92959) | HIGH | vm2: \`allowAsync: false\` can be bypassed through Promise thenable assimilation in VM and NodeVM | introduced 0, fixed 3.11.8 | 3.11.8 | 2026-10-05 |
| [GHSA-88hf-g992-jg85](../../2026/10/GHSA-88hf-g992-jg85.md) (CVE-2026-92955) | CRITICAL | vm2: Sandbox Escape (NodeVM) | introduced 0, fixed 3.11.8 | 3.11.8 | 2026-10-05 |
| [GHSA-gjq8-xm47-88rc](../../2026/10/GHSA-gjq8-xm47-88rc.md) (CVE-2026-92954) | CRITICAL | vm2: Host-returned Promise rejection can bypass vm2's unhandled-rejection hardening and terminate the host process | introduced 3.10.0, fixed 3.11.8 | 3.11.8 | 2026-10-05 |
| [GHSA-3vgf-8m4q-q4qr](../../2026/10/GHSA-3vgf-8m4q-q4qr.md) (CVE-2026-92953) | CRITICAL | vm2: Default VM can mutate host TypedArray and ArrayBuffer intrinsics after the host-prototype pollution fix | introduced 3.11.0, fixed 3.11.8 | 3.11.8 | 2026-10-05 |
| [GHSA-x965-fc75-jpqh](../../2026/10/GHSA-x965-fc75-jpqh.md) (CVE-2026-92934) | CRITICAL | vm2 sandbox escape to host RCE via revisited host-wrapped AggregateError bypassing Error sanitization cycle short-circuit | introduced 0, fixed 3.11.8 | 3.11.8 | 2026-10-05 |
| [GHSA-r273-hxvj-fxhp](https://github.com/advisories/GHSA-r273-hxvj-fxhp) (CVE-2026-92933) | MODERATE | vm2: util.getCallSites() bypasses GHSA-v27g-jcqj-v8rw host-frame redaction, leaks host call stack | introduced 0, fixed 3.11.8 | 3.11.8 | 2026-10-05 |
| [GHSA-x6m4-chr9-cg97](https://github.com/advisories/GHSA-x6m4-chr9-cg97) (CVE-2026-92936) | MODERATE | vm2 leaks absolute host filesystem paths to sandbox code via error stack formatting | introduced 3.11.0, fixed 3.11.7 | 3.11.7 | 2026-10-05 |
| [GHSA-r4fx-v8hh-22mv](../../2026/10/GHSA-r4fx-v8hh-22mv.md) (CVE-2026-92942) | HIGH | vm2: timeout Option Bypass via FinalizationRegistry Cleanup Callback (Unbounded Host Event-Loop Block) | introduced 0, fixed 3.11.7 | 3.11.7 | 2026-10-05 |
| [GHSA-j3hm-6rg5-mchv](../../2026/10/GHSA-j3hm-6rg5-mchv.md) (CVE-2026-92946) | CRITICAL | vm2: NodeVM \`require.external\` without an explicit \`require.root\` grants unrestricted host filesystem access and full RCE | introduced 0, fixed 3.11.7 | 3.11.7 | 2026-10-05 |
| [GHSA-fcqc-726x-5wfc](../../2026/10/GHSA-fcqc-726x-5wfc.md) (CVE-2026-92947) | CRITICAL | vm2: Sandboxed code can read and write host-realm memory via Node's shared Buffer pool | introduced 0, fixed 3.11.7 | 3.11.7 | 2026-10-05 |
| [GHSA-wjwh-qqvp-g4p4](../../2026/10/GHSA-wjwh-qqvp-g4p4.md) (CVE-2026-92956) | CRITICAL | vm2 sandbox escape via WebAssembly.compileStreaming Promise species bypass | introduced 3.10.1, fixed 3.11.7 | 3.11.7 | 2026-10-05 |
| [GHSA-jf8q-945g-9q4c](https://github.com/advisories/GHSA-jf8q-945g-9q4c) (CVE-2026-92952) | MODERATE | vm2: Incomplete nodejs.\* symbol filtering lets sandbox override host WebStream state checks | introduced 3.11.4, fixed 3.11.7 | 3.11.7 | 2026-10-01 |
| [GHSA-qhwx-74w5-xhxq](https://github.com/advisories/GHSA-qhwx-74w5-xhxq) (CVE-2026-92948) | CRITICAL | vm2: NodeVM builtin allowlist bypass via node\:test.run() execArgv allows sandbox escape | introduced 3.9.6, fixed 3.11.7 | 3.11.7 | 2026-10-01 |
| [GHSA-jxxv-8r27-vm4p](https://github.com/advisories/GHSA-jxxv-8r27-vm4p) (CVE-2026-92950) | HIGH | vm2 CLI provides no sandbox isolation - host-realm require() is reachable from sandboxed scripts | introduced 0, fixed 3.11.7 | 3.11.7 | 2026-10-01 |
| [GHSA-h85j-hv3c-qfgq](https://github.com/advisories/GHSA-h85j-hv3c-qfgq) (CVE-2026-92940) | CRITICAL | vm2 exposes host HTTPS credentials and TLS traffic through globalAgent | introduced 3.11.3, fixed 3.11.7 | 3.11.7 | 2026-10-01 |
| [GHSA-c48m-32m9-vx93](https://github.com/advisories/GHSA-c48m-32m9-vx93) (CVE-2026-92951) | CRITICAL | vm2 Custom Module Resolver Can Bypass the External Package Allowlist by Loading a Colliding Host Package | introduced 0, fixed 3.11.7 | 3.11.7 | 2026-10-01 |
| [GHSA-6rh5-qq4q-97xh](https://github.com/advisories/GHSA-6rh5-qq4q-97xh) (CVE-2026-92958) | HIGH | vm2: NodeVM builtin denylist bypass via fs/promises despite -fs, allowing host filesystem writes | introduced 0, fixed 3.11.7 | 3.11.7 | 2026-10-01 |
| [GHSA-8686-vhfx-7r3j](https://github.com/advisories/GHSA-8686-vhfx-7r3j) (CVE-2026-92957) | CRITICAL | vm2: NodeVM node:-prefixed negative builtin deny bypass exposes child_process | introduced 0, fixed 3.11.7 | 3.11.7 | 2026-10-01 |
| [GHSA-633r-hq9m-c4ff](https://github.com/advisories/GHSA-633r-hq9m-c4ff) (CVE-2026-92949) | MODERATE | vm2: vm.freeze()/vm.readonly() bypass via accessor descriptor | introduced 3.9.6, fixed 3.11.7 | 3.11.7 | 2026-10-01 |
| [GHSA-8hr7-r645-pc6w](https://github.com/advisories/GHSA-8hr7-r645-pc6w) (CVE-2026-92935) | CRITICAL | vm2: NodeVM nesting guard accepts array-shaped require and permits host RCE | introduced 3.11.4, fixed 3.11.7 | 3.11.7 | 2026-10-01 |
| [GHSA-647f-g98j-qq25](https://github.com/advisories/GHSA-647f-g98j-qq25) (CVE-2026-92937) | CRITICAL | vm2: GHSA-m283-3h24-438v fix bypass leads to host RCE via call/apply indirection | introduced 3.11.6, fixed 3.11.7; versions 3.11.6 | 3.11.7 | 2026-10-01 |
| [GHSA-6w8r-xxw2-g3hx](https://github.com/advisories/GHSA-6w8r-xxw2-g3hx) (CVE-2026-92938) | CRITICAL | vm2 allows a sandboxed plugin to execute native code through \`node\:sqlite\` | introduced 3.11.3, fixed 3.11.7 | 3.11.7 | 2026-10-01 |
| [GHSA-46pr-c5wc-xffx](https://github.com/advisories/GHSA-46pr-c5wc-xffx) (CVE-2026-92939) | CRITICAL | vm2 crypto builtin loads attacker native code through setEngine | introduced 3.11.3, fixed 3.11.7 | 3.11.7 | 2026-10-01 |
| [GHSA-27g9-p43v-cw3v](https://github.com/advisories/GHSA-27g9-p43v-cw3v) (CVE-2026-92944) | CRITICAL | vm2 sandbox escape on Node.js 26 through a stale PromiseThenLookupChain protector | introduced 3.10.2, fixed 3.11.7 | 3.11.7 | 2026-10-01 |
| [GHSA-98xx-8mx4-x7cm](https://github.com/advisories/GHSA-98xx-8mx4-x7cm) (CVE-2026-92941) | CRITICAL | vm2 NodeVM can replace the host process TLS trust store | introduced 3.11.3, fixed 3.11.7 | 3.11.7 | 2026-10-01 |
| [GHSA-7q3f-wx44-378m](https://github.com/advisories/GHSA-7q3f-wx44-378m) (CVE-2026-92945) | MODERATE | vm2: External module allowlist uses a raw prefix test, so a prefix-sharing sibling package is treated as allowlisted | introduced 0, fixed 3.11.7 | 3.11.7 | 2026-10-01 |
| [GHSA-43rv-jrfh-9mrr](https://github.com/advisories/GHSA-43rv-jrfh-9mrr) (withdrawn) | MODERATE | Duplicate Advisory: vm2: NodeVM zlib Buffers expose pooled host memory across the VM boundary | introduced 0, fixed 3.12.2 | 3.12.2 | 2026-09-27 |
| [GHSA-7rr2-8fr3-fjqx](https://github.com/advisories/GHSA-7rr2-8fr3-fjqx) (withdrawn) | HIGH | Duplicate Advisory: vm2: Host Promise rejection from an exposed constructor can terminate the vm2 host process | introduced 0, fixed 3.12.2 | 3.12.2 | 2026-09-27 |
| [GHSA-c9wr-qm7p-p6vc](https://github.com/advisories/GHSA-c9wr-qm7p-p6vc) (withdrawn) | CRITICAL | Duplicate Advisory: vm2: NodeVM custom resolution bypasses external path boundaries | introduced 0, fixed 3.12.2 | 3.12.2 | 2026-09-27 |
| [GHSA-9hxx-m5g2-2q3h](https://github.com/advisories/GHSA-9hxx-m5g2-2q3h) (withdrawn) | CRITICAL | Duplicate Advisory: vm2 contains a sandbox escape vulnerability | introduced 0, fixed 3.12.1 | 3.12.1 | 2026-09-18 |
| [GHSA-q84h-7qfg-c6j8](https://github.com/advisories/GHSA-q84h-7qfg-c6j8) (withdrawn) | CRITICAL | Duplicate Advisory: vm2 host Promise species handling allows sandbox escape | introduced 0 |  | 2026-09-18 |
| [GHSA-2mqq-5j76-f3c6](https://github.com/advisories/GHSA-2mqq-5j76-f3c6) (withdrawn) | CRITICAL | Duplicate Advisory: vm2 sandbox escape through a nullish receiver on exposed non-strict host functions | introduced 0 |  | 2026-09-18 |
| [GHSA-28q4-xrqh-9479](https://github.com/advisories/GHSA-28q4-xrqh-9479) (withdrawn) | CRITICAL | Duplicate Advisory: vm2: NodeVM node:-prefixed negative builtin deny bypass exposes child_process | introduced 0, last_affected 3.11.6 |  | 2026-09-17 |
| [GHSA-538q-xxpg-6h4r](https://github.com/advisories/GHSA-538q-xxpg-6h4r) (withdrawn) | CRITICAL | Duplicate Advisory: vm2 sandbox escape via WebAssembly.compileStreaming Promise species bypass | introduced 3.10.1, last_affected 3.11.6 |  | 2026-09-17 |
| [GHSA-5v7w-95g5-pj6q](https://github.com/advisories/GHSA-5v7w-95g5-pj6q) (withdrawn) | CRITICAL | Duplicate Advisory: Default VM can mutate host TypedArray and ArrayBuffer intrinsics after the host-prototype pollution fix | introduced 3.11.0, last_affected 3.11.7 |  | 2026-09-17 |
| [GHSA-6fvh-fgmg-3x7v](https://github.com/advisories/GHSA-6fvh-fgmg-3x7v) (withdrawn) | CRITICAL | Duplicate Advisory: vm2 Custom Module Resolver Can Bypass the External Package Allowlist by Loading a Colliding Host Package | introduced 0, last_affected 3.11.6 |  | 2026-09-17 |
| [GHSA-7c3p-84r8-h79q](https://github.com/advisories/GHSA-7c3p-84r8-h79q) (withdrawn) | HIGH | Duplicate Advisory: vm2: NodeVM builtin denylist bypass via fs/promises despite -fs, allowing host filesystem writes | introduced 0, last_affected 3.11.6 |  | 2026-09-17 |
| [GHSA-9538-79j2-h62h](https://github.com/advisories/GHSA-9538-79j2-h62h) (withdrawn) | HIGH | Duplicate Advisory: \`allowAsync: false\` can be bypassed through Promise thenable assimilation in VM and NodeVM | introduced 0, last_affected 3.11.7 |  | 2026-09-17 |
| [GHSA-9f3g-34x8-92jc](https://github.com/advisories/GHSA-9f3g-34x8-92jc) (withdrawn) | MODERATE | Duplicate Advisory: vm2: vm.freeze()/vm.readonly() bypass via accessor descriptor | introduced 3.9.6, last_affected 3.11.6 |  | 2026-09-17 |
| [GHSA-gg6f-mhqm-f7gp](https://github.com/advisories/GHSA-gg6f-mhqm-f7gp) (withdrawn) | CRITICAL | Duplicate Advisory: Sandbox Escape (NodeVM) | introduced 0, last_affected 3.11.7 |  | 2026-09-17 |
| [GHSA-hc6q-4vvg-jf79](https://github.com/advisories/GHSA-hc6q-4vvg-jf79) (withdrawn) | CRITICAL | Duplicate Advisory: vm2 CLI provides no sandbox isolation - host-realm require() is reachable from sandboxed scripts | introduced 0, last_affected 3.11.6 |  | 2026-09-17 |
| [GHSA-hmpr-c9rf-qcrf](https://github.com/advisories/GHSA-hmpr-c9rf-qcrf) (withdrawn) | HIGH | Duplicate Advisory: Incomplete nodejs.\* symbol filtering lets sandbox override host WebStream state checks | introduced 3.11.4, last_affected 3.11.6 |  | 2026-09-17 |
| [GHSA-mgj2-jqjq-q8gg](https://github.com/advisories/GHSA-mgj2-jqjq-q8gg) (withdrawn) | CRITICAL | Duplicate Advisory: vm2: Host-returned Promise rejection can bypass vm2's unhandled-rejection hardening and terminate the host process | introduced 3.10.0, last_affected 3.11.7 |  | 2026-09-17 |
| [GHSA-29x6-9qh5-83gg](https://github.com/advisories/GHSA-29x6-9qh5-83gg) (withdrawn) | CRITICAL | Duplicate Advisory: NodeVM \`require.external\` without an explicit \`require.root\` grants unrestricted host filesystem access and full RCE | introduced 0, last_affected 3.11.6 |  | 2026-09-17 |
| [GHSA-8mvv-mcc3-xwhh](https://github.com/advisories/GHSA-8mvv-mcc3-xwhh) (withdrawn) | LOW | Duplicate Advisory: External module allowlist uses a raw prefix test, so a prefix-sharing sibling package is treated as allowlisted | introduced 0, last_affected 3.11.6 |  | 2026-09-17 |
| [GHSA-wqg3-r97q-73xm](https://github.com/advisories/GHSA-wqg3-r97q-73xm) (withdrawn) | CRITICAL | Duplicate Advisory: NodeVM builtin allowlist bypass via node\:test.run() execArgv allows sandbox escape | introduced 3.9.6, last_affected 3.11.6 |  | 2026-09-17 |
| [GHSA-x5qg-8pq6-39h6](https://github.com/advisories/GHSA-x5qg-8pq6-39h6) (withdrawn) | CRITICAL | Duplicate Advisory: Sandboxed code can read and write host-realm memory via Node's shared Buffer pool | introduced 0, last_affected 3.11.6 |  | 2026-09-17 |
| [GHSA-xq74-c7jx-8w5j](https://github.com/advisories/GHSA-xq74-c7jx-8w5j) (withdrawn) | CRITICAL | Duplicate Advisory: vm2 NodeVM can replace the host process TLS trust store | introduced 3.11.3, last_affected 3.11.6 |  | 2026-09-17 |
| [GHSA-2vh9-cv26-p97m](https://github.com/advisories/GHSA-2vh9-cv26-p97m) (withdrawn) | MODERATE | Duplicate Advisory: vm2: util.getCallSites() bypasses GHSA-v27g host-frame redaction, leaks host call stack | introduced 0, last_affected 3.11.7 |  | 2026-09-17 |
| [GHSA-3f84-vwv5-r42g](https://github.com/advisories/GHSA-3f84-vwv5-r42g) (withdrawn) | CRITICAL | Duplicate Advisory: vm2: GHSA-m283-3h24-438v fix bypass leads to host RCE via call/apply indirection | versions 3.11.6 |  | 2026-09-17 |
| [GHSA-4xmw-hh9q-4q7c](https://github.com/advisories/GHSA-4xmw-hh9q-4q7c) (withdrawn) | CRITICAL | Duplicate Advisory: vm2 sandbox escape to host RCE via revisited host-wrapped AggregateError bypassing Error sanitization cycle short-circuit | introduced 0, last_affected 3.11.7 |  | 2026-09-17 |
| [GHSA-5843-9mh5-hhgw](https://github.com/advisories/GHSA-5843-9mh5-hhgw) (withdrawn) | CRITICAL | Duplicate Advisory: vm2 exposes host HTTPS credentials and TLS traffic through globalAgent | introduced 3.11.3, last_affected 3.11.6 |  | 2026-09-17 |
| [GHSA-63m2-qqch-jxv2](https://github.com/advisories/GHSA-63m2-qqch-jxv2) (withdrawn) | MODERATE | Duplicate Advisory: vm2 leaks absolute host filesystem paths to sandbox code via error stack formatting | introduced 3.11.0, last_affected 3.11.6 |  | 2026-09-17 |
| [GHSA-6jgm-4w45-vh8j](https://github.com/advisories/GHSA-6jgm-4w45-vh8j) (withdrawn) | CRITICAL | Duplicate Advisory: vm2 crypto builtin loads attacker native code through setEngine | introduced 3.11.3, last_affected 3.11.6 |  | 2026-09-17 |
| [GHSA-9fxx-mv6c-j5xp](https://github.com/advisories/GHSA-9fxx-mv6c-j5xp) (withdrawn) | CRITICAL | Duplicate Advisory: NodeVM nesting guard accepts array-shaped require and permits host RCE | introduced 3.11.4, last_affected 3.11.6 |  | 2026-09-17 |
| [GHSA-hwr5-cm8v-c76q](https://github.com/advisories/GHSA-hwr5-cm8v-c76q) (withdrawn) | CRITICAL | Duplicate Advisory: vm2 sandbox escape on Node.js 26 through a stale PromiseThenLookupChain protector | introduced 3.10.2, last_affected 3.11.6 |  | 2026-09-17 |
| [GHSA-m7cq-7f2q-f9fh](https://github.com/advisories/GHSA-m7cq-7f2q-f9fh) (withdrawn) | CRITICAL | Duplicate Advisory: vm2 3.11.6 allows a sandboxed plugin to execute native code through \`node\:sqlite\` | introduced 3.11.3, last_affected 3.11.6 |  | 2026-09-17 |
| [GHSA-vjcv-9j33-wj62](https://github.com/advisories/GHSA-vjcv-9j33-wj62) (withdrawn) | HIGH | Duplicate Advisory: vm2: timeout Option Bypass via FinalizationRegistry Cleanup Callback (Unbounded Host Event-Loop Block) | introduced 0, last_affected 3.11.6 |  | 2026-09-17 |
| [GHSA-v836-6xw4-9cx3](https://github.com/advisories/GHSA-v836-6xw4-9cx3) | HIGH | vm2 has Memory Exhaustion DoS via bufferAllocLimit Bypass | introduced 0, fixed 3.11.6 | 3.11.6 | 2026-08-17 |
| [GHSA-m5w8-4gq2-6f8x](https://github.com/advisories/GHSA-m5w8-4gq2-6f8x) | CRITICAL | vm2: NodeVM \`builtin: \['\*'\]\` exposes \`os\` and \`dns\` — process-wide observability reads AND writes that hijack the host (sibling class of GHSA-9g8x-92q2-p28f) | introduced 0, fixed 3.11.6 | 3.11.6 | 2026-08-17 |
| [GHSA-cfcw-xp6x-25gj](https://github.com/advisories/GHSA-cfcw-xp6x-25gj) (CVE-2026-47698) | CRITICAL | vm2: Sandbox Breakout Using Dangerous Host Proto Mutators | introduced 0, fixed 3.11.6 | 3.11.6 | 2026-08-17 |
| [GHSA-m283-3h24-438v](https://github.com/advisories/GHSA-m283-3h24-438v) (CVE-2026-47686) | CRITICAL | VM2 has Missing Error.cause Sanitization that Enables Sandbox Escape to RCE | introduced 0, fixed 3.11.6 | 3.11.6 | 2026-08-17 |
| [GHSA-gmc2-2x9w-cgh9](https://github.com/advisories/GHSA-gmc2-2x9w-cgh9) (CVE-2026-47683) | HIGH | vm2's bufferAllocLimit cap bypassed by Buffer.concat and Buffer.from arrayLike | introduced 0, fixed 3.11.6 | 3.11.6 | 2026-08-17 |
| [GHSA-9g8x-92q2-p28f](https://github.com/advisories/GHSA-9g8x-92q2-p28f) (CVE-2026-47141) | MODERATE | NodeVM observability builtins leak host process and HTTP request data | introduced 0, fixed 3.11.4 | 3.11.4 | 2026-05-29 |
| [GHSA-r9pm-gxmw-wv6p](https://github.com/advisories/GHSA-r9pm-gxmw-wv6p) (CVE-2026-47139) | HIGH | NodeVM network builtin exclusions bypass via internal \_http_client and \_http_server | introduced 0, fixed 3.11.4 | 3.11.4 | 2026-05-29 |
| [GHSA-rp36-8xq3-r6c4](https://github.com/advisories/GHSA-rp36-8xq3-r6c4) (CVE-2026-47140) | CRITICAL | NodeVM builtin denylist bypass via process and inspector/promises allows host code execution | introduced 0, fixed 3.11.4 | 3.11.4 | 2026-05-29 |
| [GHSA-6j2x-vhqr-qr7q](https://github.com/advisories/GHSA-6j2x-vhqr-qr7q) (CVE-2026-47210) | CRITICAL | vm2 sandbox escape via JSPI-backed Promise \`.finally()\` species bypass | introduced 0, fixed 3.11.4 | 3.11.4 | 2026-05-29 |
| [GHSA-m4wx-m65x-ghrr](https://github.com/advisories/GHSA-m4wx-m65x-ghrr) (CVE-2026-47137) | CRITICAL | vm2 has a CVE-2023-37903 patch bypass: nesting\:true without explicit require still allows full RCE | introduced 0, fixed 3.11.4 | 3.11.4 | 2026-05-29 |
| [GHSA-c4cf-2hgv-2qv6](https://github.com/advisories/GHSA-c4cf-2hgv-2qv6) (CVE-2026-47209) | HIGH | vm2's Bridge Proxy set trap ignores receiver parameter, enabling host object property injection via prototype chain | introduced 0, fixed 3.11.4 | 3.11.4 | 2026-05-29 |
| [GHSA-m5q2-4fm3-vfqp](https://github.com/advisories/GHSA-m5q2-4fm3-vfqp) (CVE-2026-47135) | HIGH | vm2 has a sandbox escape via unblocked cross-realm Symbol.for keys + missing bridge write-trap symbol checks | introduced 0, fixed 3.11.4 | 3.11.4 | 2026-05-29 |
| [GHSA-76w7-j9cq-rx2j](https://github.com/advisories/GHSA-76w7-j9cq-rx2j) (CVE-2026-47208) | CRITICAL | vm2 is Vulnerable to Sandbox Breakout Through Promise Species | introduced 0, fixed 3.11.4 | 3.11.4 | 2026-05-29 |
| [GHSA-q3fm-4wcw-g57x](https://github.com/advisories/GHSA-q3fm-4wcw-g57x) | LOW | vm2 setup-sandbox.js violates Defense Invariant #11 in stack-trace formatter | introduced 0, fixed 3.11.4 | 3.11.4 | 2026-05-29 |
| [GHSA-v6mx-mf47-r5wg](https://github.com/advisories/GHSA-v6mx-mf47-r5wg) (CVE-2026-47131) | CRITICAL | vm2 has a Sandbox Escape issue | introduced 0, fixed 3.11.4 | 3.11.4 | 2026-05-29 |
| [GHSA-248r-7h7q-cr24](https://github.com/advisories/GHSA-248r-7h7q-cr24) (CVE-2026-45411) | CRITICAL | vm2 Has a Sandbox Breakout Using Async Generator | introduced 0, fixed 3.11.3 | 3.11.3 | 2026-05-14 |
| [GHSA-2cm2-m3w5-gp2f](https://github.com/advisories/GHSA-2cm2-m3w5-gp2f) | MODERATE | vm2 has access to \`VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL\` | introduced 0, fixed 3.11.2 | 3.11.2 | 2026-05-08 |
| [GHSA-9vg3-4rfj-wgcm](https://github.com/advisories/GHSA-9vg3-4rfj-wgcm) (CVE-2026-44009) | CRITICAL | vm2 has Sandbox Breakout Through Null Proto Exception | introduced 0, fixed 3.11.2 | 3.11.2 | 2026-05-08 |
| [GHSA-9qj6-qjgg-37qq](https://github.com/advisories/GHSA-9qj6-qjgg-37qq) (CVE-2026-44008) | CRITICAL | vm2 has sandbox breakout via \`neutralizeArraySpeciesBatch\` | introduced 0, fixed 3.11.2 | 3.11.2 | 2026-05-08 |
| [GHSA-8hg8-63c5-gwmx](https://github.com/advisories/GHSA-8hg8-63c5-gwmx) (CVE-2026-44007) | CRITICAL | vm2 NodeVM \`nesting: true\` bypasses \`require: false\` allowing sandbox escape and arbitrary OS command execution | introduced 0, fixed 3.11.1 | 3.11.1 | 2026-05-07 |
| [GHSA-cp6g-6699-wx9c](https://github.com/advisories/GHSA-cp6g-6699-wx9c) (CVE-2026-43998) | HIGH | vm2 has a NodeVM require.root bypass via symlink traversal that allows sandbox escape | introduced 3.10.5, fixed 3.11.0; versions 3.10.5 | 3.11.0 | 2026-05-07 |
| [GHSA-wp5r-2gw5-m7q7](https://github.com/advisories/GHSA-wp5r-2gw5-m7q7) (CVE-2026-44003) | MODERATE | vm2's Transformer Fast-Path Bypass Exposes Internal State Variable | introduced 0, fixed 3.11.0 | 3.11.0 | 2026-05-07 |
| [GHSA-v27g-jcqj-v8rw](https://github.com/advisories/GHSA-v27g-jcqj-v8rw) (CVE-2026-44002) | MODERATE | vm2 is Vulnerable to Host File Path Disclosure via Stack Trace Information Leak | introduced 0, fixed 3.11.0 | 3.11.0 | 2026-05-07 |
| [GHSA-mpf8-4hx2-7cjg](https://github.com/advisories/GHSA-mpf8-4hx2-7cjg) (CVE-2026-44000) | MODERATE | vm2 Host Promise Resolution Preserves Object Identity Across Sandbox Boundary | introduced 0, fixed 3.11.0 | 3.11.0 | 2026-05-07 |
| [GHSA-6785-pvv7-mvg7](https://github.com/advisories/GHSA-6785-pvv7-mvg7) (CVE-2026-44004) | HIGH | vm2 Sandbox Access to Host Buffer.alloc Allows timeout Bypass Resulting in Memory Exhaustion | introduced 0, fixed 3.11.0 | 3.11.0 | 2026-05-07 |
| [GHSA-hw58-p9xv-2mjh](https://github.com/advisories/GHSA-hw58-p9xv-2mjh) (CVE-2026-44001) | HIGH | vm2 has a Sandbox Escape via Promise Constructor Unhandled Rejection (Process Crash DoS) | introduced 0, fixed 3.11.0 | 3.11.0 | 2026-05-07 |
| [GHSA-947f-4v7f-x2v8](https://github.com/advisories/GHSA-947f-4v7f-x2v8) (CVE-2026-43999) | CRITICAL | vm2 has a NodeVM builtin allowlist bypass via \`module\` builtin's \`Module.\_load\` that allows sandbox escape | introduced 3.10.5, fixed 3.11.0; versions 3.10.5 | 3.11.0 | 2026-05-07 |
| [GHSA-vwrp-x96c-mhwq](https://github.com/advisories/GHSA-vwrp-x96c-mhwq) (CVE-2026-44005) | CRITICAL | vm2: Mutable Proxies for Host Intrinsic Prototypes Allows Sandbox Escape | introduced 3.9.6, fixed 3.11.0 | 3.11.0 | 2026-05-07 |
| [GHSA-47x8-96vw-5wg6](https://github.com/advisories/GHSA-47x8-96vw-5wg6) (CVE-2026-43997) | CRITICAL | vm2 Access to Host Object Enables Sandbox Escape | introduced 0, fixed 3.11.0 | 3.11.0 | 2026-05-07 |
| [GHSA-qcp4-v2jj-fjx8](https://github.com/advisories/GHSA-qcp4-v2jj-fjx8) (CVE-2026-44006) | CRITICAL | vm2 has a Sandbox Escape Vulnerability | introduced 0, fixed 3.11.0 | 3.11.0 | 2026-05-07 |
| [GHSA-ffh4-j6h5-pg66](https://github.com/advisories/GHSA-ffh4-j6h5-pg66) (CVE-2026-26956) | CRITICAL | VM2 Has a WASM Sandbox Escape | introduced 0, fixed 3.10.5 | 3.10.5 | 2026-05-05 |
| [GHSA-55hx-c926-fr95](https://github.com/advisories/GHSA-55hx-c926-fr95) (CVE-2026-26332) | CRITICAL | VM2 Has a Sandbox Escape Issue via SuppressedError | introduced 0, fixed 3.11.0 | 3.11.0 | 2026-05-05 |
| [GHSA-v37h-5mfm-c47c](https://github.com/advisories/GHSA-v37h-5mfm-c47c) (CVE-2026-24781) | CRITICAL | VM2 Has Sandbox Breakout Through Inspect Function | introduced 0, fixed 3.11.0 | 3.11.0 | 2026-05-05 |
| [GHSA-qvjj-29qf-hp7p](https://github.com/advisories/GHSA-qvjj-29qf-hp7p) (CVE-2026-24120) | CRITICAL | VM2 Has Sandbox Breakout Through Promise Species | introduced 0, fixed 3.10.5 | 3.10.5 | 2026-05-05 |
| [GHSA-grj5-jjm8-h35p](https://github.com/advisories/GHSA-grj5-jjm8-h35p) (CVE-2026-24118) | CRITICAL | VM2 Sandbox Breakout Through \_\_lookupGetter\_\_ | introduced 0, fixed 3.11.0 | 3.11.0 | 2026-05-04 |
| [GHSA-99p7-6v5w-7xg8](https://github.com/advisories/GHSA-99p7-6v5w-7xg8) (CVE-2026-22709) | CRITICAL | vm2 has a Sandbox Escape | introduced 0, fixed 3.10.2 | 3.10.2 | 2026-01-26 |
| [GHSA-cchq-frgv-rjh5](https://github.com/advisories/GHSA-cchq-frgv-rjh5) (CVE-2023-37466) | CRITICAL | vm2 Sandbox Escape vulnerability | introduced 0, fixed 3.10.0 | 3.10.0 | 2023-07-13 |
| [GHSA-g644-9gfx-q4q4](https://github.com/advisories/GHSA-g644-9gfx-q4q4) (CVE-2023-37903) | CRITICAL | vm2 Sandbox Escape vulnerability | introduced 0, last_affected 3.9.19 |  | 2023-07-13 |
| [GHSA-p5gc-c584-jj6v](https://github.com/advisories/GHSA-p5gc-c584-jj6v) (CVE-2023-32313) | MODERATE | vm2 vulnerable to Inspect Manipulation | introduced 0, fixed 3.9.18 | 3.9.18 | 2023-05-17 |
| [GHSA-whpj-8f3w-67p5](https://github.com/advisories/GHSA-whpj-8f3w-67p5) (CVE-2023-32314) | CRITICAL | vm2 Sandbox Escape vulnerability | introduced 0, fixed 3.9.18 | 3.9.18 | 2023-05-15 |
| [GHSA-ch3r-j5x3-6q2m](https://github.com/advisories/GHSA-ch3r-j5x3-6q2m) (CVE-2023-30547) | CRITICAL | vm2 Sandbox Escape vulnerability | introduced 0, fixed 3.9.17 | 3.9.17 | 2023-04-20 |
| [GHSA-xj72-wvfv-8985](https://github.com/advisories/GHSA-xj72-wvfv-8985) (CVE-2023-29199) | CRITICAL | vm2 Sandbox Escape vulnerability | introduced 0, fixed 3.9.16 | 3.9.16 | 2023-04-12 |
| [GHSA-7jxr-cg7f-gpgv](https://github.com/advisories/GHSA-7jxr-cg7f-gpgv) (CVE-2023-29017) | CRITICAL | vm2 vulnerable to sandbox escape | introduced 0, fixed 3.9.15 | 3.9.15 | 2023-04-07 |
| [GHSA-4w2j-2rg4-5mjw](https://github.com/advisories/GHSA-4w2j-2rg4-5mjw) (CVE-2022-25893) | CRITICAL | vm2 vulnerable to Arbitrary Code Execution | introduced 0, fixed 3.9.10 | 3.9.10 | 2022-12-21 |
| [GHSA-mrgp-mrhc-5jrq](https://github.com/advisories/GHSA-mrgp-mrhc-5jrq) (CVE-2022-36067) | CRITICAL | vm2 vulnerable to Sandbox Escape resulting in Remote Code Execution on host | introduced 0, fixed 3.9.11 | 3.9.11 | 2022-09-28 |
| [GHSA-wf5x-cr3r-xr77](https://github.com/advisories/GHSA-wf5x-cr3r-xr77) (CVE-2019-10761) | HIGH | vm2 before 3.6.11 vulnerable to sandbox escape | introduced 0, fixed 3.6.11 | 3.6.11 | 2022-07-14 |
| [GHSA-6pw2-5hjv-9pf7](https://github.com/advisories/GHSA-6pw2-5hjv-9pf7) (CVE-2021-23555) | CRITICAL | Sandbox bypass in vm2 | introduced 0, fixed 3.9.6 | 3.9.6 | 2022-02-12 |
| [GHSA-rjf2-j2r6-q8gr](https://github.com/advisories/GHSA-rjf2-j2r6-q8gr) (CVE-2021-23449) | CRITICAL | Prototype Pollution in vm2 | introduced 0, fixed 3.9.4 | 3.9.4 | 2021-10-19 |
