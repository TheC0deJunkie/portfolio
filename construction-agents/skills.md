# Skills used and learnt on the Construction Agent Platform

Grouped by what I can now do. "Learnt" means this project is where I picked it up or took it much further.

## Building with language models (learnt)
- Designing so the model reads and code decides: the model turns documents, photos and messages into fixed schemas, and code checks every value against the source before keeping it.
- Guarding against invented facts: dropping quotes that aren't on the cited page, keeping a number only if it's in the person's own words, never letting the model make up an email address.
- Running a vision-language model (Qwen3-VL) through an OpenAI-compatible connector, so switching provider or self-hosting is a config change.
- Long-document reading: chunking a 235-page tender, running calls side by side, splitting a section that times out instead of retrying it unchanged.
- Agent loops with tools, where each agent brings its own prompt and tool kit, so the Site Clerk can't see tender tools. Handing questions between agents ("what happened on site this week" asked of the Tender Officer goes to the Site Clerk).
- Prompt versioning: every prompt change bumps a version stamped on each extraction and training row.
- Evaluating prompts with real-model batteries (tens to hundreds of runs per change) and tracking failures to zero.
- Cost control: a per-company monthly allowance checked before every model call, with code answers when it runs out.
- Speech-to-text: Whisper on DeepInfra, and faster-whisper locally, including working around a broken audio-library version by decoding with ffmpeg.

## Backend engineering
- Python 3.12, FastAPI, SQLAlchemy, a job queue and worker, and a separate email sender.
- Postgres row-level security for multi-tenancy, and the edge cases: setting the company per statement, savepoints, migrations at start-up when three processes start at once.
- Testing races on Postgres, not SQLite: two workers creating one diary day, two signatures at once.
- Access control modelled per person and per site, enforced on every endpoint, with titles kept separate from rights.
- Secure sign-in: single-use email links bound to an on-screen code, hashed tokens, lockout after wrong codes.
- Webhooks: signature checks that fail closed, dedupe by message id, and telling permanent errors from ones worth retrying.
- File generation: HTML-to-PDF with WeasyPrint, plus DOCX, XLSX, PPTX, CSV and ICS from one block plan.
- A test suite that pins every provider (model, email, WhatsApp, weather) to a fake before any import, so tests can't send real messages.

## Messaging integrations (learnt)
- Resend for inbound and outbound email on a custom receiving domain.
- Meta WhatsApp Cloud API from scratch. I created the business account, registered the number with the register call (why it sat "Pending" for days), subscribed the app and verified the webhook. I added the typing indicator and media download.
- WhatsApp message templates: the rules on parameters, creating them through the Graph API from a CLI, and Meta's review.

## Web front end
- Next.js 16 App Router with breaking changes from older versions (`proxy.ts`, async `cookies()`, cache components), React with the React Compiler lint.
- A same-origin API pass-through, so the browser never sees a session token.
- Phone layouts tested with Playwright device profiles.

## DevOps and running a live system (learnt)
- Docker Compose on a VPS shared with another product, behind its Caddy proxy, without editing that product's files.
- GitHub Actions CI/CD to a server with a forced-command deploy key: test, e2e, dump, deploy, health check, automatic rollback.
- A second staging stack on the same server, isolated by compose project name and network aliases.
- Backups with checksums, tested restores, and an owner-only restore guide.
- Secrets handling: secrets never printed or pasted in chat, set on the server from a paste file that deletes itself.
- Scheduled log checks and reading production logs to find silent bugs.

## Domain knowledge (learnt)
- South African public tenders: CSD registration, CIDB grading, tax clearance, B-BBEE, briefing sessions, returnable documents, disqualifying vs scored criteria.
- Site diaries in construction: what a Site Agent signs, why a signed day is frozen, and how diary entries support delay and weather claims (forecast for planning, rain gauge for claims).

## Working with people and AI agents
- Turning a customer's PDF workflow into a phased build, and changing the design after watching them use it on a real site.
- Writing a decision log as I go, so every choice has a date and a reason.
- Onboarding a second developer with a handover guide and a setup that runs entirely on fakes.
- Using Claude Code as a pair: background agents for test batteries and QA, and checking every report against the evidence before calling anything done.
