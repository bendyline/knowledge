---
id: "ghsa-package-maven-ca.uhn.hapi.fhir-org.hl7.fhir.validation"
title: "ca.uhn.hapi.fhir:org.hl7.fhir.validation"
aliases:
  - "Maven/ca.uhn.hapi.fhir:org.hl7.fhir.validation"
  - "ca.uhn.hapi.fhir:org.hl7.fhir.validation (Maven)"
  - "pkg:maven/ca.uhn.hapi.fhir/org.hl7.fhir.validation"
  - "org.hl7.fhir.validation"
ghsaPackage:
  ecosystem: "Maven"
  name: "ca.uhn.hapi.fhir:org.hl7.fhir.validation"
  advisories: 11
  high: 8
  critical: 3
  latest: "2026-09-17"
---

# ca.uhn.hapi.fhir\:org.hl7.fhir.validation

Security advisories reviewed by GitHub for the Maven package ca.uhn.hapi.fhir\:org.hl7.fhir.validation: 11 advisories (3 critical, 8 high), most recently published 2026-09-17. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Maven&q=ca.uhn.hapi.fhir%3Aorg.hl7.fhir.validation>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-gq9c-wmrm-5hvr](https://github.com/advisories/GHSA-gq9c-wmrm-5hvr) (CVE-2026-81876) | HIGH | HAPI FHIR: SHCParser DEFLATE infinite loop causes denial of service | introduced 0, fixed 6.9.12 | 6.9.12 | 2026-09-17 |
| [GHSA-3w98-rrpr-fprr](https://github.com/advisories/GHSA-3w98-rrpr-fprr) (CVE-2026-81875) | HIGH | HAPI FHIR: SHCParser unbounded DEFLATE decompression causes denial of service | introduced 0, fixed 6.9.12 | 6.9.12 | 2026-09-17 |
| [GHSA-7cmj-v6x8-frvv](https://github.com/advisories/GHSA-7cmj-v6x8-frvv) (CVE-2026-49485) | HIGH | org.hl7.fhir.core: ReDoS via FHIRPath matches()/replaceMatches() in FHIR Validator HTTP Endpoint | introduced 6.9.5, fixed 6.9.9 | 6.9.9 | 2026-07-09 |
| [GHSA-7cmj-v6x8-frvv](https://github.com/advisories/GHSA-7cmj-v6x8-frvv) (CVE-2026-49485) | HIGH | org.hl7.fhir.core: ReDoS via FHIRPath matches()/replaceMatches() in FHIR Validator HTTP Endpoint | introduced 0, fixed 6.9.4.2 | 6.9.4.2 | 2026-07-09 |
| [GHSA-fxj4-p9xp-37v5](https://github.com/advisories/GHSA-fxj4-p9xp-37v5) (CVE-2026-55470) | HIGH | HAPI FHIR: Incomplete fix for CVE-2026-45367: DSTU2 FHIRPathEngine.matches() missing RegexTimeout protection allows ReDoS | introduced 0, fixed 6.9.10 | 6.9.10 | 2026-06-17 |
| [GHSA-3653-68v6-rq57](https://github.com/advisories/GHSA-3653-68v6-rq57) (CVE-2026-45367) | HIGH | HAPI FHIR: ReDoS via FHIRPath matches()/replaceMatches() in FHIR Validator HTTP Endpoint | introduced 0, fixed 6.9.7 | 6.9.7 | 2026-05-18 |
| [GHSA-vr79-8m62-wh98](https://github.com/advisories/GHSA-vr79-8m62-wh98) (CVE-2026-34361) | CRITICAL | FHIR Validator HTTP service has SSRF via /loadIG Chains with startsWith() Credential Leak for Authentication Token Theft | introduced 0, fixed 6.9.4 | 6.9.4 | 2026-03-30 |
| [GHSA-p7m9-v2cm-2h7m](https://github.com/advisories/GHSA-p7m9-v2cm-2h7m) (CVE-2026-33180) | CRITICAL | HAPI FHIR HTTP authentication leak in redirects | introduced 0, fixed 6.9.0 | 6.9.0 | 2026-03-18 |
| [GHSA-4cf2-cxp3-rjr7](https://github.com/advisories/GHSA-4cf2-cxp3-rjr7) (CVE-2024-51132) | HIGH | HAPI FHIR XML External Entity (XXE) vulnerability | introduced 0, fixed 6.4.0 | 6.4.0 | 2024-11-05 |
| [GHSA-9654-pr4f-gh6m](https://github.com/advisories/GHSA-9654-pr4f-gh6m) (CVE-2023-28465) | HIGH | HL7 FHIR Partial Path Zip Slip due to bypass of CVE-2023-24057 | introduced 0, fixed 5.6.106 | 5.6.106 | 2023-03-10 |
| [GHSA-jqh6-9574-5x22](https://github.com/advisories/GHSA-jqh6-9574-5x22) (CVE-2023-24057) | CRITICAL | MITM based Zip Slip in \`ca.uhn.hapi.fhir\:org.hl7.fhir.core\` | introduced 0, fixed 5.6.92 | 5.6.92 | 2023-01-23 |
