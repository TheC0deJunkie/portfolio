# Tools and stack: Givvy

## Backend (WhatsApp bot and API)
| Area | Tools |
|---|---|
| Language and runtime | TypeScript (strict), Node.js 20, ES modules |
| Server | Express |
| Database | Prisma ORM, PostgreSQL on Neon |
| Dates and scheduling | Luxon (IANA time zones), Croner (in-process cron), GitHub Actions keep-alive |
| Messaging | Meta WhatsApp Cloud API (live), Twilio WhatsApp + Content API (rollback) |
| AI | Google Gemini (`@google/genai`) |
| Images | Vercel Blob, sharp, `@vercel/og` |
| Scraping (polite) | Playwright, with robots.txt checks and a 5-second gap per site |
| Monitoring | Sentry |
| Tests | Vitest, 3,247 tests |
| Build | esbuild |

## Web app (begivvy.ai)
| Area | Tools |
|---|---|
| Framework | React 18, Vite, TypeScript |
| UI | Tailwind CSS, shadcn/ui (Radix), lucide icons, next-themes (dark mode) |
| Data and forms | TanStack Query, React Router, React Hook Form, Zod |
| Charts and interaction | Recharts, dnd-kit, embla carousel, vaul drawers |
| Browser APIs | Contact Picker (Android Chrome), Clipboard |
| Tracking | Meta Pixel, loaded only after a token-safe page check |
| Tests | Vitest, Testing Library, Playwright |

## Hosting and operations
| Area | Tools |
|---|---|
| Hosting | Vercel, two projects (backend API and frontend), deployed from a clean copy of the code |
| Routing | Vercel rewrites for short links (`/join/CODE`, `/s/CODE`) to the backend |
| Meta setup | WhatsApp Manager, Graph API scripts for templates, Flows and webhook subscriptions |
| Secrets | Gitignored local credential files, production env pulled only for a single command and deleted after |

## Working method
| Area | Tools |
|---|---|
| AI pair | Claude Code, inside the GSD planning workflow (`.planning/`) |
| Task memory | A `.workspace/` folder with daily notes, a backlog and bug loops |
| User testing | WhatsApp voice notes and screenshots from testers, transcribed with ElevenLabs |
| Writing | A "human writing" checklist so docs and copy don't read as AI |
