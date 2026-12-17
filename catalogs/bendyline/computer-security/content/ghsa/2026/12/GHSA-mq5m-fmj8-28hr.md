---
id: "ghsa-mq5m-fmj8-28hr"
title: "GHSA-mq5m-fmj8-28hr: Micronaut gRPC JSON proxy aggregates unbounded server-streaming responses into memory"
aliases:
  - "GHSA-mq5m-fmj8-28hr"
  - "CVE-2026-81191"
order: 79738788
ghsa:
  id: "GHSA-mq5m-fmj8-28hr"
  severity: "HIGH"
  published: "2026-12-11T00:26:08Z"
  modified: "2026-12-11T00:26:09Z"
  ecosystems:
    - "Maven"
  packages:
    - "io.micronaut.grpc:micronaut-protobuff-json-support"
  cwes:
    - "CWE-770"
---

# GHSA-mq5m-fmj8-28hr: Micronaut gRPC JSON proxy aggregates unbounded server-streaming responses into memory

| Field | Value |
| --- | --- |
| Advisory | GHSA-mq5m-fmj8-28hr |
| Aliases | CVE-2026-81191 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-12-11T00:26:08Z |
| Modified | 2026-12-11T00:26:09Z |
| Reviewed by GitHub | 2026-12-11T00:26:08Z |
| Published by NVD | 2026-12-09T20:29:25Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `io.micronaut.grpc:micronaut-protobuff-json-support` | introduced 4.11.0, fixed 4.13.0 |  |
| Maven | `io.micronaut.grpc:micronaut-protobuff-json-support` | introduced 5.0.0-M1, fixed 5.0.1 |  |

## Details

##### Summary
The JSON-to-gRPC proxy in `protobuff-json-support` can aggregate an unbounded server-streaming response in memory. A request to an exposed streaming method is collected into a `List<Message>`, then converted into a second list of JSON strings and one joined JSON array before the HTTP response is returned. An attacker who can reach the proxy and invoke a method that emits many or large messages can drive the serving JVM into heap exhaustion.

##### Details
`GrpcProxyController` registers the JSON proxy under the configurable `grpc-json` path and exposes `@Post("/{serviceName}/{methodName}")`, accepting caller-controlled service and method names plus a JSON request body at `protobuff-json-support/src/main/java/io/micronaut/protobuf/json/GrpcProxyController.java:56` and `protobuff-json-support/src/main/java/io/micronaut/protobuf/json/GrpcProxyController.java:67`. The controller forwards those values directly into `grpcProxyService.invokeGrpcMethod(...)` at `protobuff-json-support/src/main/java/io/micronaut/protobuf/json/GrpcProxyController.java:72`. In `GrpcProxyService`, the method lookup uses the supplied service and method names at `protobuff-json-support/src/main/java/io/micronaut/protobuf/json/grpc/GrpcProxyService.java:103`, then invokes the resolved backend and stores the returned `List<Message>` in `responseMessages` at `protobuff-json-support/src/main/java/io/micronaut/protobuf/json/grpc/GrpcProxyService.java:130`. The reflective streaming path initializes `responseHolder` as an `ArrayList`-backed synchronized list at `protobuff-json-support/src/main/java/io/micronaut/protobuf/json/grpc/GrpcProxyService.java:175`, and each `onNext` appends another response message without a count or byte limit at `protobuff-json-support/src/main/java/io/micronaut/protobuf/json/grpc/GrpcProxyService.java:185`. After collection, the multiple-response branch converts every message to JSON and collects those strings into another list at `protobuff-json-support/src/main/java/io/micronaut/protobuf/json/grpc/GrpcProxyService.java:149`, then joins all strings into one JSON array at `protobuff-json-support/src/main/java/io/micronaut/protobuf/json/grpc/GrpcProxyService.java:153`. There is no authentication, authorization, per-client quota, response-count cap, or response-byte cap in this proxy path before those allocations, and the timeout at `GrpcProxyService.java:203` is reached only after the backend invocation returns.

