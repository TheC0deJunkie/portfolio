# Skills used and learnt on Givvy

Grouped by what I can now do. "Learnt" means this project is where I picked it up or took it much further.

## WhatsApp platform engineering (learnt)
- Building on both the Twilio WhatsApp API and Meta's WhatsApp Cloud API, then moving production from one to the other in October 2026 with Twilio kept as a one-setting rollback.
- The 24-hour customer-service window: free-form replies inside it, pre-approved templates outside it, and a pending state when a template isn't usable yet.
- Writing, submitting and tracking about 90 message definitions across utility and marketing categories, and learning which wording Meta reads as marketing.
- Native interactive messages: reply buttons, lists, call-to-action URL buttons and Flows, with a text fallback for the rollback provider.
- Webhooks done safely: signature checks, deduplication by message ID, delivery status handling and read receipts.
- WhatsApp Flows: generating the form JSON from one source, publishing by script, and tracing a send block (error 139000) through the Graph API.

## Platform policy and compliance (learnt)
- Meta's commerce policy, learned the hard way: the production account was disabled in September 2026 over in-chat airtime and gift-card sends.
- Removing a whole feature cleanly once a policy rules it out, instead of hiding it behind a switch.
- Writing a compliance rulebook with a pre-ship checklist, and keeping two independent guards on AI output so one failing doesn't let a banned category through.
- Separating what can go on the website from what can go in a chat message.
- Privacy by design: two-sided consent before birthdays are shared, nobody notified when someone views their wishlist, and no sign-in tokens leaked to the Meta Pixel.

## Backend and data
- Express APIs in TypeScript: a webhook pipeline, user, admin and curator REST APIs, and owner checks on every route.
- Prisma on Postgres (Neon): 46 models, unique constraints that make retried jobs safe, and a repeatable way to push schema changes to production.
- Time zones: reminders sent at each user's local hour with Luxon, and a scheduler that takes "now" as a parameter so it can be tested at any moment.
- A state machine for chat flows, with a fast in-memory session cache and durable fields so a cold start mid-flow loses nothing.
- Auth: WhatsApp one-time codes, magic links and JWT sessions.

## AI in a product (learnt)
- Using Gemini to turn free text into structured data: wishlists, birthday-or-event classification, follow-up questions for vague wishes.
- A retrieval-grounded agent that only acts on the user's own data, checks its plan in code and asks when unsure.
- Caching AI results by user and data version so repeat questions cost nothing.
- Prompt rules backed by code filters, because a prompt alone is not a guarantee.

## Frontend and UX
- React with Vite, Tailwind, shadcn/ui and TanStack Query, with mobile-first layouts and dark mode.
- A three-tap rule for every chat flow, and moving anything with many choices from chat to the web.
- Browser APIs with feature detection, such as the Contact Picker on Android Chrome.
- Building internal tools to a professional software standard: a WordPress-style curator dashboard and an admin analytics page.

## Operations and debugging
- Deploying two Vercel projects from a clean copy of the code, and routing short links from the frontend domain to the backend.
- Kill switches on every risky feature, switched on for one tester first.
- Turning user voice notes and screenshots into a confirmed cause before changing code, then checking the fix on the live site.
- Postmortems: a silent bot caused by sending templates that were approved but not yet usable, and invite links still pointing at an old provider's number.

## Working with AI agents
- Building with Claude Code inside a planning workflow (GSD), with a plan, atomic commits and a summary for every change.
- Setting standing rules for the agent (compliance, UX, privacy) and reviewing its output against them.
