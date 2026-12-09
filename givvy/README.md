# Shaun Madondo: Givvy (case study)

**Live:** begivvy.ai and the Givvy WhatsApp bot · **Role:** product and engineering · **Built:** 16 March to 7 December 2026, one developer working with AI coding agents (Claude Code)

Figures come from the repository on 7 December 2026 unless a line says otherwise.

---

## In numbers

| | |
|---|---|
| Commits | 1,513 |
| Planned phases | 11 |
| Smaller tracked tasks | 207 |
| Backend | 247 TypeScript source files, 221 test files, 3,247 tests passing |
| Frontend | 301 React + TypeScript source files |
| Database | 46 Prisma models on Postgres |
| Live surfaces | WhatsApp bot, web app, public shop, curator dashboard, admin dashboard |

## The idea

People forget birthdays, and when they do remember, they guess at the gift. Givvy runs inside WhatsApp, which almost everyone in South Africa already has open. You tell it your birthday and your friends' birthdays, and it reminds you before each one. Each reminder carries what that person actually wants, taken from a wishlist they wrote in their own words.

The rule I held the product to: a reminder with only a date on it is the failure we're replacing.

## What I built

### The WhatsApp bot

- **Sign-up in three messages:** name, birthday, how early to be reminded. Every flow in the bot follows the same limit of three taps or fewer.
- **A two-sided friend graph:** you join through a friend's invite link or code, and both sides agree before birthdays are shared. Nobody's date shows up somewhere they didn't approve.
- **Reminders that respect time zones:** an hourly job checks each user's local time and sends at 30, 20, 15, 7 and 2 days before, and on the day. A unique key on every reminder means a retried run never sends twice.
- **The 24-hour rule:** WhatsApp only allows free-form messages within 24 hours of the user's last message. Outside that window the bot falls back to pre-approved templates, and when a template isn't approved yet it queues the message as pending instead of failing silently.
- **Wishlists in plain language:** someone types "new running shoes, size 9, and anything from Yuppiechef" and Google's Gemini model turns it into a clean list. New wishes merge into the list; they never replace it. Vague wishes get one follow-up question with 2 to 4 options.
- **Native WhatsApp buttons and lists:** reply buttons and pickers, with a rule I enforced across the whole bot: actions like Back or Skip never sit inside a list of choices.
- **A natural-language agent behind the menu:** it reads the user's own people and wishlists, makes one plan with Gemini, and checks that plan against real data before acting. If it isn't sure, it asks.

### The web app (begivvy.ai)

- Sign-in by WhatsApp one-time code or magic link, with JWT sessions and a REST API where every route checks that you own what you're asking for.
- An add-someone wizard that starts by asking how: their number, a contact from your phone (the Contact Picker API on Android Chrome), or a name and birthday typed in.
- Circles of friends, a calendar, wishlists, and a Gifts page laid out like a magazine gift guide.
- A public shop anyone can browse without signing in. It shows where to buy each product; Givvy doesn't sell anything itself.

### Tools for the team

- **A curator dashboard** modelled on WordPress: status tabs, quick edit, bulk actions, a media library, autosave with revision history, trash instead of hard delete, and a preview that uses the real public components.
- **A demand view:** curators see which wishes nobody has matched to a product yet, and who wants them, so they know what to source next.
- **An admin dashboard** with traffic analytics, a config page of kill switches for every risky feature, and a log of the Meta Pixel events the site has sent.

## Problems I had to solve

### Meta disabled the WhatsApp account

On 3 September 2026 Meta disabled the production WhatsApp Business account (error 63112) for breaking its commerce policy. The cause was a feature that let people send airtime, mobile data and gift cards inside the chat. A kill switch had it turned off, but that didn't matter: the code path existed, and that's what got flagged.

I deleted the whole feature, web included. Then I wrote a compliance rulebook with a pre-ship checklist, and put two separate guards on AI gift suggestions: a hard filter on banned categories, and the same rule written into every Gemini prompt. Restricted physical goods such as alcohol can appear on the website catalogue but never in a WhatsApp message. The lesson I took from it: approval of a message template is not approval of the commerce behind it.

### Leaving Twilio for Meta's Cloud API

Twilio's business-verification process held up sending for weeks. On 13 October 2026 I moved the bot to Meta's WhatsApp Cloud API directly. That meant a new adapter for the provider layer, native interactive messages, deduplicating incoming messages by their WhatsApp ID, receiving delivery status updates, webhook signature checks, and recreating every template on Meta. All 20 were approved within six days. Twilio stays behind a single setting as the rollback.

I'd built the bot so the core never knew which provider it was talking to. That separation is what made the move a contained job instead of a rewrite.

### A silent bot

At one point the bot stopped replying because it was sending templates that Meta had approved but that weren't usable yet (error 63028). I changed the gate so the bot only sends a template it has confirmed works on the live account, and treats "approved" on its own as not enough.

### Broken invite links (December 2026)

A user reported that friends who tapped her invite link landed on a 404 page. I traced two separate faults. The web dashboard copied a link format nothing on the site handled. The bulk add-people screen built its invite from a setting that still pointed at the old Twilio number. I fixed both, added a redirect so links already sent in the old format work again, and checked each one on the live site after deploying.

### WhatsApp Flows

I built native WhatsApp forms (Meta Flows) for sign-up, adding a birthday, adding an event, reminder timing and wishlists. The form definitions are generated from one source and published by a script. Meta currently blocks sending them on the account with an integrity error (139000). I traced it through the API to the business display name never having been submitted for review. The forms stay switched off, and the bot sends its plain text prompts instead.

## How I worked

- **Small, tracked changes:** every change went through a planning workflow (GSD) that records the plan, the commits and a summary. Over 200 of those are on record, so I can say why any line of code exists.
- **Tests first on the risky parts:** the scheduler takes the current time as a parameter so tests can run it at any moment, and the compliance rules have their own tests that fail if a banned category gets through.
- **Kill switches:** new behaviour that touches messaging ships switched off and gets turned on for one tester first.
- **Real user feedback:** I tested the product with friends and two stakeholders over WhatsApp, and many changes in the log came straight from their voice notes and screenshots.
- **AI pair programming:** I built most of Givvy with Claude Code as a pair programmer. I made the product calls, set the rules it had to follow, reviewed the work and owned the production decisions, including every deploy.

See [skills.md](skills.md) for what I learnt and [tools.md](tools.md) for the stack.