##### PoC
[poc.zip](https://github.com/user-attachments/files/29894687/poc.zip)

```bash
bash ./poc/run.sh
```

```text
java.lang.OutOfMemoryError: Java heap space
```

The heap-exhaustion line is the verifier fingerprint for the vulnerable path: the harness invokes the pinned upstream `GrpcProxyService` with a streaming backend that emits many large messages, causing the proxy's unbounded collection and JSON aggregation to exhaust a 48 MiB JVM heap. A non-zero exit without this line would indicate an unrelated build or setup failure, not this bug.

##### Impact
A remote unauthenticated HTTP client can exploit this when a Micronaut application includes `protobuff-json-support`, exposes the JSON proxy route on a reachable network path, and has at least one proxied gRPC method that can produce a large finite server-streaming response or many large messages for attacker-influenced input. The proxy does not enforce authentication, authorization, response-count limits, response-byte limits, or per-client quotas before accumulation and serialization, so one request can consume heap in proportion to the full streamed response. The observed effect is denial of service for the JVM hosting the proxy through `java.lang.OutOfMemoryError: Java heap space`; the finding does not claim data disclosure or integrity modification.

##### Suggested fix
```001-fix.diff
--- a/protobuff-json-support/src/main/java/io/micronaut/protobuf/json/grpc/GrpcProxyService.java
+++ b/protobuff-json-support/src/main/java/io/micronaut/protobuf/json/grpc/GrpcProxyService.java
@@ -35,7 +35,6 @@
 import java.util.List;
 import java.util.concurrent.CountDownLatch;
 import java.util.concurrent.TimeUnit;
-import java.util.stream.Collectors;
 
 /**
  * A service responsible for enabling interaction with gRPC methods through a JSON-based interface.
@@ -72,6 +71,8 @@
 
     private final GrpcServiceRegistry registry;
     private final ApplicationContext context;
+    private static final int MAX_RESPONSE_MESSAGES = 10_000;
+    private static final int MAX_RESPONSE_JSON_CHARS = 16 * 1024 * 1024;
     private final ProtobufJsonTranscoder transcoder;
 
     public GrpcProxyService(GrpcServiceRegistry registry,
@@ -146,11 +147,7 @@
             return transcoder.toJson(responseMessages.get(0));
         } else {
             // If multiple messages were received (streaming), format as a JSON array
-            List<String> jsonResponses = responseMessages.stream()
-                .map(transcoder::toJson)
-                .collect(Collectors.toList());
-            // Construct the JSON array string
-            return "[" + String.join(",", jsonResponses) + "]";
+            return toJsonArray(responseMessages);
         }
     }
 
@@ -182,6 +179,9 @@
             @Override
             public void onNext(Message message) {
                 // Add the message to the list instead of overwriting
+                if (responseHolder.size() >= MAX_RESPONSE_MESSAGES) {
+                    throw new GrpcInvocationException("gRPC response exceeded the maximum response message count.");
+                }
                 responseHolder.add(message);
             }
 
@@ -215,4 +215,24 @@
         // Return the list of collected messages
         return responseHolder;
     }
+
+    private String toJsonArray(List<Message> responseMessages) {
+        StringBuilder jsonResponse = new StringBuilder("[");
+        for (Message responseMessage : responseMessages) {
+            String responseJson = transcoder.toJson(responseMessage);
+            int additionalChars = responseJson.length();
+            if (jsonResponse.length() > 1) {
+                additionalChars++;
+            }
+            if (jsonResponse.length() + additionalChars + 1 > MAX_RESPONSE_JSON_CHARS) {
+                throw new GrpcInvocationException("gRPC response exceeded the maximum JSON response size.");
+            }
+            if (jsonResponse.length() > 1) {
+                jsonResponse.append(',');
+            }
+            jsonResponse.append(responseJson);
+        }
+        jsonResponse.append(']');
+        return jsonResponse.toString();
+    }
 }
```

*Reported by Team Atlanta.*

## References

- WEB: <https://github.com/micronaut-projects/micronaut-grpc/security/advisories/GHSA-mq5m-fmj8-28hr>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-81191>
- WEB: <https://github.com/micronaut-projects/micronaut-grpc/commit/10257d0cb176a819acbf7ea11c40fa7bd729e488>
- WEB: <https://github.com/micronaut-projects/micronaut-grpc/commit/36465ad48aaf0da95081ca7b8271da830c09a484>
- PACKAGE: <https://github.com/micronaut-projects/micronaut-grpc>
- WEB: <https://github.com/micronaut-projects/micronaut-grpc/releases/tag/v4.13.0>
- WEB: <https://github.com/micronaut-projects/micronaut-grpc/releases/tag/v5.0.1>
