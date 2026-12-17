---
id: "eol-amazon-linux"
title: "Amazon Linux end-of-life and support dates"
aliases:
  - "Amazon Linux"
  - "amazon-linux"
eol:
  product: "amazon-linux"
  category: "os"
---

# Amazon Linux end-of-life and support dates

> [Amazon Linux][al2] is a Linux server operating system from Amazon Web Services (AWS) available as
> an Amazon Machine Image (AMI) for use on Amazon Elastic Compute Cloud
> ([Amazon EC2](https://aws.amazon.com/ec2/)). It is also available as a
> [Docker container image](https://hub.docker.com/_/amazonlinux/) and as a
> [virtual machine image](https://cdn.amazonlinux.com/os-images/latest/) for use on Kernel-based
> Virtual Machine (KVM), Oracle VM VirtualBox, Microsoft Hyper-V, and VMware ESXi.

## Amazon Linux AMI

The original [Amazon Linux AMI][al1] is now in a [maintenance support phase][al1-eol] with
[a limited set of packages](https://amazonlinux.github.io/al1-support-statements/) still being
supported. The [Amazon Linux AMI FAQ](https://aws.amazon.com/amazon-linux-ami/faqs/) has a few more
details.

## Amazon Linux 2

[Amazon Linux 2][al2] [reached its end of support on June 30, 2026][al2-faq][^2] and
is no longer receiving standard security updates. AWS recommends migrating to Amazon Linux 2023.

## Amazon Linux 2023

AWS announced [Amazon Linux 2023][al2023] [^1] as a successor to
Amazon Linux 2, which uses Fedora as the upstream. It reached
GA (General Availability) in March 2023.

Every major version release is supported by Standard Support for 2 years,
followed by a maintenance phase of 3 years. Quarterly minor releases will be made
during the Standard Support phase and include security updates,
bug fixes, and new features and packages. Minor releases do not
break backward-compatibility.

Core packages such as the glibc library, OpenSSL, OpenSSH, and the DNF
package manager receive support for the lifetime of the major AL2023 release.
Packages that aren't part of the core packages are supported based
on their specific upstream sources. Support status and dates of individual packages
can be checked via the `dnf supportinfo` command.

A [comparison with Amazon Linux 2](https://docs.aws.amazon.com/linux/al2023/ug/compare-with-al2.html)
is available as well.

See the [frequently asked questions][al2023-faq] for more details.

## Security Notifications

Amazon Provides security advisories for all versions on the Amazon Linux Security Center.

- Amazon Linux - [[Website][al-sec]] [[RSS Feed][al-sec-rss]]
- Amazon Linux 2 - [[Website][al2-sec]] [[RSS Feed][al2-sec-rss]]
- Amazon Linux 2023 - [[Website][al2023-sec]] [[RSS Feed][al2023-sec-rss]]

[al1]: https://aws.amazon.com/amazon-linux-ami/ "Amazon Linux AMI, no longer supported"
[al2]: https://aws.amazon.com/amazon-linux-2/ "Amazon Linux 2"
[al2023]: https://aws.amazon.com/linux/amazon-linux-2023/ "Amazon Linux 2023"
[al1-eol]: https://aws.amazon.com/blogs/aws/update-on-amazon-linux-ami-end-of-life/ "Update on Amazon Linux AMI end-of-life"
[al2-faq]: https://aws.amazon.com/amazon-linux-2/faqs/#Long_Term_Support "Amazon Linux 2 FAQs"
[al2023-faq]: https://aws.amazon.com/linux/amazon-linux-2023/faqs/#Long_Term_Support "Amazon Linux 2023 FAQs"
[al-sec]: https://alas.aws.amazon.com/
[al-sec-rss]: https://alas.aws.amazon.com/alas.rss
[al2-sec]: https://alas.aws.amazon.com/alas2.html
[al2-sec-rss]: https://alas.aws.amazon.com/AL2/alas.rss
[al2023-sec]: https://alas.aws.amazon.com/alas2023.html
[al2023-sec-rss]: https://alas.aws.amazon.com/AL2023/alas.rss

[^1]: It was announced as Amazon Linux 2022 and renamed to Amazon Linux 2023.

[^2]: Amazon Linux 2 has had its LTS EOL extended multiple times from the originally scheduled date of June 2023.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Label | Released | Standard Support | Security Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2023 |  | 2023-03-01 | 2027-06-30 | 2029-06-30 | 2023.12.20261209.0 | 2026-12-16 | <https://aws.amazon.com/about-aws/whats-new/2023/03/amazon-linux-2023/> |
| 2 |  | 2018-06-26 | 2026-06-30 | 2026-06-30 | 2.0.20261209.0 | 2026-12-16 | <https://aws.amazon.com/about-aws/whats-new/2018/06/announcing-amazon-linux-2-with-long-term-support/> |
| 2018.03 | AMI 2018.03 | 2018-04-25 | 2020-12-31 | 2023-12-31 | 2018.03.0.20231218.0 | 2026-06-16 | <https://aws.amazon.com/amazon-linux-ami/2018.03-release-notes/> |
| 2017.09 | AMI 2017.09 | 2017-11-03 | 2020-12-31 | 2023-12-31 | 2017.09.1.20180409 | 2018-04-10 | <https://aws.amazon.com/blogs/aws/now-available-amazon-linux-ami-2017-09/> |
| 2017.03 | AMI 2017.03 | 2017-04-07 | 2020-12-31 | 2023-12-31 | 2017.03.1.20170812 | 2017-11-03 | <https://aws.amazon.com/blogs/aws/amazon-inspector-update-assessment-reporting-proxy-support-and-more/> |
| 2016.09 | AMI 2016.09 | 2016-11-16 | 2020-12-31 | 2023-12-31 | 2016.09.1.20161221 | 2017-11-03 | <https://aws.amazon.com/blogs/aws/now-available-amazon-linux-ami-2016-09/> |
| 2016.03 | AMI 2016.03 | 2016-03-22 | 2020-12-31 | 2023-12-31 | 2016.03 |  | <https://aws.amazon.com/amazon-linux-ami/2016.03-release-notes/> |
| 2015.09 | AMI 2015.09 | 2015-09-22 | 2020-12-31 | 2023-12-31 | 2015.09 |  | <https://aws.amazon.com/blogs/aws/now-available-amazon-linux-ami-2015-09/> |
| 2015.03 | AMI 2015.03 | 2015-03-24 | 2020-12-31 | 2023-12-31 | 2015.03 |  | <https://aws.amazon.com/blogs/aws/now-available-amazon-linux-ami-2015-03/> |
| 2014.09 | AMI 2014.09 | 2014-09-23 | 2020-12-31 | 2023-12-31 | 2014.09 |  | <https://aws.amazon.com/blogs/aws/amazon-linux-ami-2014-09/> |
| 2014.03 | AMI 2014.03 | 2014-03-27 | 2020-12-31 | 2023-12-31 | 2014.03 |  | <https://aws.amazon.com/blogs/aws/amazon-linux-ami-201403-is-now-available/> |
| 2013.09 | AMI 2013.09 | 2013-09-30 | 2020-12-31 | 2023-12-31 | 2013.09 |  | <https://aws.amazon.com/blogs/aws/amazon-linux-ami-201309-now-available/> |
| 2013.03 | AMI 2013.03 | 2013-03-27 | 2020-12-31 | 2023-12-31 | 2013.03 |  | <https://aws.amazon.com/blogs/aws/amazon-linux-ami-201303-now-available/> |
| 2012.09 | AMI 2012.09 | 2012-10-11 | 2020-12-31 | 2023-12-31 | 2012.09 |  | <https://aws.amazon.com/blogs/aws/amazon-linux-ami-201209-now-available/> |
| 2012.03 | AMI 2012.03 | 2012-03-28 | 2020-12-31 | 2023-12-31 | 2012.03 |  | <https://aws.amazon.com/blogs/aws/updated-amazon-linux-ami-201203-now-available/> |
| 2011.09 | AMI 2011.09 | 2011-09-26 | 2020-12-31 | 2023-12-31 | 2011.09 |  | <https://aws.amazon.com/blogs/aws/amazon-linux-ami-production-status-new-features/> |
| 2010.11 | AMI 2010.11 | 2010-12-01 | 2020-12-31 | 2023-12-31 | 2010.11 |  | <https://aws.amazon.com/blogs/aws/amazon-linux-ami-2010111-released/> |

Changelog link template: `https://docs.aws.amazon.com/AL2/latest/relnotes/relnotes-{{'__LATEST_RELEASE_DATE__'|replace:'-',''}}.html`

## Product details

- **addedAt**: 2021-04-07
- **category**: os
- **tags**: amazon linux-distribution
- **iconSlug**: amazonaws
- **permalink**: /amazon-linux
- **versionCommand**: cat /etc/system-release
- **releasePolicyLink**: <https://docs.aws.amazon.com/AL2/latest/relnotes/relnotes-al2.html>
- **eoasColumn**: Standard Support
- **eolColumn**: Security Support

### Identifiers

- **cpe**: `cpe:2.3:o:amazon:linux`
- **cpe**: `cpe:2.3:o:amazon:amazon_linux`
- **cpe**: `cpe:/o:amazon:linux`
- **cpe**: `cpe:/o:amazon:amazon_linux`
- **purl**: `pkg:docker/library/amazonlinux`

### Auto

- **methods**:
  - docker_hub: library/amazonlinux; **regex**: `^(?P<version>\d+(\.\d+){2,4})$`; **template**: `{{version}}`
