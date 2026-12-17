---
id: "misp-8f099c68-8fc5-44c8-b935-bcc95f7b0489"
title: "Codefinger"
aliases:
  - "Codefinger"
misp:
  cluster: "threat-actor"
  uuid: "8f099c68-8fc5-44c8-b935-bcc95f7b0489"
---

# Codefinger

Codefinger is a ransomware group that targets Amazon S3 buckets by exploiting AWS’s Server-Side Encryption with Customer Provided Keys to encrypt victim data. They utilize compromised AWS credentials to gain access and demand Bitcoin ransoms for the decryption keys, threatening to delete files if negotiations fail. The group has been observed abusing publicly disclosed AWS keys with permissions to read and write S3 objects, making recovery impossible without their cooperation. Halcyon has documented multiple incidents linked to Codefinger's data extortion campaign against organizations with unsecured infrastructure.

| Field | Value |
| --- | --- |
| UUID | 8f099c68-8fc5-44c8-b935-bcc95f7b0489 |
| Galaxy cluster | threat-actor |

## References

- <https://www.halcyon.ai/blog/abusing-aws-native-services-ransomware-encrypting-s3-buckets-with-sse-c>
