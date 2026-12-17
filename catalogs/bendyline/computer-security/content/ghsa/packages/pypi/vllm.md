---
id: "ghsa-package-pypi-vllm"
title: "vllm"
aliases:
  - "PyPI/vllm"
  - "vllm (PyPI)"
  - "pkg:pypi/vllm"
ghsaPackage:
  ecosystem: "PyPI"
  name: "vllm"
  advisories: 96
  low: 5
  moderate: 53
  high: 28
  critical: 10
  latest: "2026-10-28"
---

# vllm

Security advisories reviewed by GitHub for the PyPI package vllm: 96 advisories (10 critical, 28 high, 53 moderate, 5 low), most recently published 2026-10-28. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=vllm>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-vvpg-rrww-wpmh](https://github.com/advisories/GHSA-vvpg-rrww-wpmh) (CVE-2026-115917) | LOW | vLLM: Permissive default CORS origins allow cross-origin requests to the vLLM HTTP server | introduced 0, fixed 0.32.0 | 0.32.0 | 2026-10-28 |
| [GHSA-8397-8qf6-f2gm](https://github.com/advisories/GHSA-8397-8qf6-f2gm) (CVE-2026-115913) | MODERATE | vLLM: Phi-4 multimodal audio encoder materializes and retains full attention matrices: a single max-length audio OOM-crashes the vLLM engine | introduced 0, fixed 0.32.0 | 0.32.0 | 2026-10-28 |
| [GHSA-gq5q-89c7-vhvx](https://github.com/advisories/GHSA-gq5q-89c7-vhvx) (CVE-2026-115914) | MODERATE | vLLM DeepSeek-OCR image processing vulnerable to denial of service | introduced 0.11.1, fixed 0.32.0 | 0.32.0 | 2026-10-28 |
| [GHSA-h3rc-j82p-2c3h](../../2026/10/GHSA-h3rc-j82p-2c3h.md) (CVE-2026-115915) | HIGH | vLLM: Untrusted EPS inputs can trigger denial of service or Ghostscript RCE | introduced 0, fixed 0.32.0 | 0.32.0 | 2026-10-28 |
| [GHSA-6757-hggm-hp2w](../../2026/10/GHSA-6757-hggm-hp2w.md) (CVE-2026-115912) | HIGH | vLLM: Public multimodal SHM handle forgery reaches worker-side \`pickle.loads()\` with insecure serialization disabled | introduced 0, fixed 0.32.0 | 0.32.0 | 2026-10-28 |
| [GHSA-q97c-p368-75c4](https://github.com/advisories/GHSA-q97c-p368-75c4) (CVE-2026-115916) | MODERATE | vLLM: Out-of-vocabulary prompt token id passes input validation and triggers a CUDA device-side assert (engine crash / DoS) | introduced 0, fixed 0.32.0 | 0.32.0 | 2026-10-28 |
| [GHSA-x567-49g5-p4cf](https://github.com/advisories/GHSA-x567-49g5-p4cf) (CVE-2026-115918) | MODERATE | vLLM: Responses API bypasses trust_request_chat_template for chat_template_kwargs | introduced 0.16.0, fixed 0.32.0 | 0.32.0 | 2026-10-28 |
| [GHSA-542m-9234-8gvf](https://github.com/advisories/GHSA-542m-9234-8gvf) (CVE-2026-115911) | MODERATE | vLLM: DoS via unbounded chat_template Jinja2 rendering exhausts the renderer thread pool | introduced 0.19.0, fixed 0.32.0 | 0.32.0 | 2026-10-28 |
| [GHSA-h3rc-6mm3-gc2m](../../2026/10/GHSA-h3rc-6mm3-gc2m.md) (CVE-2026-114053) | HIGH | vLLM: Request-controlled mm_processor_kwargs.code_revision allows remote code execution | introduced 0.7.3, fixed 0.31.0 | 0.31.0 | 2026-10-27 |
| [GHSA-frvg-qw88-hww9](https://github.com/advisories/GHSA-frvg-qw88-hww9) (CVE-2026-94624) | MODERATE | vllm p2p never connected zmq_exhaustion | introduced 0, fixed 0.32.0 | 0.32.0 | 2026-10-27 |
| [GHSA-gx7p-2j49-hfq4](../../2026/10/GHSA-gx7p-2j49-hfq4.md) (CVE-2026-114055) | HIGH | vLLM : DoS via unvalidated mm_processor_kwargs in multimodal image processors (Isaac, InternVL, H2OVL, etc.) | introduced 0.7.3, fixed 0.31.0 | 0.31.0 | 2026-10-23 |
| [GHSA-p92p-rxj5-7p2x](https://github.com/advisories/GHSA-p92p-rxj5-7p2x) (CVE-2026-114050) | MODERATE | vLLM: Forged multimodal UUID + P0/P1 processor-cache eviction drift: unauthenticated remote crash of the whole vLLM engine | introduced 0, fixed 0.31.0 | 0.31.0 | 2026-10-23 |
| [GHSA-3cgq-c484-rx5j](../../2026/10/GHSA-3cgq-c484-rx5j.md) (withdrawn) | HIGH | Duplicate Advisory: vLLM 0.7.3 before 0.31.0 DoS via Unvalidated mm_processor_kwargs | introduced 0.7.3 |  | 2026-10-21 |
| [GHSA-f623-hjm8-5wg5](../../2026/10/GHSA-f623-hjm8-5wg5.md) (withdrawn) | CRITICAL | Duplicate Advisory: vLLM: Request-controlled mm_processor_kwargs.code_revision allows remote code execution | introduced 0.7.3, fixed 0.31.0 | 0.31.0 | 2026-10-21 |
| [GHSA-hfwf-hgvp-4rr8](../../2026/10/GHSA-hfwf-hgvp-4rr8.md) (withdrawn) | HIGH | Duplicate Advisory: vLLM vulnerable to remote denial of service through forged multimodal UUID cache desynchronization | introduced 0 |  | 2026-10-21 |
| [GHSA-ph3r-5jfg-f84f](https://github.com/advisories/GHSA-ph3r-5jfg-f84f) (CVE-2026-105753) | MODERATE | vLLM: Mirrored multimodal IPC caches desync after a rejected request — a later request reusing the same media hash trips a receiver assertion in the engine core | introduced 0, fixed 0.28.0 | 0.28.0 | 2026-10-06 |
| [GHSA-935w-9g4m-p28p](https://github.com/advisories/GHSA-935w-9g4m-p28p) (CVE-2026-105752) | LOW | vLLM: Harmony tool continuations drop \`cache_salt\` — restoring a cross-tenant prefix-cache membership oracle | introduced 0, fixed 0.30.0 | 0.30.0 | 2026-10-06 |
| [GHSA-x6mc-67gf-chw4](https://github.com/advisories/GHSA-x6mc-67gf-chw4) (CVE-2026-105758) | MODERATE | vLLM: Qwen2-VL / Qwen3-VL video samplers bound on request-controlled max_frames, which the num_frames ceiling does not reach | introduced 0.24.0, fixed 0.30.0 | 0.30.0 | 2026-10-05 |
| [GHSA-58v5-2m8f-94pr](https://github.com/advisories/GHSA-58v5-2m8f-94pr) (CVE-2026-105760) | MODERATE | vLLM: GLMGA video sampling permits request-driven CPU and memory exhaustion | introduced 0.23.0rc2, fixed 0.30.0 | 0.30.0 | 2026-10-05 |
| [GHSA-ph72-cqr5-qpp7](https://github.com/advisories/GHSA-ph72-cqr5-qpp7) (CVE-2026-105754) | MODERATE | vLLM: Scale-out disaggregated multimodal transport trusts caller-supplied features | introduced 0, fixed 0.30.0 | 0.30.0 | 2026-10-05 |
| [GHSA-85xf-c7hm-whqw](https://github.com/advisories/GHSA-85xf-c7hm-whqw) (CVE-2026-105757) | MODERATE | vLLM: Structured-output request errors escape the request boundary and terminate the shared EngineCore — engine-fatal denial of service (3 sites) | introduced 0, fixed 0.30.0 | 0.30.0 | 2026-10-05 |
| [GHSA-2phq-3phc-84px](https://github.com/advisories/GHSA-2phq-3phc-84px) (CVE-2026-105755) | MODERATE | vLLM: Flash late-interaction scoring caches query embeddings under a caller-controlled request id — cross-request integrity break and induced errors on \`/score\` and \`/rerank\` | introduced 0, fixed 0.30.0 | 0.30.0 | 2026-10-05 |
| [GHSA-2823-qmq8-rwvj](https://github.com/advisories/GHSA-2823-qmq8-rwvj) (CVE-2026-105756) | MODERATE | vLLM: Loose \`cache_salt\` validation lets a single request kill EngineCore on LMCache-MP deployments — uncaught downstream \`ValueError\` denial of service | introduced 0, fixed 0.30.0 | 0.30.0 | 2026-10-05 |
| [GHSA-8qpc-6rxx-4pxf](../../2026/09/GHSA-8qpc-6rxx-4pxf.md) (withdrawn) | HIGH | Duplicate Advisory: vllm p2p never connected zmq_exhaustion | introduced 0, fixed 0.30.0 | 0.30.0 | 2026-09-22 |
| [GHSA-8pw2-6jv3-mj5j](https://github.com/advisories/GHSA-8pw2-6jv3-mj5j) (CVE-2026-69147) | MODERATE | vLLM: Request-selected PyNvVideoCodec GPU decode bypasses static VRAM reservation | introduced 0, fixed 0.28.0 | 0.28.0 | 2026-09-17 |
| [GHSA-hcwq-8wjf-3gcr](https://github.com/advisories/GHSA-hcwq-8wjf-3gcr) (CVE-2026-57173) | MODERATE | vLLM: Unauthenticated audio decompression-bomb DoS in /v1/chat/completions | introduced 0, fixed 0.24.0 | 0.24.0 | 2026-09-16 |
| [GHSA-4hhp-h66f-j5j7](https://github.com/advisories/GHSA-4hhp-h66f-j5j7) (CVE-2026-73560) | MODERATE | vLLM: SSRF + arbitrary local file read in MiMoV2OmniMultiModalProcessor \`\_fetch_image\` and audio loader bypass MediaConnector protections | introduced 0, fixed 0.26.0 | 0.26.0 | 2026-09-08 |
| [GHSA-7m6h-x95x-82q5](https://github.com/advisories/GHSA-7m6h-x95x-82q5) (CVE-2026-73558) | MODERATE | vLLM: Cross-User Data Leak Vulnerability | introduced 0, fixed 0.27.0 | 0.27.0 | 2026-09-08 |
| [GHSA-pr7f-p5mw-fc87](https://github.com/advisories/GHSA-pr7f-p5mw-fc87) (CVE-2026-73557) | MODERATE | vLLM: Incomplete CVE-2025-62164 remediation can be bypassed by concurrent prompt parts | introduced 0.21.0, fixed 0.26.0 | 0.26.0 | 2026-09-04 |
| [GHSA-48jh-3gj7-fg8v](https://github.com/advisories/GHSA-48jh-3gj7-fg8v) (CVE-2026-73556) | MODERATE | vLLM: ReDoS via structured_outputs.regex in the lm-format-enforcer backend (no compile timeout) — missed sibling of GHSA-rwxx-mrjm-wc2m | introduced 0, fixed 0.26.0 | 0.26.0 | 2026-09-04 |
| [GHSA-hwrm-c4cx-rf4j](https://github.com/advisories/GHSA-hwrm-c4cx-rf4j) (CVE-2026-73555) | MODERATE | vLLM: Unauthenticated Internal Path and Username Disclosure via Validation Error Messages | introduced 0, fixed 0.26.0 | 0.26.0 | 2026-09-04 |
| [GHSA-8737-qx52-hjff](https://github.com/advisories/GHSA-8737-qx52-hjff) (CVE-2026-71486) | MODERATE | vLLM: Derender endpoints decode caller-supplied GenerateResponse token IDs without output bounds | introduced 0, fixed 0.26.0 | 0.26.0 | 2026-09-04 |
| [GHSA-87x5-vmc3-756j](https://github.com/advisories/GHSA-87x5-vmc3-756j) (CVE-2026-73559) | MODERATE | vLLM: Completion prompt lists fan out into unbounded engine requests | introduced 0.19.0, fixed 0.26.0 | 0.26.0 | 2026-08-13 |
| [GHSA-33cg-gxv8-3p8g](https://github.com/advisories/GHSA-33cg-gxv8-3p8g) (CVE-2026-55514) | HIGH | vLLM denial of service via prompt embeds on M-RoPE models | introduced 0.12.0, fixed 0.24.0 | 0.24.0 | 2026-07-20 |
| [GHSA-v82g-2437-67m2](https://github.com/advisories/GHSA-v82g-2437-67m2) (CVE-2026-55646) | MODERATE | vLLM: Speech-to-text upload size limit is enforced after full UploadFile read | introduced 0.22.0, fixed 0.24.0 | 0.24.0 | 2026-07-17 |
| [GHSA-rwxx-mrjm-wc2m](https://github.com/advisories/GHSA-rwxx-mrjm-wc2m) (CVE-2026-55574) | HIGH | vLLM: ReDoS via structured_outputs.regex compiled without timeout in xgrammar and outlines backends | introduced 0, fixed 0.24.0 | 0.24.0 | 2026-07-17 |
| [GHSA-8wr5-jm2h-8r4f](https://github.com/advisories/GHSA-8wr5-jm2h-8r4f) (CVE-2026-54234) | HIGH | vLLM has Remote DoS via Invalid Recovered Token Reinjection | introduced 0.17.1, fixed 0.24.0 | 0.24.0 | 2026-07-17 |
| [GHSA-6c4r-fmh3-7rh8](https://github.com/advisories/GHSA-6c4r-fmh3-7rh8) (CVE-2026-34760) | MODERATE | vLLM: Processing differential in multi-channel audio downmixing enables hidden-input/moderation bypass for audio models | introduced 0.5.5, fixed 0.18.0 | 0.18.0 | 2026-07-17 |
| [GHSA-78fp-cf4h-g36p](https://github.com/advisories/GHSA-78fp-cf4h-g36p) (withdrawn) | HIGH | Duplicate Advisory: vLLM introduced enhanced protection for CVE-2025-62164 | introduced 0.10.2, fixed 0.13.0 | 0.13.0 | 2026-06-20 |
| [GHSA-vfm7-4h43-gp6m](https://github.com/advisories/GHSA-vfm7-4h43-gp6m) (withdrawn) | MODERATE | Duplicate Advisory: vLLM Vulnerable to Regular Expression Denial of Service | introduced 0.6.3, fixed 0.9.0 | 0.9.0 | 2026-06-20 |
| [GHSA-x8xr-mj9x-6h7w](https://github.com/advisories/GHSA-x8xr-mj9x-6h7w) (withdrawn) | MODERATE | Duplicate Advisory: image EXIF Rotation & PNG tRNS Transparency Not Normalized, Causing Mismatch Between Model Input and Expectations | introduced 0.11.0, last_affected 0.23.0 |  | 2026-06-17 |
| [GHSA-6pr9-rp53-2pmc](https://github.com/advisories/GHSA-6pr9-rp53-2pmc) (CVE-2026-54233) | MODERATE | vLLM: OOM Denial of Service via Audio Decompression Bomb | introduced 0, fixed 0.24.0 | 0.24.0 | 2026-06-17 |
| [GHSA-hgg8-fqqc-vfmw](https://github.com/advisories/GHSA-hgg8-fqqc-vfmw) (CVE-2026-54236) | MODERATE | vLLM: incomplete CVE-2026-22778 fix leaks PIL repr addresses via Anthropic router | introduced 0, fixed 0.24.0 | 0.24.0 | 2026-06-17 |
| [GHSA-5jv2-g5wq-cmr4](https://github.com/advisories/GHSA-5jv2-g5wq-cmr4) (CVE-2026-53923) | MODERATE | vLLM: GGUF dequantize kernel int truncation exposes uninitialized GPU memory in multi-tenant serving | introduced 0.5.5, fixed 0.24.0 | 0.24.0 | 2026-06-17 |
| [GHSA-8jr5-v98p-w75m](https://github.com/advisories/GHSA-8jr5-v98p-w75m) (CVE-2026-12491) | MODERATE | vLLM: image EXIF Rotation & PNG tRNS Transparency Not Normalized, Causing Mismatch Between Model Input and Expectations | introduced 0.11.0, fixed 0.24.0 | 0.24.0 | 2026-06-17 |
| [GHSA-7h4p-rffg-7823](https://github.com/advisories/GHSA-7h4p-rffg-7823) (CVE-2026-54235) | MODERATE | vLLM: temperature=NaN and temperature=Infinity bypass validation and propagate to GPU kernels | introduced 0.8.5, fixed 0.24.0 | 0.24.0 | 2026-06-17 |
| [GHSA-94f4-hr76-p5j6](https://github.com/advisories/GHSA-94f4-hr76-p5j6) (CVE-2026-48746) | CRITICAL | vLLM: OpenAI auth bypass | introduced 0.3.0, fixed 0.22.0 | 0.22.0 | 2026-06-16 |
| [GHSA-q8gq-377p-jq3r](https://github.com/advisories/GHSA-q8gq-377p-jq3r) (CVE-2026-41523) | HIGH | vLLM: Security Check Bypass via assert Statement in Activation Function Loading Allows Arbitrary Code Execution | introduced 0, fixed 0.22.0 | 0.22.0 | 2026-06-16 |
| [GHSA-wcwg-c5fc-9vrc](https://github.com/advisories/GHSA-wcwg-c5fc-9vrc) (CVE-2026-5497) | HIGH | vLLM is vulnerable to an Out-of-Memory (OOM) Denial of Service (DoS) attack due to unbounded frame count processing in the \`VideoMediaIO.load_base64()\` method | introduced 0.8.0, fixed 0.19.0 | 0.19.0 | 2026-06-11 |
| [GHSA-3ww4-5jv9-j5gm](https://github.com/advisories/GHSA-3ww4-5jv9-j5gm) (CVE-2026-47155) | MODERATE | vLLM's Artifact Pin Decay allows pinned deployments to load unpinned code, weights, and processors | introduced 0, fixed 0.22.0 | 0.22.0 | 2026-06-10 |
| [GHSA-98f3-hwg4-4rf7](https://github.com/advisories/GHSA-98f3-hwg4-4rf7) (CVE-2026-9540) | MODERATE | vllm has Improper Resource Shutdown or Release | introduced 0, last_affected 0.19.0 |  | 2026-05-26 |
| [GHSA-83vm-p52w-f9pw](https://github.com/advisories/GHSA-83vm-p52w-f9pw) (CVE-2026-44223) | MODERATE | vLLM: extract_hidden_states speculative decoding crashes server on any request with penalty parameters | introduced 0.18.0, fixed 0.20.0 | 0.20.0 | 2026-05-06 |
| [GHSA-hpv8-x276-m59f](https://github.com/advisories/GHSA-hpv8-x276-m59f) (CVE-2026-44222) | MODERATE | vLLM Vulnerable to Remote DoS via Special-Token Placeholders | introduced 0.6.1, fixed 0.20.0 | 0.20.0 | 2026-05-05 |
| [GHSA-x368-4g9h-fvv4](https://github.com/advisories/GHSA-x368-4g9h-fvv4) (CVE-2026-7141) | LOW | vLLM makes Use of Uninitialized Resource | introduced 0, fixed 0.19.1 | 0.19.1 | 2026-04-27 |
| [GHSA-pq5c-rjhq-qp7p](https://github.com/advisories/GHSA-pq5c-rjhq-qp7p) (CVE-2026-34755) | MODERATE | vLLM: Denial of Service via Unbounded Frame Count in video/jpeg Base64 Processing | introduced 0.7.0, fixed 0.19.0 | 0.19.0 | 2026-04-03 |
| [GHSA-pf3h-qjgv-vcpr](https://github.com/advisories/GHSA-pf3h-qjgv-vcpr) (CVE-2026-34753) | MODERATE | vLLM: Server-Side Request Forgery (SSRF) in \`download_bytes_from_url \` | introduced 0.16.0, fixed 0.19.0 | 0.19.0 | 2026-04-03 |
| [GHSA-3mwp-wvh9-7528](https://github.com/advisories/GHSA-3mwp-wvh9-7528) (CVE-2026-34756) | MODERATE | vLLM: Unauthenticated OOM Denial of Service via Unbounded \`n\` Parameter in OpenAI API Server | introduced 0.1.0, fixed 0.19.0 | 0.19.0 | 2026-04-03 |
| [GHSA-7972-pg2x-xr59](https://github.com/advisories/GHSA-7972-pg2x-xr59) (CVE-2026-27893) | HIGH | vLLM has Hardcoded Trust Override in Model Files Enables RCE Despite Explicit User Opt-Out | introduced 0.10.1, fixed 0.18.0 | 0.18.0 | 2026-03-27 |
| [GHSA-v359-jj2v-j536](https://github.com/advisories/GHSA-v359-jj2v-j536) (CVE-2026-25960) | MODERATE | vLLM has SSRF Protection Bypass | introduced 0.15.1, fixed 0.17.0 | 0.17.0 | 2026-03-09 |
| [GHSA-4r2x-xpjr-7cvv](https://github.com/advisories/GHSA-4r2x-xpjr-7cvv) (CVE-2026-22778) | CRITICAL | vLLM has RCE In Video Processing | introduced 0.8.3, fixed 0.14.1 | 0.14.1 | 2026-02-02 |
| [GHSA-qh4c-xf7m-gxfc](https://github.com/advisories/GHSA-qh4c-xf7m-gxfc) (CVE-2026-24779) | HIGH | vLLM vulnerable to Server-Side Request Forgery (SSRF) through MediaConnector | introduced 0, fixed 0.14.1 | 0.14.1 | 2026-01-28 |
| [GHSA-2pc9-4j83-qjmr](https://github.com/advisories/GHSA-2pc9-4j83-qjmr) (CVE-2026-22807) | HIGH | vLLM affected by RCE via auto_map dynamic module loading during model initialization | introduced 0.10.1, fixed 0.14.0 | 0.14.0 | 2026-01-21 |
| [GHSA-grg2-63fw-f2qr](https://github.com/advisories/GHSA-grg2-63fw-f2qr) (CVE-2026-22773) | MODERATE | vLLM is vulnerable to DoS in Idefics3 vision models via image payload with ambiguous dimensions | introduced 0.6.4, fixed 0.12.0 | 0.12.0 | 2026-01-13 |
| [GHSA-mcmc-2m55-j8jj](https://github.com/advisories/GHSA-mcmc-2m55-j8jj) (CVE-2026-56340) | HIGH | vLLM introduced enhanced protection for CVE-2025-62164 | introduced 0.10.2, fixed 0.13.0 | 0.13.0 | 2026-01-08 |
| [GHSA-8fr4-5q9j-m8gm](https://github.com/advisories/GHSA-8fr4-5q9j-m8gm) (CVE-2025-66448) | HIGH | vLLM vulnerable to remote code execution via transformers_utils/get_config | introduced 0, fixed 0.11.1 | 0.11.1 | 2025-12-02 |
| [GHSA-69j4-grxj-j64p](https://github.com/advisories/GHSA-69j4-grxj-j64p) (CVE-2025-62426) | MODERATE | vLLM vulnerable to DoS via large Chat Completion or Tokenization requests with specially crafted \`chat_template_kwargs\` | introduced 0.5.5, fixed 0.11.1 | 0.11.1 | 2025-11-20 |
| [GHSA-pmqf-x6x8-p7qw](https://github.com/advisories/GHSA-pmqf-x6x8-p7qw) (CVE-2025-62372) | HIGH | vLLM vulnerable to DoS with incorrect shape of multimodal embedding inputs | introduced 0.5.5, fixed 0.11.1 | 0.11.1 | 2025-11-20 |
| [GHSA-mrw7-hf4f-83pf](https://github.com/advisories/GHSA-mrw7-hf4f-83pf) (CVE-2025-62164) | HIGH | vLLM deserialization vulnerability leading to DoS and potential RCE | introduced 0.10.2, fixed 0.11.1 | 0.11.1 | 2025-11-20 |
| [GHSA-3f6c-7fw2-ppm4](https://github.com/advisories/GHSA-3f6c-7fw2-ppm4) (CVE-2025-6242) | HIGH | vLLM is vulnerable to Server-Side Request Forgery (SSRF) through \`MediaConnector\` class | introduced 0.5.0, fixed 0.11.0 | 0.11.0 | 2025-10-07 |
| [GHSA-6fvq-23cw-5628](https://github.com/advisories/GHSA-6fvq-23cw-5628) (CVE-2025-61620) | MODERATE | vLLM: Resource-Exhaustion (DoS) through Malicious Jinja Template in OpenAI-Compatible Server | introduced 0.5.1, fixed 0.11.0 | 0.11.0 | 2025-10-07 |
| [GHSA-wr9h-g72x-mwhm](https://github.com/advisories/GHSA-wr9h-g72x-mwhm) (CVE-2025-59425) | HIGH | vLLM is vulnerable to timing attack at bearer auth | introduced 0, fixed 0.11.0 | 0.11.0 | 2025-10-07 |
| [GHSA-79j6-g2m3-jgfw](https://github.com/advisories/GHSA-79j6-g2m3-jgfw) (CVE-2025-9141) | HIGH | vLLM has remote code execution vulnerability in the tool call parser for Qwen3-Coder | introduced 0.10.0, fixed 0.10.1.1 | 0.10.1.1 | 2025-08-21 |
| [GHSA-rxc4-3w6r-4v47](https://github.com/advisories/GHSA-rxc4-3w6r-4v47) (CVE-2025-48956) | HIGH | vllm API endpoints vulnerable to Denial of Service Attacks | introduced 0.1.0, fixed 0.10.1.1 | 0.10.1.1 | 2025-08-21 |
| [GHSA-vrq3-r879-7m65](https://github.com/advisories/GHSA-vrq3-r879-7m65) (CVE-2025-48944) | MODERATE | vLLM Tool Schema allows DoS via Malformed pattern and type Fields | introduced 0.8.0, fixed 0.9.0 | 0.9.0 | 2025-05-28 |
| [GHSA-9hcf-v7m4-6m2j](https://github.com/advisories/GHSA-9hcf-v7m4-6m2j) (CVE-2025-48943) | MODERATE | vLLM allows clients to crash the openai server with invalid regex | introduced 0.8.0, fixed 0.9.0 | 0.9.0 | 2025-05-28 |
| [GHSA-6qc9-v4r8-22xg](https://github.com/advisories/GHSA-6qc9-v4r8-22xg) (CVE-2025-48942) | MODERATE | vLLM DOS: Remotely kill vllm over http with invalid JSON schema | introduced 0.8.0, fixed 0.9.0 | 0.9.0 | 2025-05-28 |
| [GHSA-c65p-x677-fgj6](https://github.com/advisories/GHSA-c65p-x677-fgj6) (CVE-2025-46722) | MODERATE | vLLM has a Weakness in MultiModalHasher Image Hashing Implementation | introduced 0.7.0, fixed 0.9.0 | 0.9.0 | 2025-05-28 |
| [GHSA-4qjh-9fv9-r85r](https://github.com/advisories/GHSA-4qjh-9fv9-r85r) (CVE-2025-46570) | LOW | Potential Timing Side-Channel Vulnerability in vLLM’s Chunk-Based Prefix Caching | introduced 0, fixed 0.9.0 | 0.9.0 | 2025-05-28 |
| [GHSA-j828-28rj-hfhp](https://github.com/advisories/GHSA-j828-28rj-hfhp) | MODERATE | vLLM vulnerable to Regular Expression Denial of Service | introduced 0.6.3, fixed 0.9.0 | 0.9.0 | 2025-05-28 |
| [GHSA-w6q7-j642-7c25](https://github.com/advisories/GHSA-w6q7-j642-7c25) (CVE-2025-48887) | MODERATE | vLLM has a Regular Expression Denial of Service (ReDoS, Exponential Complexity) Vulnerability in \`pythonic_tool_parser.py\` | introduced 0.6.4, fixed 0.9.0 | 0.9.0 | 2025-05-28 |
| [GHSA-hjq4-87xh-g4fv](https://github.com/advisories/GHSA-hjq4-87xh-g4fv) (CVE-2025-47277) | CRITICAL | vLLM Allows Remote Code Execution via PyNcclPipe Communication Service | introduced 0.6.5, fixed 0.8.5 | 0.8.5 | 2025-05-20 |
| [GHSA-9pcc-gvx5-r5wm](https://github.com/advisories/GHSA-9pcc-gvx5-r5wm) (CVE-2025-30165) | HIGH | Remote Code Execution Vulnerability in vLLM Multi-Node Cluster Configuration | introduced 0.5.2, fixed 0.10.0 | 0.10.0 | 2025-05-06 |
| [GHSA-vc6m-hm49-g9qg](https://github.com/advisories/GHSA-vc6m-hm49-g9qg) (CVE-2025-46560) | MODERATE | vLLM: Quadratic Time Complexity in Input Token Processing​ leads to denial of service | introduced 0.8.0, fixed 0.8.5 | 0.8.5 | 2025-04-29 |
| [GHSA-hj4w-hm2g-p6w5](https://github.com/advisories/GHSA-hj4w-hm2g-p6w5) (CVE-2025-32444) | CRITICAL | vLLM Vulnerable to Remote Code Execution via Mooncake Integration | introduced 0.6.5, fixed 0.8.5 | 0.8.5 | 2025-04-29 |
| [GHSA-9f8f-2vmf-885j](https://github.com/advisories/GHSA-9f8f-2vmf-885j) (CVE-2025-30202) | HIGH | Data exposure via ZeroMQ on multi-node vLLM deployment | introduced 0.5.2, fixed 0.8.5 | 0.8.5 | 2025-04-29 |
| [GHSA-ggpf-24jw-3fcw](https://github.com/advisories/GHSA-ggpf-24jw-3fcw) | CRITICAL | CVE-2025-24357 Malicious model remote code execution fix bypass with PyTorch \< 2.6.0 | introduced 0, fixed 0.8.0 | 0.8.0 | 2025-04-23 |
| [GHSA-hf3c-wxg2-49q9](https://github.com/advisories/GHSA-hf3c-wxg2-49q9) | MODERATE | vLLM vulnerable to Denial of Service by abusing xgrammar cache | introduced 0.6.5, fixed 0.8.4 | 0.8.4 | 2025-04-15 |
| [GHSA-cj47-qj6g-x7r4](https://github.com/advisories/GHSA-cj47-qj6g-x7r4) (CVE-2024-9053) | CRITICAL | vLLM allows Remote Code Execution by Pickle Deserialization via AsyncEngineRPCServer() RPC server entrypoints | introduced 0, last_affected 0.6.0 |  | 2025-03-20 |
| [GHSA-pgr7-mhp5-fgjp](https://github.com/advisories/GHSA-pgr7-mhp5-fgjp) (CVE-2024-9052) | CRITICAL | vLLM deserialization vulnerability in vllm.distributed.GroupCoordinator.recv_object | introduced 0, last_affected 0.8.1 |  | 2025-03-20 |
| [GHSA-5vqr-wprc-cpp7](https://github.com/advisories/GHSA-5vqr-wprc-cpp7) (CVE-2024-11041) | CRITICAL | vLLM Deserialization of Untrusted Data vulnerability | introduced 0, last_affected 0.6.2 |  | 2025-03-20 |
| [GHSA-x3m8-f7g5-qhm7](https://github.com/advisories/GHSA-x3m8-f7g5-qhm7) (CVE-2025-29783) | CRITICAL | vLLM Allows Remote Code Execution via Mooncake Integration | introduced 0.6.5, fixed 0.8.0 | 0.8.0 | 2025-03-19 |
| [GHSA-mgrm-fgjv-mhv8](https://github.com/advisories/GHSA-mgrm-fgjv-mhv8) (CVE-2025-29770) | MODERATE | vLLM denial of service via outlines unbounded cache on disk | introduced 0, fixed 0.8.0 | 0.8.0 | 2025-03-19 |
| [GHSA-rm76-4mrf-v9r8](https://github.com/advisories/GHSA-rm76-4mrf-v9r8) (CVE-2025-25183) | LOW | vLLM uses Python 3.12 built-in hash() which leads to predictable hash collisions in prefix cache | introduced 0, fixed 0.7.2 | 0.7.2 | 2025-02-06 |
| [GHSA-rh4j-5rhw-hr54](https://github.com/advisories/GHSA-rh4j-5rhw-hr54) (CVE-2025-24357) | HIGH | vllm: Malicious model to RCE by torch.load in hf_model_weights_iterator | introduced 0, fixed 0.7.0 | 0.7.0 | 2025-01-27 |
| [GHSA-w2r7-9579-27hf](https://github.com/advisories/GHSA-w2r7-9579-27hf) (CVE-2024-8768) | HIGH | vLLM denial of service vulnerability | introduced 0, fixed 0.5.5 | 0.5.5 | 2024-09-17 |
| [GHSA-wc36-9694-f9rf](https://github.com/advisories/GHSA-wc36-9694-f9rf) (CVE-2024-8939) | MODERATE | vLLM Denial of Service via the best_of parameter | introduced 0, last_affected 0.5.0.post1 |  | 2024-09-17 |
