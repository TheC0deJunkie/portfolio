# Shaun Madondo: callCash() (case study)

**Live:** callcash.riverrr.co.za · **Package:** `callcash` on npm (MIT) · **Company:** Riverrr (Pty) Ltd · **Role:** founder, product, engineering, docs and design · **Built:** 11 November to 4 December 2026, one person working with AI coding agents (Claude Code)

Figures are dated and come from the repository unless a line says otherwise.

---

## What callCash is

One function call for South African online payments. A developer writes `callCash({ amount: 250, reference: "order_1042" })` and the package opens a checkout on whichever gateway the business uses: Yoco, Netcash, Paystack or Peach Payments. Whatever happens next comes back as the same kind of event: paid, failed, wrong amount, refunded.

I built it because I had written the same gateway code twice already, for my own apps, and each gateway does things differently. Yoco signs its webhooks. Netcash doesn't, so you have to ask Netcash whether a payment really happened. Peach's docs had the shape of its status reply wrong. A small SA developer shouldn't have to learn all of that before taking R99.

## What I built

### The npm package (`callcash`, TypeScript, no runtime dependencies)

- **One API over four gateways.** Yoco and Netcash, plus Paystack and Peach Payments in beta, and a built-in test gateway that needs no account at all. You decide the test outcome yourself with `cash.test.pay()` and `cash.test.fail()`.
- **It runs inside the merchant's own server on their own gateway keys.** No callCash server sits in the money path, so callCash can't take a business's payments down and never touches its funds.
- **It only believes the gateway itself.** Yoco signatures are checked, and so is the event's age (under three minutes). Test events can't reach live keys. For Netcash, Paystack and Peach it calls the gateway's own status or verify endpoint before marking anything paid. If the confirmed total differs from what was asked, the payment is not marked paid and the app gets `payment.mismatch`.
- **Exactly-once events.** The same notification twice runs the merchant's handler once, even when both arrive at the same moment. If the handler crashes, the gateway is told to retry and the event comes back later with the same id.
- **One payment per order.** Calling again with the same reference and amount inside 30 minutes returns the same checkout. Version 0.5.1 made that hold when two requests land at once, using an atomic lock document per reference in Firestore.
- **Routing and failover.** Card payments can go to one gateway and everything else to another. If a gateway is down, the next one in the route takes the payment. A gateway that refuses (a 4xx) is not retried somewhere else.
- **Refunds.** Full and partial, never more than was paid even with two requests at once. Where a gateway has no refund API, the refund is recorded so the totals stay right.
- **Errors that say what to do.** Every failure has a code and a `retryable` flag that is true only when nothing was charged.
- **Storage adapters:** in memory, a local file for development, and Firestore.
- **A CLI.** `npx callcash init` adds a working test payment to a Next.js project and changes nothing until you pass `--write`. `npx callcash agents` points a coding agent at the package's `AGENTS.md`, the rules an AI agent should follow when it writes payment code.
- **76 tests**, run against stand-in gateways with no network. Four of them were written to fail on 0.5.0 before the 0.5.1 fixes.
- Releases: 0.1.0 on 12 November 2026, then 0.2.0, 0.3.0, 0.4.0 (the default install) and 0.5.1 (on the beta tag). About 2 600 lines of SDK source.

### The website and dashboard (Next.js 16, Supabase, Vercel)

- **Marketing site:** home page with a demo that plays itself, pricing, a gateways page, webhooks, guides and an onboarding flow at `/start`.
- **Docs:** 19 pages written in Markdown, also served as plain Markdown and as `llms.txt` / `llms-full.txt` so AI tools can read them whole.
- **A real dashboard** on Supabase (Frankfurt). Sign-in by email link. Businesses with owner and developer roles, invites and handover to a client. Report keys that can be named, shown again, rotated and revoked. Payments and events reported by each business's own server.
- **"Where payments stop":** a funnel per business showing started, opened checkout, paid, and where the rest stopped, with each gateway's own reason.
- **Hosted checkout page** at `/c/pay_…` with the business's name and colour, which sends the customer straight on to the gateway.
- **callCash Pay (beta):** a business with no gateway account can get paid through Riverrr's Paystack account, for 2% or R1.00 a payment, after a check before real payments that sends emails at each step.
- **Plans and billing:** free for one person and up to seven businesses; callCash Pro for teams.
- **Company inbox forwarding:** a signed Resend webhook that forwards mail sent to the company address.
- **Privacy-first analytics:** page views without checkout pages or query strings, and funnel steps with no names or emails.
- 13 database migrations; about 20 600 lines of TypeScript, SQL and docs across the repo; 42 commits.

### Gateway paperwork and research

- Researched what each gateway asks a sole proprietor and a Pty Ltd for (ID, proof of address, bank letter, CIPC and ownership papers) from their own help pages and from Riverrr's own applications. This became a checklist on the site.
- Went through merchant onboarding as a company: Paystack approved Riverrr on 17 November 2026. The Netcash application did not go through.

## What has actually happened with real money

- **One live payment through callCash, checked end to end:** R99.00 by instant EFT on Peach Payments, on 26 November 2026, in one of my own apps. callCash confirmed it with Peach, and the app unlocked what was bought.
- **Sandbox and test mode:** a paid Peach sandbox checkout; Yoco test payments through the hosted checkout; Paystack test checkouts.
- **Not yet seen:** a live Netcash payment, a live Paystack payment through the adapter, Peach card payments and declines, and a real Firestore run of the store.

That list is on the public status page too. The README and docs separate what is verified, what is assumed and what isn't built. I'd rather a developer knew that before putting live money through it.

## Bugs worth telling

- **Peach's docs were wrong about its own reply.** Its status call returns flat keys like `"result.code"`, not the nested shape in the docs. The adapter read no code and called an open checkout declined. I found it in the sandbox by printing the raw reply. The fix reads both shapes, and a reply with no code now waits instead of failing. FNB's bank EFT brand also needed mapping to instant EFT.
- **A double click could open two payments** when both requests arrived at the same instant. Fixed in 0.5.1 with an atomic `open()` on each store.
- **An unknown events cursor restarted from the beginning,** so a client could replay every event. It now throws `not_found`.
- **The Firestore list limited before it sorted,** which returned arbitrary payments instead of the newest. Sorting moved into the query.
- **A dev page reloaded itself 256 times** after a Paystack redirect. I logged the symptoms, the hypotheses and the evidence that ruled each out in a debug file, rather than guessing at a fix.

## How I work

- **Nothing claimed that hasn't run.** "Live" means a real payment went through. Gateway behaviour copied from docs is marked assumed until a sandbox or live payment shows it.
- **Neutral copy.** callCash doesn't promote any gateway, and the public docs don't name my own apps.
- **Tests first for money bugs.** Each 0.5.1 fix has a test that failed on the version before.
- **AI agents as a team, checked by me.** Claude Code wrote much of the code from my briefs. I read the diffs, ran the sandbox payments and had the final say on every claim on the site.

See [skills.md](skills.md) for what I learnt and [tools.md](tools.md) for the stack.
