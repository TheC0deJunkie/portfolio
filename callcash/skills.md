# Skills used and learnt on callCash

Grouped by what I can now do. "Learnt" means this project is where I picked it up or took it much further.

## Payments engineering (learnt)
- How SA gateways differ: Yoco's signed webhooks, Netcash's unsigned Pay Now notifications and form post, Paystack's verify call and subaccount splits, Peach Checkout v2 with OAuth tokens and its status call.
- Treating a webhook as a hint, not proof: verifying signatures and event age, or asking the gateway's own status endpoint, before money is marked paid.
- Idempotency: one checkout per order reference, idempotency keys on refunds, and an atomic lock so two requests at the same instant still open one payment.
- Exactly-once event delivery on top of at-least-once webhooks, with redelivery when the merchant's handler fails.
- Amount checks (rand vs cents, two decimals at most), partial refunds that can never exceed what was paid, and a `payment.mismatch` event when totals disagree.
- Routing and failover between gateways, and knowing when not to fail over (a refusal is not an outage).
- Designing error codes a developer can act on, with a `retryable` flag that only says yes when nothing was charged.

## Building and shipping a developer product (learnt)
- Publishing a TypeScript package to npm: a zero-dependency build, subpath exports (`callcash/file`, `callcash/firestore`), a CLI binary, dist tags (`latest` vs `beta`), and testing a packed tarball before publishing because versions can't be republished.
- Writing a CLI that scaffolds code into someone else's Next.js project safely: it prints a plan and writes nothing without `--write`.
- Writing docs for people and for AI agents: Markdown docs, `llms.txt`, and an `AGENTS.md` with rules an agent must follow when it writes payment code.
- Versioning honestly: each release says what changed, what was tested and what wasn't.

## Full-stack web
- Next.js 16 App Router (a version with breaking changes, so I read its bundled docs first), React 19, TypeScript.
- Supabase: Postgres schema and 13 migrations, email-link auth, row-level access for owners and developers, invites and handover.
- API design: `/api/v1/payments`, refunds, reports from merchants' servers, signed inbound webhooks.
- API keys done properly: named, shown again on request, rotated, revoked, all at once if needed.
- Transactional email and inbound mail forwarding with Resend.
- Analytics that leave out personal data and checkout pages.

## Compliance and business
- FICA and merchant onboarding: what gateways ask sole proprietors and companies for, from CIPC papers to beneficial ownership declarations.
- Going through onboarding as a Pty Ltd: approved by Paystack, not by Netcash, and building around that.
- Pricing a developer tool: free tier, a Pro plan, and a per-payment fee only where callCash itself takes the payment.

## Debugging and testing
- Finding bugs in a gateway's documentation by printing raw replies in its sandbox.
- Writing the failing test before the fix for money bugs.
- Keeping a debug log of symptoms, hypotheses and the evidence that ruled each out, instead of patching blind.
- Node's built-in test runner with stand-in gateways and a stand-in Firestore.

## Working with AI agents
- Briefing Claude Code with the goal, the files, the limits and what's already ruled out.
- Keeping agents honest: a verified / assumed / not-built list that the docs, README and status page all share.
- Reviewing agent output before it ships, especially any claim about what a gateway does.
