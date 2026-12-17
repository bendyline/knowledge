---
id: "ghsa-package-pypi-picklescan"
title: "picklescan"
aliases:
  - "PyPI/picklescan"
  - "picklescan (PyPI)"
  - "pkg:pypi/picklescan"
ghsaPackage:
  ecosystem: "PyPI"
  name: "picklescan"
  advisories: 87
  high: 38
  critical: 17
  moderate: 32
  latest: "2026-06-26"
---

# picklescan

Security advisories reviewed by GitHub for the PyPI package picklescan: 87 advisories (17 critical, 38 high, 32 moderate), most recently published 2026-06-26. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=picklescan>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-mq7r-vm99-p7vx](https://github.com/advisories/GHSA-mq7r-vm99-p7vx) (withdrawn) | HIGH | Duplicate Advisory : Picklescan is missing detection when calling built-in python idlelib.pyshell.ModifiedInterpreter.runcode | introduced 0, fixed 0.0.30 | 0.0.30 | 2026-06-26 |
| [GHSA-g7vj-qw6x-g3p8](https://github.com/advisories/GHSA-g7vj-qw6x-g3p8) (withdrawn) | CRITICAL | Duplicate Advisory: PickleScan has multiple stdlib modules with direct RCE not in blocklist | introduced 0, fixed 1.0.4 | 1.0.4 | 2026-06-23 |
| [GHSA-gq8p-2329-gh3x](https://github.com/advisories/GHSA-gq8p-2329-gh3x) (withdrawn) | HIGH | Duplicate Advisory: Picklescan has a missing detection when calling built-in python idlelib.autocomplete.AutoComplete.fetch_completions | introduced 0, fixed 0.0.29 | 0.0.29 | 2026-06-23 |
| [GHSA-mg57-j93w-g3c7](https://github.com/advisories/GHSA-mg57-j93w-g3c7) (withdrawn) | HIGH | Duplicate Advisory: Picklescan has a missing detection when calling built-in python profile.Profile.runctx | introduced 0, fixed 0.0.29 | 0.0.29 | 2026-06-23 |
| [GHSA-q8qp-8jq6-78mc](https://github.com/advisories/GHSA-q8qp-8jq6-78mc) (withdrawn) | HIGH | Duplicate Advisory: Picklescan missing detection when calling pytorch function torch.jit.unsupported_tensor_ops.execWrapper | introduced 0, fixed 0.0.28 | 0.0.28 | 2026-06-23 |
| [GHSA-x36p-c636-788x](https://github.com/advisories/GHSA-x36p-c636-788x) (withdrawn) | HIGH | Duplicate Advisory: Picklescan is vulnerable to RCE through missing detection when calling numpy.f2py.crackfortran.myeval | introduced 0, fixed 0.0.33 | 0.0.33 | 2026-06-23 |
| [GHSA-8mc5-7w9m-fqv6](https://github.com/advisories/GHSA-8mc5-7w9m-fqv6) (withdrawn) | HIGH | Duplicate Advisory: Picklescan is missing detection when calling built-in python idlelib.pyshell.ModifiedInterpreter.runcommand | introduced 0, fixed 0.0.30 | 0.0.30 | 2026-06-21 |
| [GHSA-fcqg-3mwf-cfcf](https://github.com/advisories/GHSA-fcqg-3mwf-cfcf) (withdrawn) | HIGH | Duplicate Advisory: Picklescan is missing detection when calling built-in Python cProfile.runctx | introduced 0, fixed 0.0.30 | 0.0.30 | 2026-06-21 |
| [GHSA-fh2f-24rh-r2vq](https://github.com/advisories/GHSA-fh2f-24rh-r2vq) (withdrawn) | HIGH | Duplicate Advisory: Picklescan missing detection when calling built-in python library function timeit.timeit() | introduced 0, fixed 0.0.25 | 0.0.25 | 2026-06-21 |
| [GHSA-qvp4-q2p5-22gg](https://github.com/advisories/GHSA-qvp4-q2p5-22gg) (withdrawn) | HIGH | Duplicate Advisory: Picklescan missing detection when calling pytorch function torch.utils.\_config_module.load_config | introduced 0, fixed 0.0.28 | 0.0.28 | 2026-06-21 |
| [GHSA-4mpj-78p6-rj59](https://github.com/advisories/GHSA-4mpj-78p6-rj59) (withdrawn) | CRITICAL | Duplicate Advisory: PickleScan's profile.run blocklist mismatch allows exec() bypass | introduced 0 |  | 2026-06-17 |
| [GHSA-5v23-73v4-w2fp](https://github.com/advisories/GHSA-5v23-73v4-w2fp) (withdrawn) | HIGH | Duplicate Advisory: picklescan has Arbitrary file read using \`io.FileIO\` | introduced 0, fixed 0.0.35 | 0.0.35 | 2026-06-17 |
| [GHSA-82fg-2r99-h7v6](https://github.com/advisories/GHSA-82fg-2r99-h7v6) (withdrawn) | CRITICAL | Duplicate Advisory: PickleScan's pkgutil.resolve_name has a universal blocklist bypass | introduced 0, fixed 1.0.4 | 1.0.4 | 2026-06-17 |
| [GHSA-cc5p-54x3-hcf8](https://github.com/advisories/GHSA-cc5p-54x3-hcf8) (withdrawn) | HIGH | Duplicate Advisory: Picklescan (scan_pytorch) Bypass via dynamic eval MAGIC_NUMBER | introduced 0 |  | 2026-06-17 |
| [GHSA-j6c9-qvp8-699f](https://github.com/advisories/GHSA-j6c9-qvp8-699f) (withdrawn) | CRITICAL | Duplicate Advisory: picklescan missing detection by simple obfuscation of a \`builtins.eval\` call | introduced 0 |  | 2026-06-17 |
| [GHSA-5gp7-4733-2w2v](https://github.com/advisories/GHSA-5gp7-4733-2w2v) (withdrawn) | HIGH | Duplicate Advisory: Picklescan Bypasses Unsafe Globals Check using pty.spawn | introduced 0 |  | 2026-06-17 |
| [GHSA-5rph-q42j-36j9](https://github.com/advisories/GHSA-5rph-q42j-36j9) (withdrawn) | CRITICAL | Duplicate Advisory: Picklescan has pickle parsing logic flaw that leads to malicious pickle file bypass | introduced 0 |  | 2026-06-17 |
| [GHSA-6v84-v468-3c7f](https://github.com/advisories/GHSA-6v84-v468-3c7f) (withdrawn) | CRITICAL | Duplicate Advisory: Picklescan has Incomplete List of Disallowed Inputs | introduced 0 |  | 2026-06-17 |
| [GHSA-7f79-rvx6-vxc4](https://github.com/advisories/GHSA-7f79-rvx6-vxc4) (withdrawn) | CRITICAL | Duplicate Advisory: Picklescan does not block ctypes | introduced 0, fixed 0.0.33 | 0.0.33 | 2026-06-17 |
| [GHSA-rmpp-8wf5-xx5q](https://github.com/advisories/GHSA-rmpp-8wf5-xx5q) (withdrawn) | CRITICAL | Duplicate Advisory: Picklescan vulnerable to Arbitrary File Writing | introduced 0, fixed 0.0.33 | 0.0.33 | 2026-06-17 |
| [GHSA-g38g-8gr9-h9xp](https://github.com/advisories/GHSA-g38g-8gr9-h9xp) (CVE-2026-56315) | CRITICAL | PickleScan has multiple stdlib modules with direct RCE not in blocklist | introduced 0, fixed 1.0.4 | 1.0.4 | 2026-03-03 |
| [GHSA-vvpj-8cmc-gx39](https://github.com/advisories/GHSA-vvpj-8cmc-gx39) (CVE-2026-3490) | CRITICAL | PickleScan's pkgutil.resolve_name has a universal blocklist bypass | introduced 0, fixed 1.0.4 | 1.0.4 | 2026-03-03 |
| [GHSA-7wx9-6375-f5wh](https://github.com/advisories/GHSA-7wx9-6375-f5wh) (CVE-2026-53873) | CRITICAL | PickleScan's profile.run blocklist mismatch allows exec() bypass | introduced 0, fixed 1.0.4 | 1.0.4 | 2026-03-03 |
| [GHSA-97f8-7cmv-76j2](https://github.com/advisories/GHSA-97f8-7cmv-76j2) (CVE-2026-53875) | HIGH | Picklescan (scan_pytorch) Bypass via dynamic eval MAGIC_NUMBER | introduced 0, fixed 1.0.3 | 1.0.3 | 2026-02-18 |
| [GHSA-m7j5-r2p5-c39r](https://github.com/advisories/GHSA-m7j5-r2p5-c39r) | MODERATE | picklescan vulnerable to arbitrary file create using logging.FileHandler | introduced 0, fixed 1.0.1 | 1.0.1 | 2026-02-02 |
| [GHSA-9m3x-qqw2-h32h](https://github.com/advisories/GHSA-9m3x-qqw2-h32h) (CVE-2026-53874) | HIGH | picklescan missing detection by simple obfuscation of a \`builtins.eval\` call | introduced 0, fixed 1.0.1 | 1.0.1 | 2026-02-02 |
| [GHSA-9726-w42j-3qjr](https://github.com/advisories/GHSA-9726-w42j-3qjr) (CVE-2026-53872) | HIGH | picklescan has Arbitrary file read using \`io.FileIO\` | introduced 0, fixed 0.0.35 | 0.0.35 | 2026-01-08 |
| [GHSA-46h3-79wf-xr6c](https://github.com/advisories/GHSA-46h3-79wf-xr6c) | HIGH | Picklescan is vulnerable to RCE via missing detection when calling built-in python \_operator.attrgetter | introduced 0, fixed 0.0.34 | 0.0.34 | 2025-12-30 |
| [GHSA-955r-x9j8-7rhh](https://github.com/advisories/GHSA-955r-x9j8-7rhh) | HIGH | Picklescan is vulnerable to RCE via missing detection when calling built-in python \_operator.methodcaller | introduced 0, fixed 0.0.34 | 0.0.34 | 2025-12-30 |
| [GHSA-6556-fwc2-fg2p](https://github.com/advisories/GHSA-6556-fwc2-fg2p) (CVE-2025-71339) | MODERATE | Picklescan is vulnerable to RCE through missing detection when calling numpy.f2py.crackfortran.\_eval_length | introduced 0, fixed 0.0.33 | 0.0.33 | 2025-12-30 |
| [GHSA-rrxm-2pvv-m66x](https://github.com/advisories/GHSA-rrxm-2pvv-m66x) | HIGH | Picklescan is vulnerable to RCE via missing detection when calling numpy.f2py.crackfortran.getlincoef | introduced 0, fixed 0.0.33 | 0.0.33 | 2025-12-30 |
| [GHSA-cffc-mxrf-mhh4](https://github.com/advisories/GHSA-cffc-mxrf-mhh4) | MODERATE | Picklescan is vulnerable to RCE via missing detection when calling numpy.f2py.crackfortran.param_eval | introduced 0, fixed 0.0.33 | 0.0.33 | 2025-12-29 |
| [GHSA-3329-ghmp-jmv5](https://github.com/advisories/GHSA-3329-ghmp-jmv5) (CVE-2025-71365) | HIGH | Picklescan is vulnerable to RCE through missing detection when calling numpy.f2py.crackfortran.myeval | introduced 0, fixed 0.0.33 | 0.0.33 | 2025-12-29 |
| [GHSA-x843-g5mx-g377](https://github.com/advisories/GHSA-x843-g5mx-g377) | HIGH | Picklescan is vulnerable to RCE through missing detection when calling built-in python operator.methodcaller | introduced 0, fixed 0.0.33 | 0.0.33 | 2025-12-29 |
| [GHSA-r8g5-cgf2-4m4m](https://github.com/advisories/GHSA-r8g5-cgf2-4m4m) | HIGH | Picklescan missing detection when calling numpy.f2py.crackfortran.getlincoef | introduced 0, fixed 0.0.33 | 0.0.33 | 2025-12-29 |
| [GHSA-hgrh-qx5j-jfwx](https://github.com/advisories/GHSA-hgrh-qx5j-jfwx) (CVE-2025-71322) | HIGH | Picklescan Bypasses Unsafe Globals Check using pty.spawn | introduced 0, fixed 0.0.33 | 0.0.33 | 2025-12-29 |
| [GHSA-vqmv-47xg-9wpr](https://github.com/advisories/GHSA-vqmv-47xg-9wpr) | HIGH | Picklescan missing detection when calling pty.spawn | introduced 0, fixed 0.0.33 | 0.0.33 | 2025-12-29 |
| [GHSA-84r2-jw7c-4r5q](https://github.com/advisories/GHSA-84r2-jw7c-4r5q) (CVE-2025-71320) | HIGH | Picklescan has Incomplete List of Disallowed Inputs | introduced 0, fixed 0.0.33 | 0.0.33 | 2025-12-29 |
| [GHSA-4675-36f9-wf6r](https://github.com/advisories/GHSA-4675-36f9-wf6r) (CVE-2025-71323) | HIGH | Picklescan does not block ctypes | introduced 0, fixed 0.0.33 | 0.0.33 | 2025-12-29 |
| [GHSA-m273-6v24-x4m4](https://github.com/advisories/GHSA-m273-6v24-x4m4) (CVE-2025-71321) | HIGH | Picklescan vulnerable to Arbitrary File Writing | introduced 0, fixed 0.0.33 | 0.0.33 | 2025-12-29 |
| [GHSA-hf6h-9wq7-hmjg](https://github.com/advisories/GHSA-hf6h-9wq7-hmjg) (withdrawn) | CRITICAL | Duplicate Advisory: Picklescan is Vulnerable to Unsafe Globals Check Bypass through Subclass Imports | introduced 0, fixed 0.0.31 | 0.0.31 | 2025-09-17 |
| [GHSA-4vr7-g93g-cf6m](https://github.com/advisories/GHSA-4vr7-g93g-cf6m) (withdrawn) | CRITICAL | Duplicate Advisory: Picklescan: ZIP archive scan bypass is possible through non-exhaustive Cyclic Redundancy Check | introduced 0, fixed 0.0.31 | 0.0.31 | 2025-09-17 |
| [GHSA-j424-mc44-f4hj](https://github.com/advisories/GHSA-j424-mc44-f4hj) (withdrawn) | CRITICAL | Duplicate Advisory: Picklescan Bypass is Possible via File Extension Mismatch | introduced 0, fixed 0.0.31 | 0.0.31 | 2025-09-17 |
| [GHSA-jgw4-cr84-mqxg](https://github.com/advisories/GHSA-jgw4-cr84-mqxg) (CVE-2025-10155) | CRITICAL | Picklescan Bypass is Possible via File Extension Mismatch | introduced 0, fixed 0.0.31 | 0.0.31 | 2025-09-10 |
| [GHSA-mjqp-26hc-grxg](https://github.com/advisories/GHSA-mjqp-26hc-grxg) (CVE-2025-10156) | CRITICAL | Picklescan: ZIP archive scan bypass is possible through non-exhaustive Cyclic Redundancy Check | introduced 0, fixed 0.0.31 | 0.0.31 | 2025-09-10 |
| [GHSA-f7qq-56ww-84cr](https://github.com/advisories/GHSA-f7qq-56ww-84cr) (CVE-2025-10157) | CRITICAL | Picklescan is Vulnerable to Unsafe Globals Check Bypass through Subclass Imports | introduced 0, fixed 0.0.31 | 0.0.31 | 2025-09-10 |
| [GHSA-q77w-mwjj-7mqx](https://github.com/advisories/GHSA-q77w-mwjj-7mqx) | MODERATE | Picklescan is missing detection when calling built-in python library asyncio.unix_events.\_UnixSubprocessTransport.\_start | introduced 0, fixed 0.0.30 | 0.0.30 | 2025-08-26 |
| [GHSA-49gj-c84q-6qm9](https://github.com/advisories/GHSA-49gj-c84q-6qm9) | MODERATE | Picklescan is missing detection when calling built-in python cProfile.run | introduced 0, fixed 0.0.30 | 0.0.30 | 2025-08-26 |
| [GHSA-9w88-8rmg-7g2p](https://github.com/advisories/GHSA-9w88-8rmg-7g2p) (CVE-2025-71378) | MODERATE | Picklescan is missing detection when calling built-in Python cProfile.runctx | introduced 0, fixed 0.0.30 | 0.0.30 | 2025-08-26 |
| [GHSA-fqq6-7vqf-w3fg](https://github.com/advisories/GHSA-fqq6-7vqf-w3fg) | MODERATE | Picklescan is missing detection when calling built-in python doctest.debug_script | introduced 0, fixed 0.0.30 | 0.0.30 | 2025-08-26 |
| [GHSA-3gf5-cxq9-w223](https://github.com/advisories/GHSA-3gf5-cxq9-w223) (CVE-2025-71340) | HIGH | Picklescan is missing detection when calling built-in python idlelib.pyshell.ModifiedInterpreter.runcode | introduced 0, fixed 0.0.30 | 0.0.30 | 2025-08-26 |
| [GHSA-j343-8v2j-ff7w](https://github.com/advisories/GHSA-j343-8v2j-ff7w) (CVE-2025-71357) | HIGH | Picklescan is missing detection when calling built-in python idlelib.pyshell.ModifiedInterpreter.runcommand | introduced 0, fixed 0.0.30 | 0.0.30 | 2025-08-26 |
| [GHSA-m869-42cg-3xwr](https://github.com/advisories/GHSA-m869-42cg-3xwr) | MODERATE | Picklescan is missing detection when calling built-in python idlelib.run.Executive.runcode | introduced 0, fixed 0.0.30 | 0.0.30 | 2025-08-26 |
| [GHSA-p9w7-82w4-7q8m](https://github.com/advisories/GHSA-p9w7-82w4-7q8m) | MODERATE | Picklescan is missing detection when calling built-in python lib2to3.pgen2.pgen.ParserGenerator.make_label | introduced 0, fixed 0.0.30 | 0.0.30 | 2025-08-26 |
| [GHSA-xp4f-hrf8-rxw7](https://github.com/advisories/GHSA-xp4f-hrf8-rxw7) (CVE-2025-71344) | HIGH | Picklescan is missing detection when calling built-in python ensurepip.\_run_pip | introduced 0, fixed 0.0.30 | 0.0.30 | 2025-08-26 |
| [GHSA-4whj-rm5r-c2v8](https://github.com/advisories/GHSA-4whj-rm5r-c2v8) | MODERATE | Picklescan is missing detection when calling pytorch function torch.utils.bottleneck.\_\_main\_\_.run_autograd_prof | introduced 0, fixed 0.0.30 | 0.0.30 | 2025-08-26 |
| [GHSA-9xph-j2h6-g47v](https://github.com/advisories/GHSA-9xph-j2h6-g47v) | MODERATE | Picklescan has a missing detection when calling built-in python library idlelib.calltip.get_entity | introduced 0, fixed 0.0.29 | 0.0.29 | 2025-08-26 |
| [GHSA-8r4j-24qv-fmq9](https://github.com/advisories/GHSA-8r4j-24qv-fmq9) (CVE-2025-71361) | HIGH | Picklescan has a missing detection when calling built-in python idlelib.calltip.Calltip | introduced 0, fixed 0.0.29 | 0.0.29 | 2025-08-26 |
| [GHSA-cj3c-v495-4xqh](https://github.com/advisories/GHSA-cj3c-v495-4xqh) | MODERATE | Picklescan has a missing detection when calling built-in python code.InteractiveInterpreter | introduced 0, fixed 0.0.29 | 0.0.29 | 2025-08-26 |
| [GHSA-7cq8-mj8x-j263](https://github.com/advisories/GHSA-7cq8-mj8x-j263) (CVE-2025-71376) | HIGH | Picklescan has a missing detection when calling built-in python idlelib.autocomplete.AutoComplete.fetch_completions | introduced 0, fixed 0.0.29 | 0.0.29 | 2025-08-26 |
| [GHSA-6w4w-5w54-rjvr](https://github.com/advisories/GHSA-6w4w-5w54-rjvr) (CVE-2025-71358) | HIGH | Picklescan has a missing detection when calling built-in python idlelib.autocomplete.AutoComplete.get_entity | introduced 0, fixed 0.0.29 | 0.0.29 | 2025-08-26 |
| [GHSA-3vg9-h568-4w9m](https://github.com/advisories/GHSA-3vg9-h568-4w9m) (CVE-2025-71354) | HIGH | Picklescan has a missing detection when calling built-in python idlelib.debugobj.ObjectTreeItem | introduced 0, fixed 0.0.29 | 0.0.29 | 2025-08-26 |
| [GHSA-f54q-57x4-jg88](https://github.com/advisories/GHSA-f54q-57x4-jg88) | MODERATE | Picklescan has a missing detection when calling built-in python lib2to3.pgen2.grammar.Grammar.loads | introduced 0, fixed 0.0.29 | 0.0.29 | 2025-08-26 |
| [GHSA-6vqj-c2q5-j97w](https://github.com/advisories/GHSA-6vqj-c2q5-j97w) (CVE-2025-71341) | HIGH | Picklescan has a missing detection when calling built-in python profile.Profile.runctx | introduced 0, fixed 0.0.29 | 0.0.29 | 2025-08-26 |
| [GHSA-x696-vm39-cp64](https://github.com/advisories/GHSA-x696-vm39-cp64) | MODERATE | Picklescan has a missing detection when calling built-in python profile.Profile.run | introduced 0, fixed 0.0.29 | 0.0.29 | 2025-08-26 |
| [GHSA-g344-hcph-8vgg](https://github.com/advisories/GHSA-g344-hcph-8vgg) | MODERATE | Picklescan has a missing detection when calling built-in python trace.Trace.runctx | introduced 0, fixed 0.0.29 | 0.0.29 | 2025-08-26 |
| [GHSA-5qwp-399c-mjwf](https://github.com/advisories/GHSA-5qwp-399c-mjwf) | MODERATE | Picklescan has a missing detection when calling built-in python trace.Trace.run | introduced 0, fixed 0.0.29 | 0.0.29 | 2025-08-26 |
| [GHSA-vv6j-3g6g-2pvj](https://github.com/advisories/GHSA-vv6j-3g6g-2pvj) (CVE-2025-71348) | HIGH | Picklescan is missing detection when calling pytorch function torch.utils.\_config_module.load_config | introduced 0, fixed 0.0.28 | 0.0.28 | 2025-08-22 |
| [GHSA-vr7h-p6mm-wpmh](https://github.com/advisories/GHSA-vr7h-p6mm-wpmh) (CVE-2025-71370) | HIGH | Picklescan missing detection when calling pytorch function torch.jit.unsupported_tensor_ops.execWrapper | introduced 0, fixed 0.0.28 | 0.0.28 | 2025-08-22 |
| [GHSA-h3qp-7fh3-f8h4](https://github.com/advisories/GHSA-h3qp-7fh3-f8h4) | MODERATE | Picklescan missing detection when calling pytorch function torch.utils.data.datapipes.utils.decoder.basichandlers | introduced 0, fixed 0.0.28 | 0.0.28 | 2025-08-22 |
| [GHSA-f745-w6jp-hpxx](https://github.com/advisories/GHSA-f745-w6jp-hpxx) | MODERATE | Picklescan missing detection when calling pytorch function torch.utils.collect_env.run | introduced 0, fixed 0.0.28 | 0.0.28 | 2025-08-22 |
| [GHSA-f4x7-rfwp-v3xw](https://github.com/advisories/GHSA-f4x7-rfwp-v3xw) | MODERATE | Picklescan missing detection when calling pytorch function torch.fx.experimental.symbolic_shapes.ShapeEnv.evaluate_guards_expression | introduced 0, fixed 0.0.28 | 0.0.28 | 2025-08-22 |
| [GHSA-86cj-95qr-2p4f](https://github.com/advisories/GHSA-86cj-95qr-2p4f) | MODERATE | Picklescan missing detection when calling pytorch function torch.\_dynamo.guards.GuardBuilder.get | introduced 0, fixed 0.0.28 | 0.0.28 | 2025-08-22 |
| [GHSA-4r9r-ch6f-vxmx](https://github.com/advisories/GHSA-4r9r-ch6f-vxmx) | MODERATE | Picklescan missing detection when calling pytorch function torch.utils.bottleneck.\_\_main\_\_.run_cprofile | introduced 0, fixed 0.0.28 | 0.0.28 | 2025-08-22 |
| [GHSA-9gvj-pp9x-gcfr](https://github.com/advisories/GHSA-9gvj-pp9x-gcfr) (CVE-2025-71325) | HIGH | Picklescan has pickle parsing logic flaw that leads to malicious pickle file bypass | introduced 0, fixed 0.0.27 | 0.0.27 | 2025-08-12 |
| [GHSA-4p4h-9gvq-7xfg](https://github.com/advisories/GHSA-4p4h-9gvq-7xfg) (withdrawn) | MODERATE | Duplicate Advisory: Picklescan Vulnerable to Exfiltration via DNS via linecache and ssl.get_server_certificate | introduced 0 |  | 2025-04-24 |
| [GHSA-v7x6-rv5q-mhwc](https://github.com/advisories/GHSA-v7x6-rv5q-mhwc) (CVE-2025-71351) | MODERATE | Picklescan missing detection when calling built-in python library function timeit.timeit() | introduced 0, fixed 0.0.25 | 0.0.25 | 2025-04-07 |
| [GHSA-fj43-3qmq-673f](https://github.com/advisories/GHSA-fj43-3qmq-673f) | MODERATE | Picklescan failed to detect to some unsafe global function in Numpy library | introduced 0, fixed 0.0.25 | 0.0.25 | 2025-04-07 |
| [GHSA-93mv-x874-956g](https://github.com/advisories/GHSA-93mv-x874-956g) (CVE-2025-46417) | HIGH | Picklescan Vulnerable to Exfiltration via DNS via linecache and ssl.get_server_certificate | introduced 0, fixed 0.0.25 | 0.0.25 | 2025-04-07 |
| [GHSA-7q5r-7gvp-wc82](https://github.com/advisories/GHSA-7q5r-7gvp-wc82) (CVE-2025-1944) | MODERATE | Zip Exploit Crashes Picklescan But Not PyTorch | introduced 0, fixed 0.0.23 | 0.0.23 | 2025-03-10 |
| [GHSA-w8jq-xcqf-f792](https://github.com/advisories/GHSA-w8jq-xcqf-f792) (CVE-2025-1945) | MODERATE | Zip Flag Bit Exploit Crashes Picklescan But Not PyTorch | introduced 0, fixed 0.0.23 | 0.0.23 | 2025-03-10 |
| [GHSA-2fh4-gpch-vqv4](https://github.com/advisories/GHSA-2fh4-gpch-vqv4) (withdrawn) | MODERATE | Duplicate Advisory: Zip Flag Bit Exploit Crashes Picklescan But Not PyTorch | introduced 0, fixed 0.0.23 | 0.0.23 | 2025-03-10 |
| [GHSA-w6mr-mj53-x258](https://github.com/advisories/GHSA-w6mr-mj53-x258) (withdrawn) | MODERATE | Duplicate Advisory: Zip Exploit Crashes Picklescan But Not PyTorch | introduced 0, fixed 0.0.23 | 0.0.23 | 2025-03-10 |
| [GHSA-hw34-rqc5-h2gm](https://github.com/advisories/GHSA-hw34-rqc5-h2gm) (withdrawn) | MODERATE | Duplicate Advisory: Picklescan Allows Remote Code Execution via Malicious Pickle File Bypassing Static Analysis | introduced 0, last_affected 0.0.21 |  | 2025-03-03 |
| [GHSA-655q-fx9r-782v](https://github.com/advisories/GHSA-655q-fx9r-782v) (CVE-2025-1716) | MODERATE | Picklescan Allows Remote Code Execution via Malicious Pickle File Bypassing Static Analysis | introduced 0, fixed 0.0.22 | 0.0.22 | 2025-03-03 |
| [GHSA-769v-p64c-89pr](https://github.com/advisories/GHSA-769v-p64c-89pr) (CVE-2025-1889) | MODERATE | PyTorch Model Files Can Bypass Pickle Scanners via Unexpected Pickle Extensions | introduced 0, fixed 0.0.22 | 0.0.22 | 2025-03-03 |
| [GHSA-vr75-hjh9-7fr6](https://github.com/advisories/GHSA-vr75-hjh9-7fr6) (withdrawn) | MODERATE | Duplicate Advisory: Remote Code Execution via Malicious Pickle File Bypassing Static Analysis | introduced 0, last_affected 0.0.21 |  | 2025-03-03 |
