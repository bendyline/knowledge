---
id: "eol-openai-api-models"
title: "OpenAI API Models end-of-life and support dates"
aliases:
  - "OpenAI API Models"
  - "openai-api-models"
  - "openai"
eol:
  product: "openai-api-models"
  category: "service"
---

# OpenAI API Models end-of-life and support dates

> [OpenAI models](https://developers.openai.com/api/docs/models) are large language, image,
> audio, transcription, embedding, and open-weight models available through the OpenAI API.

{: .warning }

> This page tracks stable model availability in the OpenAI API.
> It does not include models in preview or available only through ChatGPT or third-party platforms.
> OpenAI Daybreak Blue and OpenAI Daybreak Red models are also not documented on this page.

OpenAI uses the following terms to describe the model lifecycle:

- **Active**: The model is fully supported and recommended for use.
- **Deprecated**: The model has been announced for retirement and is no longer recommended for new work.
  Requests to deprecated models will continue to work until retirement.
- **Shut down** or **sunsetted**: The model is no longer accessible. Requests to retired models will fail.

Before shutting down a model, OpenAI generally provides at least six months' notice for generally available models
and three months' notice for specialized variants.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Label | Released | Active support | Deprecated support | Changelog | recommendedReplacement | staleReleaseThresholdDays |
| --- | --- | --- | --- | --- | --- | --- | --- |
| gpt-6.2-cyber | GPT-6.2 Cyber | 2026-12-21 | No | No | <https://developers.openai.com/api/docs/models/gpt-6.2-cyber> |  |  |
| gpt-live-1.2 | GPT-Live-1.2 | 2026-12-18 | No | No | <https://developers.openai.com/api/docs/models/gpt-live-1.2> |  |  |
| gpt-6.3-astra | GPT-6.3 Astra | 2026-12-11 | No | No | <https://developers.openai.com/api/docs/models/gpt-6.3-astra> |  |  |
| gpt-live-1.1 | GPT-Live-1.1 | 2026-11-19 | No | No | <https://developers.openai.com/api/docs/models/gpt-live-1.1> | N/A |  |
| gpt-6.2-astra | GPT-6.2 Astra | 2026-11-17 | No | No | <https://developers.openai.com/api/docs/models/gpt-6.2-astra> |  |  |
| gpt-6.2-sol | GPT-6.2 Sol | 2026-11-17 | No | No | <https://developers.openai.com/api/docs/models/gpt-6.2-sol> |  |  |
| gpt-6-cyber | GPT-6 Cyber | 2026-11-05 | No | No | <https://developers.openai.com/api/docs/models/gpt-6-cyber> |  |  |
| gpt-image-2.6-sunburst | GPT-Image-2.6 Sunburst | 2026-11-04 | No | No | <https://developers.openai.com/api/docs/models/gpt-image-2.6-sunburst> |  |  |
| gpt-image-2.6-flare | GPT-Image-2.6 Flare | 2026-11-04 | No | No | <https://developers.openai.com/api/docs/models/gpt-image-2.6-flare> |  |  |
| gpt-6.1-terra | GPT-6.1 Terra | 2026-10-26 | No | No | <https://developers.openai.com/api/docs/models/gpt-6.1-terra> |  |  |
| gpt-6.1-sol | GPT-6.1 Sol | 2026-09-29 | No | No | <https://developers.openai.com/api/docs/models/gpt-6.1-sol> |  |  |
| gpt-6-sol | GPT-6 Sol | 2026-09-22 | No | No | <https://developers.openai.com/api/docs/models/gpt-6-sol> | N/A |  |
| gpt-6-luna | GPT-6 Luna | 2026-09-22 | No | No | <https://developers.openai.com/api/docs/models/gpt-6-luna> | N/A |  |
| gpt-image-2.5-sunburst | GPT-Image-2.5 Sunburst | 2026-09-08 | No | No | <https://developers.openai.com/api/docs/models/gpt-image-2.5-sunburst> | N/A |  |
| gpt-image-2.5-flare | GPT-Image-2.5 Flare | 2026-09-03 | No | No | <https://developers.openai.com/api/docs/models/gpt-image-2.5-flare> | N/A |  |
| gpt-6-astra | GPT-6 Astra | 2026-09-03 | No | No | <https://developers.openai.com/api/docs/models/gpt-6-astra> | N/A |  |
| gpt-5.6-cyber | GPT-5.6 Cyber | 2026-08-07 | No | No | <https://developers.openai.com/api/docs/models/gpt-5.6-cyber> | N/A |  |
| gpt-live-transcribe | GPT-Live-Transcribe | 2026-07-29 | No | No | <https://developers.openai.com/api/docs/models/gpt-live-transcribe> | N/A |  |
| gpt-transcribe | GPT-Transcribe | 2026-07-29 | No | No | <https://developers.openai.com/api/docs/models/gpt-transcribe> | N/A |  |
| gpt-5.6-luna | GPT-5.6 Luna | 2026-07-09 | No | No | <https://developers.openai.com/api/docs/models/gpt-5.6-luna> | N/A |  |
| gpt-5.6-terra | GPT-5.6 Terra | 2026-07-09 | No | No | <https://developers.openai.com/api/docs/models/gpt-5.6-terra> | N/A |  |
| gpt-5.6-sol | GPT-5.6 Sol | 2026-07-09 | No | No | <https://developers.openai.com/api/docs/models/gpt-5.6-sol> | N/A |  |
| gpt-live-1 | GPT-Live-1 | 2026-07-08 | 2026-12-01 | 2027-06-01 | <https://developers.openai.com/api/docs/models/gpt-live-1> | gpt-live-1.1 |  |
| gpt-realtime-2.1 | GPT-Realtime-2.1 | 2026-07-06 | No | No | <https://developers.openai.com/api/docs/models/gpt-realtime-2.1> | N/A |  |
| gpt-realtime-2.1-mini | GPT-Realtime-2.1 mini | 2026-07-06 | No | No | <https://developers.openai.com/api/docs/models/gpt-realtime-2.1-mini> | N/A |  |
| gpt-realtime-2 | GPT-Realtime-2 | 2026-05-07 | 2026-12-01 | 2027-06-01 | <https://developers.openai.com/api/docs/models/gpt-realtime-2> | gpt-realtime-2.1 |  |
| gpt-realtime-translate | GPT-Realtime-Translate | 2026-05-07 | No | No | <https://developers.openai.com/api/docs/models/gpt-realtime-translate> | N/A |  |
| gpt-realtime-whisper | GPT-Realtime-Whisper | 2026-05-07 | No | No | <https://developers.openai.com/api/docs/models/gpt-realtime-whisper> | N/A |  |
| chat-latest | Chat Latest | 2026-05-05 | No | No | <https://developers.openai.com/api/docs/models/chat-latest> | N/A |  |
| gpt-5.5 | GPT-5.5 | 2026-04-23 | No | No | <https://developers.openai.com/api/docs/models/gpt-5.5> | N/A |  |
| gpt-5.5-pro | GPT-5.5 Pro | 2026-04-23 | No | No | <https://developers.openai.com/api/docs/models/gpt-5.5-pro> | N/A |  |
| gpt-image-2 | GPT-Image-2 | 2026-04-21 | 2026-11-10 | 2027-02-10 | <https://developers.openai.com/api/docs/models/gpt-image-2> | gpt-image-2.6-sunburst or gpt-image-2.6-flare |  |
| gpt-5.4-mini | GPT-5.4 mini | 2026-03-17 | No | No | <https://developers.openai.com/api/docs/models/gpt-5.4-mini> | N/A |  |
| gpt-5.4-nano | GPT-5.4 nano | 2026-03-17 | 2026-10-01 | 2027-04-01 | <https://developers.openai.com/api/docs/models/gpt-5.4-nano> | gpt-6-luna |  |
| gpt-5.4 | GPT-5.4 | 2026-03-05 | No | No | <https://developers.openai.com/api/docs/models/gpt-5.4> | N/A |  |
| gpt-5.4-pro | GPT-5.4 Pro | 2026-03-05 | No | No | <https://developers.openai.com/api/docs/models/gpt-5.4-pro> | N/A |  |
| gpt-5.3-chat-latest | GPT-5.3 Chat | 2026-03-03 | 2026-05-08 | 2026-08-10 | <https://developers.openai.com/api/docs/models/gpt-5.3-chat-latest> | gpt-5.6-sol |  |
| gpt-audio-1.5 | GPT-Audio-1.5 | 2026-02-23 | No | No | <https://developers.openai.com/api/docs/models/gpt-audio-1.5> | N/A |  |
| gpt-realtime-1.5 | GPT-Realtime-1.5 | 2026-02-23 | No | No | <https://developers.openai.com/api/docs/models/gpt-realtime-1.5> | N/A |  |
| gpt-5.3-codex | GPT-5.3-Codex | 2026-02-05 | 2026-10-01 | 2027-04-01 | <https://developers.openai.com/api/docs/models/gpt-5.3-codex> | gpt-6.2-sol |  |
| gpt-audio | GPT-Audio | 2026-01-19 | 2026-07-20 | 2027-01-20 | <https://developers.openai.com/api/docs/models/gpt-audio> | gpt-audio-1.5 |  |
| gpt-5.2-codex | GPT-5.2-Codex | 2025-12-18 | 2026-04-22 | 2026-07-23 | <https://developers.openai.com/api/docs/models/gpt-5.2-codex> | gpt-5.6-sol |  |
| gpt-image-1.5 | GPT Image 1.5 | 2025-12-16 | 2026-06-02 | 2026-12-01 | <https://developers.openai.com/api/docs/models/gpt-image-1.5> | gpt-image-2.6-sunburst or gpt-image-2.6-flare |  |
| gpt-5.2 | GPT-5.2 | 2025-12-11 | No | No | <https://developers.openai.com/api/docs/models/gpt-5.2> | N/A |  |
| gpt-5.2-chat-latest | GPT-5.2 Chat | 2025-12-11 | 2026-05-08 | 2026-08-10 | <https://developers.openai.com/api/docs/models/gpt-5.2-chat-latest> | gpt-5.6-sol |  |
| gpt-5.2-pro | GPT-5.2 Pro | 2025-12-11 | No | No | <https://developers.openai.com/api/docs/models/gpt-5.2-pro> | N/A |  |
| gpt-5.1-codex-max | GPT-5.1-Codex-Max | 2025-11-19 | 2026-04-22 | 2026-07-23 | <https://developers.openai.com/api/docs/models/gpt-5.1-codex-max> | gpt-5.6-sol |  |
| gpt-5.1-codex | GPT-5.1-Codex | 2025-11-13 | 2026-04-22 | 2026-07-23 | <https://developers.openai.com/api/docs/models/gpt-5.1-codex> | gpt-5.6-sol |  |
| gpt-5.1-codex-mini | GPT-5.1-Codex-Mini | 2025-11-13 | 2026-04-22 | 2026-07-23 | <https://developers.openai.com/api/docs/models/gpt-5.1-codex-mini> | gpt-5.6-terra |  |
| gpt-5.1 | GPT-5.1 | 2025-11-12 | 2026-10-01 | 2027-04-01 | <https://developers.openai.com/api/docs/models/gpt-5.1> | gpt-6.2-sol |  |
| gpt-5.1-chat-latest | GPT-5.1 Chat | 2025-11-12 | 2026-04-22 | 2026-07-23 | <https://developers.openai.com/api/docs/models/gpt-5.1-chat-latest> | gpt-5.6-sol |  |
| gpt-4o-transcribe-diarize | GPT-4o Transcribe Diarize | 2025-10-18 | 2026-08-26 | 2027-02-26 | <https://developers.openai.com/api/docs/models/gpt-4o-transcribe-diarize> | gpt-live-transcribe or gpt-transcribe |  |
| gpt-image-1-mini | GPT Image 1 mini | 2025-10-06 | 2026-06-02 | 2026-12-01 | <https://developers.openai.com/api/docs/models/gpt-image-1-mini> | gpt-image-2.6-sunburst or gpt-image-2.6-flare |  |
| gpt-audio-mini | GPT-Audio mini | 2025-10-06 | 2026-07-20 | 2027-01-20 | <https://developers.openai.com/api/docs/models/gpt-audio-mini> | gpt-audio-1.5 |  |
| gpt-realtime-mini | GPT-Realtime mini | 2025-10-06 | 2026-07-20 | 2027-01-20 | <https://developers.openai.com/api/docs/models/gpt-realtime-mini> | gpt-realtime-2.1-mini |  |
| sora-2 | Sora 2 | 2025-09-30 | 2026-03-24 | 2026-09-24 | <https://developers.openai.com/api/docs/models/sora-2> | — |  |
| sora-2-pro | Sora 2 Pro | 2025-09-30 | 2026-03-24 | 2026-09-24 | <https://developers.openai.com/api/docs/models/sora-2-pro> | — |  |
| gpt-5-codex | GPT-5-Codex | 2025-09-15 | 2026-04-22 | 2026-07-23 | <https://developers.openai.com/api/docs/models/gpt-5-codex> | gpt-5.6-sol |  |
| gpt-realtime | GPT-Realtime | 2025-08-28 | 2026-07-20 | 2027-01-20 | <https://developers.openai.com/api/docs/models/gpt-realtime> | gpt-realtime-2.1 |  |
| gpt-5 | GPT-5 | 2025-08-07 | 2026-06-11 | 2026-12-11 | <https://developers.openai.com/api/docs/models/gpt-5> | gpt-6.2-sol |  |
| gpt-5-chat-latest | GPT-5 Chat | 2025-08-07 | 2026-04-22 | 2026-07-23 | <https://developers.openai.com/api/docs/models/gpt-5-chat-latest> | gpt-5.6-sol |  |
| gpt-5-mini | GPT-5 mini | 2025-08-07 | 2026-06-11 | 2026-12-11 | <https://developers.openai.com/api/docs/models/gpt-5-mini> | gpt-6.1-terra |  |
| gpt-5-nano | GPT-5 nano | 2025-08-07 | 2026-06-11 | 2026-12-11 | <https://developers.openai.com/api/docs/models/gpt-5-nano> | gpt-6-luna |  |
| gpt-5-pro | GPT-5 pro | 2025-08-07 | 2026-06-11 | 2026-12-11 | <https://developers.openai.com/api/docs/models/gpt-5-pro> | gpt-6.2-sol ( reasoning.mode: pro ) in the Responses API |  |
| gpt-oss-120b | gpt-oss-120b | 2025-08-05 | No | No | <https://developers.openai.com/api/docs/models/gpt-oss-120b> | N/A |  |
| gpt-oss-20b | gpt-oss-20b | 2025-08-05 | No | No | <https://developers.openai.com/api/docs/models/gpt-oss-20b> | N/A |  |
| codex-mini-latest | codex-mini-latest | 2025-05-16 | 2025-11-17 | 2026-02-12 | <https://developers.openai.com/api/docs/models/codex-mini-latest> | gpt-5-codex-mini |  |
| o3 | o3 | 2025-04-16 | 2026-06-11 | 2026-12-11 | <https://developers.openai.com/api/docs/models/o3> | gpt-6.2-sol |  |
| o3-pro | o3-pro | 2025-04-16 | 2026-06-11 | 2026-12-11 | <https://developers.openai.com/api/docs/models/o3-pro> | gpt-6.2-sol ( reasoning.mode: pro ) in the Responses API |  |
| o4-mini | o4-mini | 2025-04-16 | 2026-04-22 | 2026-10-23 | <https://developers.openai.com/api/docs/models/o4-mini> | gpt-5.6-terra |  |
| gpt-4.1 | GPT-4.1 | 2025-04-14 | 2026-10-14 | 2027-01-14 | <https://developers.openai.com/api/docs/models/gpt-4.1> | gpt-6-luna |  |
| gpt-4.1-mini | GPT-4.1 mini | 2025-04-14 | 2026-10-14 | 2027-01-14 | <https://developers.openai.com/api/docs/models/gpt-4.1-mini> | gpt-6-luna |  |
| gpt-4.1-nano | GPT-4.1 nano | 2025-04-14 | 2026-04-22 | 2026-10-23 | <https://developers.openai.com/api/docs/models/gpt-4.1-nano> | gpt-5.6-luna |  |
| chatgpt-image-latest | chatgpt-image-latest | 2025-03-25 | 2026-06-02 | 2026-12-01 | <https://developers.openai.com/api/docs/models/chatgpt-image-latest> | gpt-image-2.6-sunburst or gpt-image-2.6-flare |  |
| gpt-image-1 | GPT Image 1 | 2025-03-25 | 2026-04-22 | 2026-10-23 | <https://developers.openai.com/api/docs/models/gpt-image-1> | gpt-image-2.5-sunburst or gpt-image-2.5-flare |  |
| gpt-4o-mini-transcribe | GPT-4o Mini Transcribe | 2025-03-20 | 2026-07-20 | 2027-01-20 | <https://developers.openai.com/api/docs/models/gpt-4o-mini-transcribe> | gpt-4o-mini-transcribe-2025-12-15 |  |
| gpt-4o-mini-tts | GPT-4o mini TTS | 2025-03-20 | 2026-10-01 | 2027-01-06 | <https://developers.openai.com/api/docs/models/gpt-4o-mini-tts> | gpt-realtime-2.1-mini |  |
| gpt-4o-transcribe | GPT-4o Transcribe | 2025-03-20 | 2026-08-26 | 2027-02-26 | <https://developers.openai.com/api/docs/models/gpt-4o-transcribe> | gpt-live-transcribe or gpt-transcribe |  |
| o1-pro | o1-pro | 2025-03-19 | 2026-04-22 | 2026-10-23 | <https://developers.openai.com/api/docs/models/o1-pro> | gpt-5.6-sol ( reasoning.mode: pro ) |  |
| o3-deep-research | o3-deep-research | 2025-02-02 | 2026-04-22 | 2026-07-23 | <https://developers.openai.com/api/docs/models/o3-deep-research> | gpt-5.6-sol |  |
| o4-mini-deep-research | o4-mini-deep-research | 2025-02-02 | 2026-04-22 | 2026-07-23 | <https://developers.openai.com/api/docs/models/o4-mini-deep-research> | gpt-5.6-sol |  |
| o3-mini | o3-mini | 2025-01-31 | 2026-04-22 | 2026-10-23 | <https://developers.openai.com/api/docs/models/o3-mini> | gpt-5.6-sol |  |
| o1 | o1 | 2024-12-05 | 2026-04-22 | 2026-10-23 | <https://developers.openai.com/api/docs/models/o1> | gpt-5.6-sol |  |
| omni-moderation-latest | omni-moderation | 2024-09-26 | No | No | <https://developers.openai.com/api/docs/models/omni-moderation-latest> | N/A |  |
| o1-mini | o1-mini | 2024-09-12 | 2025-04-28 | 2025-10-27 | <https://developers.openai.com/api/docs/models/o1-mini> | o4-mini |  |
| chatgpt-4o-latest | ChatGPT-4o | 2024-08-14 | 2025-11-18 | 2026-02-17 | <https://developers.openai.com/api/docs/models/chatgpt-4o-latest> | gpt-5.1-chat-latest |  |
| gpt-4o-mini | GPT-4o mini | 2024-07-18 | 2026-10-14 | 2027-01-14 | <https://developers.openai.com/api/docs/models/gpt-4o-mini> | gpt-6-luna |  |
| gpt-4o | GPT-4o | 2024-05-13 | 2026-10-14 | 2027-01-14 | <https://developers.openai.com/api/docs/models/gpt-4o> | gpt-6-luna |  |
| text-embedding-3-large | text-embedding-3-large | 2024-01-25 | No | No | <https://developers.openai.com/api/docs/models/text-embedding-3-large> | N/A |  |
| text-embedding-3-small | text-embedding-3-small | 2024-01-25 | No | No | <https://developers.openai.com/api/docs/models/text-embedding-3-small> | N/A |  |
| gpt-4-turbo | GPT-4 Turbo | 2023-11-06 | 2026-04-22 | 2026-10-23 | <https://developers.openai.com/api/docs/models/gpt-4-turbo> | gpt-5.6-sol |  |
| tts-1 | TTS-1 | 2023-11-06 | 2026-10-01 | 2027-01-06 | <https://developers.openai.com/api/docs/models/tts-1> | gpt-realtime-2.1-mini |  |
| tts-1-hd | TTS-1 HD | 2023-11-06 | 2026-10-01 | 2027-01-06 | <https://developers.openai.com/api/docs/models/tts-1-hd> | gpt-realtime-2.1-mini |  |
| babbage-002 | babbage-002 | 2023-08-22 | 2025-09-26 | 2026-09-28 | <https://developers.openai.com/api/docs/models/babbage-002> | gpt-5.6-terra |  |
| davinci-002 | davinci-002 | 2023-08-22 | 2025-09-26 | 2026-09-28 | <https://developers.openai.com/api/docs/models/davinci-002> | gpt-5.6-terra |  |
| gpt-4 | GPT-4 | 2023-03-14 | 2026-04-22 | 2026-10-23 | <https://developers.openai.com/api/docs/models/gpt-4> | gpt-5.6-sol |  |
| gpt-3.5-turbo | GPT-3.5 Turbo | 2023-03-01 | 2026-04-22 | 2026-10-23 | <https://developers.openai.com/api/docs/models/gpt-3.5-turbo> | gpt-5.6-terra |  |
| whisper-1 | Whisper | 2022-09-21 | 2026-08-26 | 2027-02-26 | <https://developers.openai.com/api/docs/models/whisper-1> | gpt-live-transcribe or gpt-transcribe |  |
| text-moderation-latest | text-moderation | 2022-08-10 | 2025-04-28 | 2025-10-27 | <https://developers.openai.com/api/docs/models/text-moderation-latest> | omni-moderation |  |
| text-moderation-stable | text-moderation-stable | 2022-08-10 | 2025-04-28 | 2025-10-27 | <https://developers.openai.com/api/docs/models/text-moderation-stable> | omni-moderation |  |
| text-embedding-ada-002 | text-embedding-ada-002 | 2022-01-25 | No | No | <https://developers.openai.com/api/docs/models/text-embedding-ada-002> | N/A | 1460 |

### Release gpt-6.2-cyber details

- **aliases**: (none)

### Release gpt-live-1.2 details

- **aliases**: (none)

### Release gpt-6.3-astra details

- **aliases**: (none)

### Release gpt-live-1.1 details

- **aliases**:
  - gpt-live-1.1
  - gpt-live-1.1

### Release gpt-6.2-astra details

- **aliases**: (none)

### Release gpt-6.2-sol details

- **aliases**: (none)

### Release gpt-6-cyber details

- **aliases**:
  - gpt-6-cyber

### Release gpt-image-2.6-sunburst details

- **aliases**:
  - gpt-image-2.6-sunburst

### Release gpt-image-2.6-flare details

- **aliases**:
  - gpt-image-2.6-flare

### Release gpt-6.1-terra details

- **aliases**:
  - gpt-6.1-terra

### Release gpt-6.1-sol details

- **aliases**:
  - gpt-6.1-sol

### Release gpt-6-sol details

- **aliases**:
  - gpt-6-sol

### Release gpt-6-luna details

- **aliases**:
  - gpt-6-luna

### Release gpt-image-2.5-sunburst details

- **aliases**:
  - gpt-image-2.5-sunburst
  - gpt-image-2.5-sunburst-2026-09-08

### Release gpt-image-2.5-flare details

- **aliases**:
  - gpt-image-2.5-flare
  - gpt-image-2.5-flare-2026-09-08

### Release gpt-6-astra details

- **aliases**:
  - gpt-6-astra

### Release gpt-5.6-cyber details

- **aliases**:
  - gpt-5.6-cyber

### Release gpt-live-transcribe details

- **aliases**:
  - gpt-live-transcribe

### Release gpt-transcribe details

- **aliases**:
  - gpt-transcribe

### Release gpt-5.6-luna details

- **aliases**:
  - gpt-5.6-luna

### Release gpt-5.6-terra details

- **aliases**:
  - gpt-5.6-terra

### Release gpt-5.6-sol details

- **aliases**:
  - gpt-5.6-sol

### Release gpt-live-1 details

- **aliases**:
  - gpt-live-1.1
  - gpt-live-1

### Release gpt-realtime-2.1 details

- **aliases**:
  - gpt-realtime-2.1

### Release gpt-realtime-2.1-mini details

- **aliases**:
  - gpt-realtime-2.1-mini

### Release gpt-realtime-2 details

- **aliases**:
  - gpt-realtime-2

### Release gpt-realtime-translate details

- **aliases**:
  - gpt-realtime-translate

### Release gpt-realtime-whisper details

- **aliases**:
  - gpt-realtime-whisper

### Release chat-latest details

- **aliases**:
  - chat-latest

### Release gpt-5.5 details

- **aliases**:
  - gpt-5.5-2026-04-23

### Release gpt-5.5-pro details

- **aliases**:
  - gpt-5.5-pro-2026-04-23

### Release gpt-image-2 details

- **aliases**:
  - gpt-image-2-2026-04-21

### Release gpt-5.4-mini details

- **aliases**:
  - gpt-5.4-mini-2026-03-17

### Release gpt-5.4-nano details

- **aliases**:
  - gpt-5.4-nano-2026-03-17

### Release gpt-5.4 details

- **aliases**:
  - gpt-5.4-2026-03-05

### Release gpt-5.4-pro details

- **aliases**:
  - gpt-5.4-pro-2026-03-05

### Release gpt-5.3-chat-latest details

- **aliases**:
  - gpt-5.3-chat-latest

### Release gpt-audio-1.5 details

- **aliases**:
  - gpt-audio-1.5

### Release gpt-realtime-1.5 details

- **aliases**:
  - gpt-realtime-1.5

### Release gpt-5.3-codex details

- **aliases**:
  - gpt-5.3-codex

### Release gpt-audio details

- **aliases**:
  - gpt-audio-2025-08-28

### Release gpt-5.2-codex details

- **aliases**:
  - gpt-5.2-codex

### Release gpt-image-1.5 details

- **aliases**:
  - gpt-image-1.5-2025-12-16

### Release gpt-5.2 details

- **aliases**:
  - gpt-5.2-2025-12-11

### Release gpt-5.2-chat-latest details

- **aliases**:
  - gpt-5.2-chat-latest

### Release gpt-5.2-pro details

- **aliases**:
  - gpt-5.2-pro-2025-12-11

### Release gpt-5.1-codex-max details

- **aliases**:
  - gpt-5.1-codex-max

### Release gpt-5.1-codex details

- **aliases**:
  - gpt-5.1-codex

### Release gpt-5.1-codex-mini details

- **aliases**:
  - gpt-5.1-codex-mini

### Release gpt-5.1 details

- **aliases**:
  - gpt-5.1-2025-11-13

### Release gpt-5.1-chat-latest details

- **aliases**:
  - gpt-5.1-chat-latest

### Release gpt-4o-transcribe-diarize details

- **aliases**:
  - gpt-4o-transcribe-diarize

### Release gpt-image-1-mini details

- **aliases**:
  - gpt-image-1-mini

### Release gpt-audio-mini details

- **aliases**:
  - gpt-audio-mini-2025-10-06
  - gpt-audio-mini-2025-12-15

### Release gpt-realtime-mini details

- **aliases**:
  - gpt-realtime-mini-2025-10-06
  - gpt-realtime-mini-2025-12-15

### Release sora-2 details

- **aliases**:
  - sora-2-2025-12-08
  - sora-2-2025-10-06
  - sora-2

### Release sora-2-pro details

- **aliases**:
  - sora-2-pro-2025-10-06
  - sora-2-pro

### Release gpt-5-codex details

- **aliases**:
  - gpt-5-codex

### Release gpt-realtime details

- **aliases**:
  - gpt-realtime-2025-08-28

### Release gpt-5 details

- **aliases**:
  - gpt-5-2025-08-07

### Release gpt-5-chat-latest details

- **aliases**:
  - gpt-5-chat-latest

### Release gpt-5-mini details

- **aliases**:
  - gpt-5-mini-2025-08-07

### Release gpt-5-nano details

- **aliases**:
  - gpt-5-nano-2025-08-07

### Release gpt-5-pro details

- **aliases**:
  - gpt-5-pro-2025-10-06

### Release gpt-oss-120b details

- **aliases**:
  - gpt-oss-120b

### Release gpt-oss-20b details

- **aliases**:
  - gpt-oss-20b

### Release codex-mini-latest details

- **aliases**:
  - codex-mini-latest

### Release o3 details

- **aliases**:
  - o3-2025-04-16

### Release o3-pro details

- **aliases**:
  - o3-pro-2025-06-10

### Release o4-mini details

- **aliases**:
  - o4-mini-2025-04-16

### Release gpt-4.1 details

- **aliases**:
  - gpt-4.1-2025-04-14

### Release gpt-4.1-mini details

- **aliases**:
  - gpt-4.1-mini-2025-04-14

### Release gpt-4.1-nano details

- **aliases**:
  - gpt-4.1-nano-2025-04-14

### Release chatgpt-image-latest details

- **aliases**:
  - chatgpt-image-latest

### Release gpt-image-1 details

- **aliases**:
  - gpt-image-1

### Release gpt-4o-mini-transcribe details

- **aliases**:
  - gpt-4o-mini-transcribe-2025-03-20
  - gpt-4o-mini-transcribe-2025-12-15

### Release gpt-4o-mini-tts details

- **aliases**:
  - gpt-4o-mini-tts-2025-03-20
  - gpt-4o-mini-tts-2025-12-15

### Release gpt-4o-transcribe details

- **aliases**:
  - gpt-4o-transcribe

### Release o1-pro details

- **aliases**:
  - o1-pro-2025-03-19

### Release o3-deep-research details

- **aliases**:
  - o3-deep-research-2025-06-26

### Release o4-mini-deep-research details

- **aliases**:
  - o4-mini-deep-research-2025-06-26

### Release o3-mini details

- **aliases**:
  - o3-mini-2025-01-31

### Release o1 details

- **aliases**:
  - o1-2024-12-17

### Release omni-moderation-latest details

- **aliases**:
  - omni-moderation-2024-09-26

### Release o1-mini details

- **aliases**:
  - o1-mini-2024-09-12

### Release chatgpt-4o-latest details

- **aliases**:
  - chatgpt-4o-latest

### Release gpt-4o-mini details

- **aliases**:
  - gpt-4o-mini-2024-07-18

### Release gpt-4o details

- **aliases**:
  - gpt-4o-2024-11-20
  - gpt-4o-2024-08-06
  - gpt-4o-2024-05-13

### Release text-embedding-3-large details

- **aliases**:
  - text-embedding-3-large

### Release text-embedding-3-small details

- **aliases**:
  - text-embedding-3-small

### Release gpt-4-turbo details

- **aliases**:
  - gpt-4-turbo-2024-04-09

### Release tts-1 details

- **aliases**:
  - tts-1

### Release tts-1-hd details

- **aliases**:
  - tts-1-hd

### Release babbage-002 details

- **aliases**:
  - babbage-002

### Release davinci-002 details

- **aliases**:
  - davinci-002

### Release gpt-4 details

- **aliases**:
  - gpt-4-0613
  - gpt-4-0314

### Release gpt-3.5-turbo details

- **aliases**:
  - gpt-3.5-turbo-0125
  - gpt-3.5-turbo-1106
  - gpt-3.5-turbo-instruct

### Release whisper-1 details

- **aliases**:
  - whisper-1

### Release text-moderation-latest details

- **aliases**:
  - text-moderation-007

### Release text-moderation-stable details

- **aliases**:
  - text-moderation-007

### Release text-embedding-ada-002 details

- **aliases**:
  - text-embedding-ada-002

## Product details

- **addedAt**: 2026-09-05
- **category**: service
- **tags**: llm
- **iconSlug**: openai
- **permalink**: /openai-api-models
- **releasePolicyLink**: <https://developers.openai.com/api/docs/deprecations>
- **latestColumn**: false
- **eoasColumn**: Active support
- **eolColumn**: Deprecated support
- **staleReleaseThresholdDays**: 1095

### Alternate urls

- /openai

### Custom fields

- **name**: aliases; **display**: api-only; **label**: Aliases; **description**: Alternative names for the OpenAI model
- **name**: recommendedReplacement; **display**: after-latest-column; **label**: Recommended replacement; **description**: Recommended replacement from OpenAI's model deprecation notices; **link**: <https://developers.openai.com/api/docs/deprecations>

### Auto

- **methods**:
  - openai_models: <https://developers.openai.com/api/docs/models/all>
  - openai_deprecations: <https://developers.openai.com/api/docs/deprecations>
