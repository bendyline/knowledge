---
id: "ghsa-5f42-97gr-vfhq"
title: "GHSA-5f42-97gr-vfhq: Moquette: Pattern-ACL wildcard injection (cross-tenant authorization bypass) plus a remote-unauthenticated DoS cluster, a Will-message authorization bypass, and a cross-session durable-corruption bug"
aliases:
  - "GHSA-5f42-97gr-vfhq"
  - "CVE-2026-85724"
order: 79739076
ghsa:
  id: "GHSA-5f42-97gr-vfhq"
  severity: "CRITICAL"
  published: "2026-09-23T16:11:18Z"
  modified: "2026-10-19T19:25:28Z"
  ecosystems:
    - "Maven"
  packages:
    - "io.moquette:moquette-broker"
  cwes:
    - "CWE-155"
    - "CWE-863"
---

# GHSA-5f42-97gr-vfhq: Moquette: Pattern-ACL wildcard injection (cross-tenant authorization bypass) plus a remote-unauthenticated DoS cluster, a Will-message authorization bypass, and a cross-session durable-corruption bug

| Field | Value |
| --- | --- |
| Advisory | GHSA-5f42-97gr-vfhq |
| Aliases | CVE-2026-85724 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:H/A:N` |
| Weaknesses | [CWE-155](https://cwe.mitre.org/data/definitions/155.html), [CWE-863](https://cwe.mitre.org/data/definitions/863.html) |
| Published | 2026-09-23T16:11:18Z |
| Modified | 2026-10-19T19:25:28Z |
| Reviewed by GitHub | 2026-09-23T16:11:18Z |
| Published by NVD | 2026-09-23T17:17:17Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `io.moquette:moquette-broker` | introduced 0, fixed 0.18.1 | \<= 0.18.0 |

## Details

moquette is reachable by untrusted MQTT clients (anonymous by default), so every byte from any client, including pre-authentication, is untrusted. This is a memory-safe JVM: the ceiling is authorization/ACL bypass + denial of service + cross-session integrity, **not RCE** (I did not find one and do not claim one). Audited at commit `da7f719a6bab9829d520b5838e13ea7b1f9be3ef`, module `broker/`.

#### What a connecting client can do

1. (Critical) Bypass `pattern`-based ACLs across tenants. In `AuthorizationsCollector.canDoOperation` (AuthorizationsCollector.java:116-131, esp. line 123) the clientId/username is substituted raw into a pattern ACL rule and then wildcard-matched, and the clientId is never validated for MQTT wildcard characters +/# at CONNECT (MQTTConnection.processConnect):

Topic substitutedTopic = new Topic(auth.topic.toString().replace("%c", client).replace("%u", username));
if (topic.match(substitutedTopic)) return true;

A client that connects with clientId + turns sensor/%c/# into the filter sensor/+/#, gaining cross-tenant read AND write. (Precondition: pattern ACL rules configured — a common multi-tenant setup.)

2. (High) Crash the whole broker. SessionEventLoop (SessionEventLoop.java:40-54) catches only InterruptedException and is never restarted (SessionEventLoopGroup), so any uncaught exception on it wedges every co-located client. Trivially reachable inputs: malformed $share/grp SUBSCRIBE (SharedSubscriptionUtils.extractShareName -> StringIndexOutOfBoundsException), deeply nested topic (CTrie recursion -> StackOverflowError), and ACL NPE below. Unbounded subscriptions / retained / in-flight / topic-alias / interceptor state (BrokerInterceptor uses an unbounded queue) also allow OOM; durable stores allow disk exhaustion.

3. (High) NPE in ACL sink on clientId # (invalid filter sensor/#/# -> null tokens -> Topic.match NPE at Topic.java:173).

4. (High) Will-message authorization bypass. Last-Will topic is published (PostOffice.publishWill) without canWrite/reserved-topic checks used for normal PUBLISH.

5. (Medium) Cross-session durable corruption. H2PersistentQueue opens queue_"+clientId and queue_"+clientId+"_meta; client id sensor_meta collides with victim sensor metadata map -> corrupts head/tail.

6. (Medium) Fail-open if authenticator/authorizator class fails to load -> PermitAll/AcceptAll (Server.java:483-531).

#### Proof of concept

Source-only, no network; PoCs run on JDK 17:
- PoCPatternAcl — clientId + gains cross-tenant read/write; clientId # triggers NPE
- PoCSharedSubCrash — extractShareName("$share/grp") throws StringIndexOutOfBoundsException
- PoCMapCollision — H2 MVStore collision overwrites victim metadata pointer

#### Impact

Cross-tenant eavesdropping and injection, whole-broker DoS, unauthorized Will publishes, and cross-session durable corruption.

#### Remediation

1. Reject clientId/username containing +/# (and / if structural) at CONNECT; expand %c/%u as literal tokens.
2. Harden SessionEventLoop (catch Throwable + restart supervision) and validate $share filters.
3. Apply authorization to Will publishes like normal PUBLISH.
4. Add resource caps (connections, queues, retained, aliases, interceptor queue) + bounded session expiry.
5. Separate H2 namespaces and fail closed on auth-class load failure.

## References

- WEB: <https://github.com/moquette-io/moquette/security/advisories/GHSA-5f42-97gr-vfhq>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-85724>
- WEB: <https://github.com/moquette-io/moquette/pull/959>
- WEB: <https://github.com/moquette-io/moquette/pull/958>
- WEB: <https://github.com/moquette-io/moquette/pull/957>
- WEB: <https://github.com/moquette-io/moquette/commit/f5a323fe782d1505c0097498cb22eb6ec6c96973>
- WEB: <https://github.com/moquette-io/moquette/commit/d77753542e262b7aa573dee3c2b05e44439bbd96>
- WEB: <https://github.com/moquette-io/moquette/commit/ca17e0be19e86d5e291f4532dfdc94616c8e0049>
- WEB: <https://github.com/moquette-io/moquette/commit/c65b3e90fa03e562e2c2fa69c3ee916c2cbfbd2b>
- WEB: <https://github.com/moquette-io/moquette/commit/b4a98bb3f3425ece476ed073aa080c627c1239af>
- WEB: <https://github.com/moquette-io/moquette/commit/affdc71fdba92dc020421678970ae70518fb6da2>
- WEB: <https://github.com/moquette-io/moquette/commit/86feb7c31e6fac849c465d8079d08c0e7ef01cdf>
- WEB: <https://github.com/moquette-io/moquette/commit/72d6c8257191d2e4b2e3aa11ab25fd09f88c6cb7>
- WEB: <https://github.com/moquette-io/moquette/commit/26498631e92d50440b4e3ed42fa546253cc4090c>
- WEB: <https://github.com/moquette-io/moquette/commit/14a2f4fd280c8f6a791600c306cbccecb7c67007>
- WEB: <https://github.com/moquette-io/moquette/releases/tag/v0.18.1>
- PACKAGE: <https://github.com/moquette-io/moquette>
