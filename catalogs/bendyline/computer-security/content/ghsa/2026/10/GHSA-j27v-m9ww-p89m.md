---
id: "ghsa-j27v-m9ww-p89m"
title: "GHSA-j27v-m9ww-p89m: Apache Kafka OAUTHBEARER default validator may accept unsigned JWTs"
aliases:
  - "GHSA-j27v-m9ww-p89m"
  - "CVE-2026-110985"
order: 79738971
ghsa:
  id: "GHSA-j27v-m9ww-p89m"
  severity: "CRITICAL"
  published: "2026-10-28T18:32:03Z"
  modified: "2026-12-23T21:56:46Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.apache.kafka:kafka-clients"
  cwes:
    - "CWE-345"
---

# GHSA-j27v-m9ww-p89m: Apache Kafka OAUTHBEARER default validator may accept unsigned JWTs

| Field | Value |
| --- | --- |
| Advisory | GHSA-j27v-m9ww-p89m |
| Aliases | CVE-2026-110985 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-345](https://cwe.mitre.org/data/definitions/345.html) |
| Published | 2026-10-28T18:32:03Z |
| Modified | 2026-12-23T21:56:46Z |
| Reviewed by GitHub | 2026-12-23T21:56:45Z |
| Published by NVD | 2026-10-28T17:17:38Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.apache.kafka:kafka-clients` | introduced 4.1.0, fixed 4.2.2 |  |
| Maven | `org.apache.kafka:kafka-clients` | introduced 4.3.0, fixed 4.3.1 |  |

## Details

A Kafka broker using SASL/OAUTHBEARER with the default validator (sasl.oauthbearer.jwt.validator.class=DefaultJwtValidator) selects its implementation from configuration. When sasl.oauthbearer.jwks.endpoint.url is set, the validator verifies the JWT signature. When that URL is unset (the default) and no verification key resolver is supplied, DefaultJwtValidator silently falls back to ClientJwtValidator, which does not verify the JWT signature, algorithm, or issuer - and the broker starts with no warning or error. This is the residual of CVE-2026-33557, whose fix restored signature verification only on the path where the JWKS endpoint URL is set.

Impact:

A broker in this state accepts any structurally valid JWT, including "alg":"none" tokens. An unauthenticated remote attacker who can reach the listener can forge a token asserting any principal - including configured superusers - and gain full access to the cluster. Only brokers that enable SASL/OAUTHBEARER validation without a JWKS endpoint URL (and without a custom verification key resolver) are affected; brokers that set the URL verify signatures and are not affected. Unlike CVE-2026-110952 (issuer/audience not enforced by default), here no signature is verified at all.


Mitigation (all affected versions, no upgrade required):

Set sasl.oauthbearer.jwks.endpoint.url for every listener/mechanism that uses OAuthBearerValidatorCallbackHandler, or configure a signature-verifying sasl.oauthbearer.jwt.validator.class.

Resolution:

From Apache Kafka 4.2.2, 4.3.1, and 4.4.0: a broker that would fall back to the non-verifying ClientJwtValidator fails to start with a ConfigException instead of running without signature verification (secure by default).

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-110985>
- WEB: <https://github.com/apache/kafka/commit/596702b5aa1c7946742231580792578b136dca3e>
- WEB: <https://github.com/apache/kafka/commit/6c7927bd8ab039d4362d47973d19c35a97c8b9d0>
- WEB: <https://github.com/apache/kafka/commit/b3e833324c34178b2f8d3b23d6fb4d9b4c2e9cba>
- PACKAGE: <https://github.com/apache/kafka>
- WEB: <https://github.com/apache/kafka/releases/tag/4.2.2>
- WEB: <https://github.com/apache/kafka/releases/tag/4.3.2>
- WEB: <https://kafka.apache.org/cve-list>
