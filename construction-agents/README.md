# Construction Agent Platform (case study)

**Live:** app.agents.omnideskhr.com (invite-only testing) · **Customer:** SmartQS / Ascent Construction, South Africa · **Role:** product, engineering, infrastructure and testing · **Built:** 2 November to 7 December 2026, working with AI coding agents (Claude Code); a second developer joined on 27 November

Dates and numbers come from the project's decision log and test runs. Where a figure was measured, it says how.

---

## What it is

Back-office "agents" for a construction company that work like members of staff. You email one, send it a WhatsApp message or a voice note, or type into the app ("what closes this week", "send Sisa an email asking for the tax certificate"). It reads what you sent, applies the company's rules, does the work and reports back. Anything that leaves the company waits for a person to press Send.

Two agents are live:

- **The Tender Officer** reads government tender packs, checks them against the company's compliance documents (tax clearance, CIDB grading, B-BBEE, CSD registration) and tells the team what is missing before the closing date.
- **The Site Clerk** keeps the daily site diary. Site staff send notes, photos and voice notes during the day. The clerk files them as headcount, plant, work done, weather and delays, then sends the Site Agent a draft to sign at the end of the day.

The idea underneath: the model reads, code decides. Language models turn messy documents and messages into structured facts. Every date, number, deadline and decision is worked out in code that can be tested.

## What I built

### The Tender Officer

- **Whole-tender reading.** A 235-page tender used to take 46 minutes and read 3 of 10 sections, because slow answers timed out and were dropped. I rebuilt the reader. Sections now run six at a time, a timed-out section is split in two and tried again, and nothing is dropped. Measured on the same file: 7 to 17 minutes, depending on the model provider's speed.
- **A four-layer tender screen.** The model lists every requirement with its page number and the exact quoted words. Code then throws out any line whose quote isn't on that page. It only marks a requirement "disqualifying" where the page says so, and checks each one against the company's documents, CIDB grade and the briefing date.
- **A compliance register.** One row per required document and one per tender, with flags. The app, the reports and the reminder emails all read from it.
- **Checklists and summaries as designed PDFs** (WeasyPrint), built by code from the register, so they can't loop or invent anything.
- **"Make any file".** People ask for a spreadsheet of tenders, a Word letter, slides for Monday or a calendar entry. The model plans the content as blocks, and code renders it to PDF, DOCX, XLSX, PPTX, CSV, ICS or Markdown. A missing fact comes out as "[to confirm]", never made up.

### The Site Clerk

- **Notes into a signed diary.** The model reads a note or photo into entries. Code keeps an entry only if its words came from the person and its numbers appear in what they wrote. It decides which day the note belongs to and asks when unsure. It never files a guessed "yesterday". The diary is compiled with "nil" where nothing was reported. Only the Site Agent can sign, a signed day is frozen, and later notes become dated addenda.
- **Recording what didn't happen.** "No one was on site" and "rained off all day" first got "I found nothing to record", because the safety check wanted a number in the person's words and "nobody" has none. The model now marks a stated "none" and lost time, and a second model pass confirms each "none". Three real-model test batteries came back at 0 failures in 135 runs.
- **Possible claim events tagged.** Rain days and stoppages that could support a delay claim get flagged for the team.
- **WhatsApp (6 December).** Its own Meta business account and number. Messages, photos, voice notes and videos come in through the Meta Cloud API. Voice notes are transcribed by Whisper on DeepInfra in 1 to 3 seconds. The faster-whisper fallback on the server took 6 to 7 seconds. There is a typing indicator while the clerk works, and message templates are created from the command line and submitted to Meta for review.
- **Weather (6 December).** The team asked for warnings to plan labour. A quantity surveyor pointed out that a forecast is only for planning, and a claim needs a rain-gauge reading. So the clerk geocodes each site and reads the MET Norway forecast. The afternoon before a working day with heavy rain, strong wind, heat or cold, it warns the site team by email and WhatsApp. When the day's diary draft is made, it asks for the gauge reading if rain was forecast and none was recorded.

### The platform underneath

- **Email in and out** through Resend. Each agent has its own address per company, and unknown senders are quarantined and never answered.
- **A "Spotlight" style web app** (Next.js 16). It has one command bar with Ctrl/⌘K, a sidebar that hides away, tasks that become chats, and email drafts with an editable To, Subject and Body, plus Send and Discard. It works on phones (checked with Playwright on iPhone and Pixel profiles).
- **Multi-tenancy with Postgres row-level security.** One company can never read another's rows, enforced in the database as well as in the code.
- **Access per person and per site.** Job titles are free text and grant nothing. Rights come from an access profile (Admin, Office, Site manager, Site staff, Viewer, or the company's own) and per-site ticks: manage, sign, send, claims. The server enforces every one.
- **Sign-in by email link plus a 6-digit code** shown on the screen that asked for it. A QA pass found the first version's links could be reused from any browser for 20 minutes, so I closed that. A newer link replaces older ones, and five wrong codes lock it.
- **A company switcher.** One email can belong to several companies, each kept separate.
- **A monthly model allowance per company.** Above it, code answers and no model is called. Admins get an email at 80% and at 100%. The customer's first two days cost under one US cent.
- **Training data from day one.** Every field a person confirms or corrects is saved in a ready-to-train format, for a later fine-tune of a smaller model.
- **Reports the agent sends by itself:** daily and weekly emails, a daily "who did what" summary built from the audit log, and reminders.

### Running it in production

- **One VPS** with Docker Compose: api, worker, sender, web, Postgres and backup containers. It sits behind an existing Caddy proxy that it shares with another product, without touching that product's files.
- **CI/CD.** Every merge to `main` runs lint, the test suite and end-to-end tests, then deploys. The deploy script takes a database dump first and keeps the last five rollback copies. If `/health` isn't answering within two minutes, it restores the previous version and fails the run.
- **A staging server** with its own database and secrets, running on the fake model. Pushing to the `staging` branch deploys it.
- **Off-server backups:** a daily dump, files, config and a git bundle, kept for five days, with a tested restore (row counts matched live).
- **A log check every six hours** that reports hard errors, odd behaviour and every conversation, read-only.
- **A developer handover guide.** The new developer runs everything on fakes with no production secrets.

## How I work

- **Real-model test batteries, not just unit tests.** The fake model never finds the bugs real users hit. The first Site Clerk batteries (63 runs) found 11 problems, and a 53-check stress test found 16 more. Every fix got a test.
- **Read the logs, then fix the cause.** Early log reviews found an agent telling a tester it was "built by Ascent, not based on any external model". They also found a reply looping one line fifty times, and empty pages read as an invented tender. Each one got a code fix and a test.
- **Ask the people who'll use it.** The site setup form, working hours, contract numbers and weather rules all changed after the customer's quantity surveyor and director tried it on a real site.
- **Agents propose, people decide.** No agent signs, submits, prices, pays or emails an outsider by itself.

See [skills.md](skills.md) for what I learnt and [tools.md](tools.md) for the stack.
