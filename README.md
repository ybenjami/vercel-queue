# Contentful + Vercel Queues Lab

## Purpose

A hands-on learning exercise demonstrating durable asynchronous
event processing using Contentful, Next.js and Vercel Queues.

## Architecture

Contentful Entry.publish
→ Next.js Webhook Endpoint
→ Vercel Queue (contentful-events)
→ Queue Consumer

## Technology Stack

- Next.js App Router
- TypeScript
- Contentful
- Vercel Queues (@vercel/queue)

No LLM, database or Workflow SDK is required.

## Project Structure

- `app/api/webhooks/contentful/route.ts` — Webhook and producer
- `app/api/queues/contentful/route.ts` — Queue consumer
- `types/types.ts` — Contentful payload types
- `vercel.json` — Queue subscription and retry configuration

## Configuration

Set the following environment variable:

```env
CONTENTFUL_WEBHOOK_SECRET=<your-secret>
```

Configure a Contentful webhook with:

- Event: Entry.publish
- Content type: FAQ
- Payload: Default
- Custom header: x-contentful-webhook-secret

## Deployment

```bash
npm install
npx vercel link
npx vercel env add CONTENTFUL_WEBHOOK_SECRET production
npx vercel deploy --prod
```

## Failure and Recovery

The consumer intentionally fails on the first delivery to
demonstrate automatic message redelivery.

- Retry delay: 10 seconds
- Maximum delivery attempts: 3
- Delivery semantics: At least once

Verify redelivery by comparing the message ID and delivery count
across consumer invocations.

## Key Engineering Principles

- Authenticate webhook requests before processing.
- Filter events at the source and validate at the destination.
- Acknowledge upstream events only after successful enqueueing.
- Allow consumer failures to propagate for automatic retries.
- Design production consumers to be idempotent.
- Use message identifiers to correlate processing attempts.

## Production Considerations

- Runtime payload validation
- Producer and consumer idempotency
- Poison message handling
- Structured logging and monitoring
- Payload minimization
