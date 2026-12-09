# Tools and stack: callCash

## SDK (`callcash` on npm)
| Area | Tools |
|---|---|
| Language | TypeScript, ES modules, Node 20+ |
| Dependencies | None at runtime |
| Gateways | Yoco, Netcash Pay Now, Paystack (beta), Peach Payments Checkout v2 (beta), a built-in test gateway |
| Storage | In-memory, local file (`callcash/file`), Firestore (`callcash/firestore`) |
| CLI | `npx callcash init` (Next.js starter), `npx callcash agents` |
| Tests | Node's built-in test runner, 76 tests against stand-in gateways |
| Publishing | npm (MIT), `latest` and `beta` dist tags, passkey 2FA |

## Website and dashboard
| Area | Tools |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack), React 19, TypeScript |
| Database and auth | Supabase (Postgres in Frankfurt, email-link sign-in, SQL migrations) |
| Files | Vercel Blob |
| Email | Resend (transactional email and signed inbound forwarding) |
| Hosting | Vercel, GitHub (private repo) |
| Analytics | Vercel Web Analytics with server-side funnel events |
| Maps on the site | d3-geo, topojson-client, world-atlas |
| Docs | Markdown in the repo, served as pages, raw Markdown, `llms.txt` and `llms-full.txt` |

## Working method
| Area | Tools |
|---|---|
| AI pair | Claude Code: agents writing from briefs, GSD planning and debug notes in `.planning/` |
| Gateway testing | Each gateway's sandbox or test keys, scripts that print raw replies |
| Writing | A "human writing" checklist so docs and site copy don't read as AI |
