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
- AI-assisted social content composition from news, blog posts, businesses, listings or custom topics; tone selection, alternate draft, Instagram-specific caption and hashtag suggestions.
- One-click distribution to selected Facebook, LinkedIn and Instagram accounts, with previews, API quota display and per-platform results.
- Business listings, verification, moderation and analytics.

## Application screenshots

These are captures of the original Next.js admin interface running in an isolated local demonstration with synthetic API responses and an offline font fallback. All contact details, article titles, activity counts and costs shown are fictional examples, not production results. External network requests and real writes were blocked during the browser demos; no actual calls, emails, AI-provider requests or social posts were made. The social studio additionally used local mock responses for generation and publication actions.

### Social publishing studio — news to three platforms

Select an editorial news item, request AI-assisted post copy, edit the main message and Instagram-specific caption, review suggested hashtags and previews, then submit to Facebook, LinkedIn and Instagram with one button.

![News composer and one-click publishing](screenshots/09-social-news-composer.png)

![Simulated per-platform publication results](screenshots/10-social-publication-result.png)

The original UI was exercised end to end with an intercepted generation request and one intercepted publication request containing all three selected platforms. Drafts, artwork, account connections, quotas and successful results were simulated; no AI provider or social network was contacted and no content was posted. Both captures are marked as offline demos.

### Administrative workspace

![Admin overview](screenshots/01-admin-dashboard.png)

### AI voice outreach and budget controls

![Voice outreach dashboard](screenshots/03-voice-outreach.png)

### Call history and manual dialer

![Call history](screenshots/05-call-history.png)

![Filled demonstration dialer](screenshots/05-dialer.png)

### News and email workflows

![News editorial workflow](screenshots/02-news-pipeline.png)

![Email queue dashboard](screenshots/04-email-dashboard.png)

### Call analysis and transcript

![Call analysis and transcript](screenshots/06-call-analysis.png)

### Voice agent settings and prompt

![Voice agent settings and prompt](screenshots/07-agent-configuration.png)

### RSS source management

![RSS source management](screenshots/08-news-sources.png)

### Business discovery and duplicate checks

![Business discovery and duplicate checks](screenshots/11-business-discovery.png)

### AI-assisted reply workbench

![AI-assisted reply workbench](screenshots/12-ai-reply-studio.png)

The original interface displays mock discovery results and three simulated response drafts. Quality warnings are produced by the UI; no businesses were imported, no provider contacted, and no replies posted.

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
    J --> K[Social composer]
    K --> L[Facebook / LinkedIn / Instagram]
    L --> M[Per-platform publication status]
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
