---
id: "eol-aws-lambda"
title: "AWS Lambda end-of-life and support dates"
aliases:
  - "AWS Lambda"
  - "aws-lambda"
eol:
  product: "aws-lambda"
  category: "service"
---

# AWS Lambda end-of-life and support dates

> [AWS Lambda](https://aws.amazon.com/lambda/) is an event-driven, serverless computing platform
> provided by Amazon as a part of Amazon Web Services. It is designed to enable developers to run
> code without provisioning or managing servers. It executes code in response to events and
> automatically manages the computing resources required by that code.

## Supported runtimes

AWS Lambda supports the following runtimes:

- [Node.js](/nodejs)
- [Python](/python)
- [Ruby](/ruby)
- [Java](/amazon-corretto)
- [Go](/go)
- [.NET Core](/dotnet)

## Standard Support

Amazon provides security patches to the underlying runtimes, along with technical support.

Runtime updates are, most of the time, backward compatible with existing functions. But in some
rare cases, a runtime update can negatively impact an existing function. An example of such a case
is a lambda that makes use of an insecure behavior fixed by a security patch.

There are three modes of runtime updates:

- Auto (default): functions are automatically updated to the most recent runtime version.
- Function update: runtime update is applied at function update.
- Manual: runtime version is set in the function configuration.

[Responsibility for applying runtime updates](https://docs.aws.amazon.com/lambda/latest/dg/runtimes-update.html#runtime-management-shared)
varies according to the chosen runtime update mode.

Trusted Advisor includes a check that provides [120 days' notice of upcoming Lambda runtime end of
support](https://docs.aws.amazon.com/awssupport/latest/user/security-checks.html#aws-lambda-functions-deprecated-runtimes),
and Lambda notifies you by email if you have functions using a runtime that is scheduled for end of
support in the next 60 days.

## Deprecated Support

Deprecation (end of support) for a runtime occurs in multiple steps:

- Deprecation: Security patches or other updates are no longer applied, and new functions that use
  the runtime cannot be created. Functions that use a deprecated runtime are also no longer eligible
  for technical support. This is documented in the table above as **Standard Support**.
- Block function creation: Starting from at least 30 days after the deprecation, new functions
  using a deprecated runtime cannot be created anymore.
- Block function update: Starting from at least 60 days after the deprecation, existing functions
  that use a deprecated runtime cannot be updated anymore. This is documented in the table above
  as **Deprecated Support**.

Invocations of functions that use deprecated runtime are never blocked.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Label | Released | Standard Support | Deprecated Support | Changelog | staleReleaseThresholdDays |
| --- | --- | --- | --- | --- | --- | --- |
| nodejs26.x | Node.js 26 | 2026-11-20 | 2029-04-30 | 2029-07-01 | <https://aws.amazon.com/about-aws/whats-new/2026/11/aws-lambda-nodejs-26/> |  |
| python3.15 | Python 3.15 | 2026-11-20 | 2029-06-30 | 2029-08-31 | <https://aws.amazon.com/about-aws/whats-new/2026/11/aws-lambda-python-315/> |  |
| java17.al2023 | Java 17 (AL2023) | 2026-07-31 | 2029-06-30 | 2029-08-31 | <https://aws.amazon.com/about-aws/whats-new/2026/07/aws-lambda-java-amazon-linux/> |  |
| java11.al2023 | Java 11 (AL2023) | 2026-07-31 | 2029-06-30 | 2029-08-31 | <https://aws.amazon.com/about-aws/whats-new/2026/07/aws-lambda-java-amazon-linux/> |  |
| java8.al2023 | Java 8 (AL2023) | 2026-07-31 | 2029-06-30 | 2029-08-31 | <https://aws.amazon.com/about-aws/whats-new/2026/07/aws-lambda-java-amazon-linux/> |  |
| ruby4.0 | Ruby 4.0 | 2026-04-30 | 2029-03-31 | 2029-05-31 | <https://aws.amazon.com/about-aws/whats-new/2026/04/aws-lambda-adds-ruby/> |  |
| dotnet10 | .NET 10 | 2026-01-08 | 2028-11-14 | 2029-01-15 | <https://aws.amazon.com/about-aws/whats-new/2026/01/aws-lambda-dot-net-10/> |  |
| nodejs24.x | Node.js 24 | 2025-11-25 | 2028-04-30 | 2028-07-01 | <https://aws.amazon.com/about-aws/whats-new/2025/11/aws-lambda-nodejs-24/> |  |
| python3.14 | Python 3.14 | 2025-11-18 | 2029-06-30 | 2029-08-31 | <https://aws.amazon.com/about-aws/whats-new/2025/11/aws-lambda-python-314/> |  |
| java25 | Java 25 | 2025-11-14 | 2029-06-30 | 2029-08-31 | <https://aws.amazon.com/fr/about-aws/whats-new/2025/11/aws-lambda-java-25/> |  |
| ruby3.4 | Ruby 3.4 | 2025-03-27 | 2028-03-31 | 2028-05-31 | <https://aws.amazon.com/about-aws/whats-new/2025/03/aws-lambda-support-ruby-3-4/> |  |
| dotnet9 | .NET 9 (container only) | 2024-12-09 | 2026-11-10 | Yes | <https://github.com/aws/aws-lambda-dotnet/blob/master/CHANGELOG.md#release-2024-12-09> | 700 |
| nodejs22.x | Node.js 22 | 2024-11-22 | 2027-05-30 | 2027-08-31 | <https://aws.amazon.com/about-aws/whats-new/2024/11/aws-lambda-support-nodejs-22/> |  |
| python3.13 | Python 3.13 | 2024-11-14 | 2029-06-30 | 2029-08-31 | <https://aws.amazon.com/about-aws/whats-new/2024/11/aws-lambda-support-python-313/> |  |
| ruby3.3 | Ruby 3.3 | 2024-04-04 | 2027-03-31 | 2027-08-31 | <https://aws.amazon.com/about-aws/whats-new/2024/04/aws-lambda-ruby-3-3/> |  |
| dotnet8 | .NET 8 | 2024-02-22 | 2026-11-10 | 2027-08-31 | <https://aws.amazon.com/blogs/compute/introducing-the-net-8-runtime-for-aws-lambda/> |  |
| python3.12 | Python 3.12 | 2023-12-14 | 2028-10-31 | 2029-01-10 | <https://aws.amazon.com/about-aws/whats-new/2023/12/aws-lambda-support-python-3-12/> |  |
| java21 | Java 21 | 2023-11-17 | 2029-06-30 | 2029-08-31 | <https://aws.amazon.com/about-aws/whats-new/2023/11/aws-lambda-support-java-21/> |  |
| nodejs20.x | Node.js 20 | 2023-11-15 | 2026-04-30 | 2027-08-31 | <https://aws.amazon.com/blogs/compute/node-js-20-x-runtime-now-available-in-aws-lambda/> |  |
| provided.al2023 | Custom Runtime (AL2023) | 2023-11-10 | 2029-06-30 | 2029-08-31 | <https://aws.amazon.com/blogs/compute/introducing-the-amazon-linux-2023-runtime-for-aws-lambda/> |  |
| python3.11 | Python 3.11 | 2023-07-27 | 2027-06-30 | 2027-08-31 | <https://aws.amazon.com/blogs/compute/python-3-11-runtime-now-available-in-aws-lambda/> |  |
| ruby3.2 | Ruby 3.2 | 2023-06-07 | 2026-03-31 | 2027-08-31 | <https://aws.amazon.com/blogs/compute/ruby-3-2-runtime-now-available-in-aws-lambda/> |  |
| java17 | Java 17 | 2023-04-27 | 2027-06-30 | 2027-08-31 | <https://aws.amazon.com/blogs/compute/java-17-runtime-now-available-on-aws-lambda/> |  |
| python3.10 | Python 3.10 | 2023-04-18 | 2026-10-31 | 2027-08-31 | <https://aws.amazon.com/blogs/compute/python-3-10-runtime-now-available-in-aws-lambda/> |  |
| nodejs18.x | Node.js 18 | 2022-11-18 | 2025-09-01 | 2027-08-31 | <https://aws.amazon.com/blogs/compute/node-js-18-x-runtime-now-available-in-aws-lambda/> |  |
| dotnet7 | .NET 7 (container-only) | 2022-11-15 | 2024-05-14 | Yes | <https://aws.amazon.com/blogs/compute/building-serverless-net-applications-on-aws-lambda-using-net-7/> |  |
| nodejs16.x | Node.js 16 | 2022-05-12 | 2024-06-12 | 2027-08-31 | <https://aws.amazon.com/blogs/compute/node-js-16-x-runtime-now-available-in-aws-lambda/> |  |
| dotnet6 | .NET 6 | 2022-02-24 | 2024-12-20 | 2027-08-31 | <https://aws.amazon.com/blogs/compute/introducing-the-net-6-runtime-for-aws-lambda/> |  |
| python3.9 | Python 3.9 | 2021-08-16 | 2025-12-15 | 2027-08-31 | <https://aws.amazon.com/blogs/compute/python-3-9-runtime-now-available-in-aws-lambda/> |  |
| nodejs14.x | Node.js 14 | 2021-02-03 | 2023-12-04 | 2027-08-31 | <https://aws.amazon.com/blogs/compute/node-js-14-x-runtime-now-available-in-aws-lambda/> |  |
| dotnet5.0 | .NET 5 (container-only) | 2020-12-02 | 2022-05-10 | Yes | <https://aws.amazon.com/blogs/developer/net-5-aws-lambda-support-with-container-images/> |  |
| java8.al2 | Java 8 (AL2) | 2020-08-12 | 2027-06-30 | 2027-08-31 | <https://aws.amazon.com/about-aws/whats-new/2020/08/aws-lambda-supports-java-8/> |  |
| provided.al2 | Custom Runtime (AL2) | 2020-08-12 | 2026-07-31 | 2027-08-31 | <https://aws.amazon.com/about-aws/whats-new/2020/08/aws-lambda-supports-custom-runtimes-amazon-linux-2/> |  |
| dotnetcore3.1 | .NET Core 3.1 | 2020-03-31 | 2023-04-03 | 2023-05-03 | <https://aws.amazon.com/blogs/compute/announcing-aws-lambda-supports-for-net-core-3-1/> |  |
| ruby2.7 | Ruby 2.7 | 2020-02-19 | 2023-12-07 | 2027-08-31 | <https://aws.amazon.com/about-aws/whats-new/2020/02/aws-lambda-supports-ruby-2-7/> |  |
| nodejs12.x | Node.js 12 | 2019-11-18 | 2023-03-31 | 2023-04-30 | <https://aws.amazon.com/blogs/compute/node-js-12-x-runtime-now-available-in-aws-lambda/> |  |
| python3.8 | Python 3.8 | 2019-11-18 | 2024-10-14 | 2027-08-31 | <https://aws.amazon.com/blogs/compute/python-3-8-runtime-now-available-in-aws-lambda/> |  |
| java11 | Java 11 | 2019-11-18 | 2027-06-30 | 2027-08-31 | <https://aws.amazon.com/blogs/compute/java-11-runtime-now-available-in-aws-lambda/> |  |
| nodejs10.x | Node.js 10 | 2019-05-15 | 2021-07-30 | 2022-02-14 | <https://aws.amazon.com/about-aws/whats-new/2019/05/aws_lambda_adds_support_for_node_js_v10/> |  |
| ruby2.5 | Ruby 2.5 | 2018-11-29 | 2021-07-30 | 2022-03-31 | <https://aws.amazon.com/blogs/compute/announcing-ruby-support-for-aws-lambda/> |  |
| provided | Custom Runtime (AL1) | 2018-11-29 | 2024-01-08 | 2027-08-31 | <https://aws.amazon.com/about-aws/whats-new/2018/11/aws-lambda-now-supports-custom-runtimes-and-layers/> |  |
| python3.7 | Python 3.7 | 2018-11-19 | 2023-12-04 | 2027-08-31 | <https://aws.amazon.com/blogs/compute/python-3-7-runtime-now-available-in-aws-lambda/> |  |
| dotnetcore2.1 | .NET Core 2.1 | 2018-07-09 | 2022-01-05 | 2022-04-13 | <https://aws.amazon.com/blogs/developer/aws-lambda-net-core-2-1-support-released/> |  |
| nodejs8.10 | Node.js 8.10 | 2018-04-02 | 2020-03-06 | 2020-03-06 | <https://aws.amazon.com/blogs/compute/node-js-8-10-runtime-now-available-in-aws-lambda/> |  |
| dotnetcore2.0 | .NET Core 2.0 | 2018-01-15 | 2019-05-30 | 2019-05-30 | <https://aws.amazon.com/blogs/developer/aws-lambda-net-core-2-0-support-released/> |  |
| go1.x | Go 1.x | 2018-01-15 | 2024-01-08 | 2027-08-31 | <https://aws.amazon.com/blogs/compute/announcing-go-support-for-aws-lambda/> |  |
| nodejs4.3-edge | Node.js 4.3 edge | 2017-07-17 | 2020-03-05 | 2020-04-30 | <https://aws.amazon.com/about-aws/whats-new/2017/07/lambda-at-edge-now-generally-available/> |  |
| python3.6 | Python 3.6 | 2017-04-18 | 2022-07-18 | 2022-08-29 | <https://aws.amazon.com/about-aws/whats-new/2017/04/aws-lambda-supports-python-3-6/> |  |
| nodejs6.10 | Node.js 6.10 | 2017-03-22 | 2019-08-12 | 2019-08-12 | <https://aws.amazon.com/about-aws/whats-new/2017/03/aws-lambda-supports-node-js-6-10/> |  |
| dotnetcore1.0 | .NET Core 1.0 | 2016-12-01 | 2019-06-27 | 2019-07-30 | <https://aws.amazon.com/blogs/compute/announcing-c-sharp-support-for-aws-lambda/> |  |
| nodejs4.3 | Node.js 4.3 | 2016-04-07 | 2020-03-05 | 2020-03-05 | <https://aws.amazon.com/blogs/compute/node-js-4-3-2-runtime-now-available-on-lambda/> |  |
| python2.7 | Python 2.7 | 2015-10-08 | 2021-07-15 | 2022-05-30 | <https://aws.amazon.com/about-aws/whats-new/2015/10/aws-lambda-supports-python-versioning-scheduled-jobs-and-5-minute-functions/> |  |
| java8 | Java 8 (AL1) | 2015-06-15 | 2024-01-08 | 2027-08-31 | <https://aws.amazon.com/about-aws/whats-new/2015/06/aws-lambda-supports-java/> |  |
| nodejs | Node.js 0.10 | 2014-11-13 | 2016-08-30 | 2016-10-31 | <https://aws.amazon.com/blogs/aws/run-code-cloud/> |  |

## Product details

- **addedAt**: 2023-11-23
- **category**: service
- **tags**: amazon
- **iconSlug**: awslambda
- **permalink**: /aws-lambda
- **releasePolicyLink**: <https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html>
- **latestColumn**: false
- **eoasColumn**: Standard Support
- **eolColumn**: Deprecated Support

### Auto

- **methods**:
  - **aws-lambda**: <https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html>
  - **declare**: aws-lambda
    - **releases**:
      - **name**: nodejs4.3-edge; **eol**: 2020-04-30
