---
id: "eol-anthropic-claude"
title: "Anthropic Claude end-of-life and support dates"
aliases:
  - "Anthropic Claude"
  - "anthropic-claude"
eol:
  product: "anthropic-claude"
  category: "service"
---

# Anthropic Claude end-of-life and support dates

> [Anthropic Claude](https://platform.claude.com/docs/en/about-claude/models/overview) is a family of large language models provided by Anthropic.

{: .warning }
> This page tracks Claude model availability on the Anthropic API.
> This does not include the Claude app, Claude Code, or third-party integrations such as Amazon Bedrock and Google Cloud Vertex AI.

Anthropic uses the following terms to describe the model lifecycle:

- **Active**: The model is fully supported and recommended for use.
- **Deprecated**: The model is no longer available for new customers but continues to be available for existing users until retirement. Deprecation date is same as the "Active Support" end date in the above table.
  Anthropic assigns a retirement date at this point.
- **Retired**: The model is no longer available for use. Requests to retired models will fail. Retirement date is same as the "Deprecated Support" end date in the above table.

**Note** Deprecated models are likely to be less reliable than active models.
Anthropic recommends moving workloads to active models to maintain the highest level of support and reliability.

Customers with active deployments receive at least 60 days notice before retirement for publicly released models.
Anthropic recommends auditing API usage to discover model usage and testing replacement models before retirement.
Claude Mythos 5 is offered in limited availability to approved customers and does not have a published retirement date.

Anthropic has committed to preserve the weights of publicly released models and may make past models available again in the future.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Label | Released | Active support | Deprecated support | Changelog | recommendedReplacement |
| --- | --- | --- | --- | --- | --- | --- |
| claude-opus-5-6 | Claude Opus 5.6 | 2026-12-21 | No | 2027-12-21 | <https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6> | N/A |
| claude-sonnet-5-6 | Claude Sonnet 5.6 | 2026-12-21 | No | 2027-12-21 | <https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6> | N/A |
| claude-mythos-5-2 | Claude Mythos 5.2 | 2026-11-09 | No | 2027-11-09 | <https://www.anthropic.com/claude-fable-and-mythos-5-2> | N/A |
| claude-fable-5-2 | Claude Fable 5.2 | 2026-11-09 | No | 2027-11-09 | <https://www.anthropic.com/claude-fable-and-mythos-5-2> | N/A |
| claude-haiku-5-5 | Claude Haiku 5.5 | 2026-10-07 | No | 2027-10-07 | <https://www.anthropic.com/claude-haiku-5-5> | N/A |
| claude-sonnet-5-5 | Claude Sonnet 5.5 | 2026-09-28 | No | 2027-09-28 | <https://www.anthropic.com/claude-sonnet-5-5> | N/A |
| claude-opus-5-5 | Claude Opus 5.5 | 2026-09-22 | No | 2027-09-22 | <https://www.anthropic.com/claude-opus-5-5> | N/A |
| claude-mythos-5-1 | Claude Mythos 5.1 | 2026-09-01 | No | 2027-09-01 | <https://www.anthropic.com/claude-fable-and-mythos-5-1> | N/A |
| claude-fable-5-1 | Claude Fable 5.1 | 2026-09-01 | No | 2027-09-01 | <https://www.anthropic.com/claude-fable-and-mythos-5-1> | N/A |
| claude-opus-5 | Claude Opus 5 | 2026-07-24 | No | 2027-07-24 | <https://www.anthropic.com/news/claude-opus-5> | N/A |
| claude-sonnet-5 | Claude Sonnet 5 | 2026-06-30 | No | 2027-06-30 | <https://www.anthropic.com/news/claude-sonnet-5> | N/A |
| claude-mythos-5 | Claude Mythos 5 | 2026-06-09 | No | 2027-06-09 | <https://www.anthropic.com/news/claude-fable-5-mythos-5> | N/A |
| claude-fable-5 | Claude Fable 5 | 2026-06-09 | No | 2027-06-09 | <https://www.anthropic.com/news/claude-fable-5-mythos-5> | N/A |
| claude-opus-4-8 | Claude Opus 4.8 | 2026-05-28 | No | 2027-05-28 | <https://www.anthropic.com/news/claude-opus-4-8> | N/A |
| claude-opus-4-7 | Claude Opus 4.7 | 2026-04-16 | No | 2027-04-16 | <https://www.anthropic.com/news/claude-opus-4-7> | N/A |
| claude-sonnet-4-6 | Claude Sonnet 4.6 | 2026-02-17 | No | 2027-02-17 | <https://www.anthropic.com/news/claude-sonnet-4-6> | N/A |
| claude-opus-4-6 | Claude Opus 4.6 | 2026-02-05 | No | 2027-02-05 | <https://www.anthropic.com/news/claude-opus-4-6> | N/A |
| claude-opus-4-5-20251101 | Claude Opus 4.5 | 2025-11-24 | 2026-11-23 | 2027-01-22 | <https://www.anthropic.com/news/claude-opus-4-5> | claude-opus-5-6 or claude-opus-5-5 |
| claude-haiku-4-5-20251001 | Claude Haiku 4.5 | 2025-10-15 | No | 2026-10-15 | <https://www.anthropic.com/news/claude-haiku-4-5> | N/A |
| claude-sonnet-4-5-20250929 | Claude Sonnet 4.5 | 2025-09-29 | 2026-09-30 | 2026-11-30 | <https://platform.claude.com/docs/en/about-claude/model-deprecations> | claude-sonnet-5-6 |
| claude-opus-4-1-20250805 | Claude Opus 4.1 | 2025-08-05 | 2026-06-05 | 2026-08-05 | <https://www.anthropic.com/news/claude-opus-4-1> | claude-opus-4-8 |
| claude-sonnet-4-20250514 | Claude Sonnet 4 | 2025-05-22 | 2026-04-14 | 2026-06-15 | <https://www.anthropic.com/news/claude-4> | claude-sonnet-5-5 |
| claude-opus-4-20250514 | Claude Opus 4 | 2025-05-22 | 2026-04-14 | 2026-06-15 | <https://www.anthropic.com/news/claude-4> | claude-opus-4-8 |
| claude-3-7-sonnet-20250219 | Claude Sonnet 3.7 | 2025-02-24 | 2025-10-28 | 2026-02-19 | <https://www.anthropic.com/news/claude-3-7-sonnet> | claude-sonnet-5-5 |
| claude-3-5-haiku-20241022 | Claude Haiku 3.5 | 2024-10-22 | 2025-12-19 | 2026-02-19 | <https://www.anthropic.com/news/3-5-models-and-computer-use> | claude-haiku-4-5-20251001 |
| claude-3-5-sonnet-20241022 | Claude Sonnet 3.5 (20241022) | 2024-10-22 | 2025-08-13 | 2025-10-28 | <https://www.anthropic.com/news/3-5-models-and-computer-use> | claude-sonnet-5-5 |
| claude-3-5-sonnet-20240620 | Claude Sonnet 3.5 (20240620) | 2024-06-21 | 2025-08-13 | 2025-10-28 | <https://www.anthropic.com/news/claude-3-5-sonnet> | claude-sonnet-5-5 |
| claude-3-haiku-20240307 | Claude Haiku 3 | 2024-03-13 | 2026-02-19 | 2026-04-20 | <https://www.anthropic.com/news/claude-3-haiku> | claude-haiku-4-5-20251001 |
| claude-3-opus-20240229 | Claude Opus 3 | 2024-03-04 | 2025-06-30 | 2026-01-05 | <https://www.anthropic.com/news/claude-3-family> | claude-opus-4-8 |
| claude-3-sonnet-20240229 | Claude Sonnet 3 | 2024-03-04 | 2025-01-21 | 2025-07-21 | <https://www.anthropic.com/news/claude-3-family> | claude-sonnet-5-5 |
| claude-2.1 | Claude 2.1 | 2023-11-21 | 2025-01-21 | 2025-07-21 | <https://platform.claude.com/docs/en/about-claude/model-deprecations#2025-01-21-claude-2-claude-2-1-and-claude-sonnet-3-models> | claude-opus-4-8 |
| claude-instant-1.2 | Claude Instant 1.2 | 2023-08-09 | 2024-11-06 | 2024-11-06 | <https://www.anthropic.com/news/releasing-claude-instant-1-2> | claude-haiku-4-5-20251001 |
| claude-2.0 | Claude 2.0 | 2023-07-11 | 2025-01-21 | 2025-07-21 | <https://www.anthropic.com/news/claude-2> | claude-opus-4-8 |
| claude-1.3 | Claude 1.3 | 2023-04-18 | 2024-09-04 | 2024-11-06 | <https://www.maginative.com/article/anthropic-releases-safer-improved-version-of-ai-assistant-claude/> | claude-haiku-4-5-20251001 |
| claude-instant-1.1 | Claude Instant 1.1 | 2023-03-31 | 2024-11-06 | 2024-11-06 | None | claude-haiku-4-5-20251001 |
| claude-1.2 | Claude 1.2 | 2023-03-14 | 2024-09-04 | 2024-11-06 | None | claude-haiku-4-5-20251001 |
| claude-1.1 | Claude 1.1 | 2023-03-14 | 2024-09-04 | 2024-11-06 | None | claude-haiku-4-5-20251001 |
| claude-instant-1.0 | Claude Instant 1.0 | 2023-03-14 | 2024-09-04 | 2024-11-06 | <https://www.anthropic.com/news/introducing-claude> | claude-haiku-4-5-20251001 |
| claude-1.0 | Claude 1.0 | 2023-03-14 | 2024-09-04 | 2024-11-06 | <https://www.anthropic.com/news/introducing-claude> | claude-haiku-4-5-20251001 |

Changelog link template: `https://www.anthropic.com/news/__RELEASE_CYCLE__`

## Product details

- **addedAt**: 2026-03-10
- **category**: service
- **tags**: llm
- **iconSlug**: anthropic
- **permalink**: /claude
- **releasePolicyLink**: <https://platform.claude.com/docs/en/about-claude/model-deprecations>
- **eoasColumn**: Active support
- **eolColumn**: Deprecated support
- **latestColumn**: false

### Alternate urls

- /anthropic-claude

### Custom fields

- **name**: recommendedReplacement; **display**: after-latest-column; **label**: Recommended replacement; **description**: Replacement model from Anthropic deprecation history; **link**: <https://platform.claude.com/docs/en/about-claude/model-deprecations#deprecation-history>

### Auto

- **methods**:
  - release_table: <https://platform.claude.com/docs/en/about-claude/model-deprecations#deprecation-history>
    - **fields**:
      - **releaseCycle**:
        - **column**: Deprecated Model
        - **regex**: `^(?P<value>.+)$`
      - **eol**: Retirement Date
      - **recommendedReplacement**: Recommended Replacement
  - release_table: <https://platform.claude.com/docs/en/about-claude/model-deprecations#model-status>
    - **fields**:
      - **releaseCycle**:
        - **column**: API Model Name
        - **regex**: `^(?P<value>.+)$`
        - regex_exclude: `^claude-mythos-preview$`
      - **eoas**: Deprecated
      - **eol**:
        - **column**: Tentative Retirement Date
        - **regex**: ^(Not sooner than )?(?P\<value\>.+)\$
