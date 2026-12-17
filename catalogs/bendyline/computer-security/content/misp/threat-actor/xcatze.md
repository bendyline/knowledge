---
id: "misp-83764206-8012-47c6-9c7a-dc04c99559e7"
title: "Xcatze"
aliases:
  - "Xcatze"
misp:
  cluster: "threat-actor"
  uuid: "83764206-8012-47c6-9c7a-dc04c99559e7"
---

# Xcatze

Cloud security company Lacework says it discovered a threat actor group named Xcatze that uses a Python named AndroxGh0st to take over AWS servers and send out massive email spam campaigns. Lacework says the malware operates by scanning web apps written in the Laravel PHP framework for exposed configuration files to identify and steal server credentials. Researchers said AndroxGh0st specifically searches for AWS, SendGrid, and Twilio credentials, which it uses to take control of email servers and accounts and send out the spam campaigns.

| Field | Value |
| --- | --- |
| UUID | 83764206-8012-47c6-9c7a-dc04c99559e7 |
| Galaxy cluster | threat-actor |

## References

- <https://www.lacework.com/blog/androxghost-the-python-malware-exploiting-your-aws-keys/>
