<p align="center">
  <img src="assets/banner.svg" alt="EazyInWay" width="100%">
</p>

# EazyInWay

## Overview

EazyInWay combines a transportation marketplace with an administrative system for managing listings, businesses, communications and content. A major part of the project is the tooling behind the public-facing site.

## Admin capabilities

- Business discovery using external search APIs, normalization, duplicate detection and discovery history.
- AI voice agent configuration, manually initiated outreach and call result tracking.
- Webhook processing of call status, transcripts, summaries and collected contact information.
- Conditional email follow-up workflows and administration of email queues and templates.
- News collection, duplicate detection, AI-assisted draft generation, editorial review and publication.
- Social content tools, business listings, verification, moderation and analytics.

## Architecture

```mermaid
flowchart LR
    A[Next.js admin dashboard] --> B[FastAPI service]
    B --> C[(PostgreSQL)]
    B --> D[Voice AI provider]
    D --> E[Verified webhook]
    E --> B
    B --> F[Email queue]
    G[Background workers] --> C
    G --> H[Discovery and news sources]
    G --> I[AI content processing]
    I --> J[Editorial review]
```

Voice workflows distinguish manual call initiation from conditional follow-up. News drafts go through review before publication.

## Selected source examples

| File | Purpose |
| --- | --- |
| [newsFormat.ts](samples/newsFormat.ts) | News dates, article paths and category display. |
| [priceFormat.ts](samples/priceFormat.ts) | Normalization and formatting of marketplace prices. |
| [news-response-parser.py](samples/news-response-parser.py) | Extracted and adapted response normalization logic from the AI news integration, with no network calls or credentials. |

The full voice and publishing integrations are described here, not distributed. The Python sample is a standalone adaptation, not the complete production module.

## Stack

Python · FastAPI · Next.js · React · TypeScript · PostgreSQL · React Native · OpenAI API · Retell AI · background workers · webhooks

## Repository scope

This is a technical showcase, not the entire marketplace. No business contact lists, call recordings, transcripts, real user data, provider credentials, account identifiers, or production settings are included. The original services are not hosted by this repository.
