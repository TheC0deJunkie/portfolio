# Tools and stack: Construction Agent Platform

## Backend
| Area | Tools |
|---|---|
| Language | Python 3.12, managed with uv |
| API | FastAPI, Uvicorn |
| Database | PostgreSQL with row-level security (SQLite for quick local tests), SQLAlchemy |
| Jobs | Own queue, worker and sender processes |
| Documents | Own universal file reader (PDF, Office, images, scanned pages sent as images), WeasyPrint for PDFs, python-docx, openpyxl, python-pptx |
| Audio and video | ffmpeg, faster-whisper (local fallback) |
| Quality | pytest (SQLite and Postgres runs), ruff |

## AI and data services
| Area | Tools |
|---|---|
| Model | Qwen3-VL-30B-A3B on DeepInfra, through an OpenAI-compatible connector (Qwen3-VL-8B planned as the fine-tune base) |
| Speech to text | Whisper large-v3-turbo on DeepInfra |
| Web | Tavily or Brave search, own fetcher with an SSRF guard |
| Weather | MET Norway Locationforecast 2.0 (CC BY 4.0), OpenStreetMap Nominatim for geocoding |

## Messaging
| Area | Tools |
|---|---|
| Email | Resend (sending, and inbound on a custom receiving domain via webhook) |
| WhatsApp | Meta WhatsApp Cloud API (Graph API): webhooks, media, templates, typing indicator |

## Front end
| Area | Tools |
|---|---|
| Framework | Next.js 16.4 (App Router, Turbopack, cache components), React 19, TypeScript |
| Styling | Tailwind CSS 4 with a fixed design system |
| Testing | Playwright (desktop, iPhone 13 and Pixel 7 profiles) |
| Package manager | pnpm |

## Infrastructure
| Area | Tools |
|---|---|
| Hosting | Hostinger VPS, Docker Compose |
| Proxy and TLS | Caddy (shared with another product, automatic certificates) |
| DNS | GoDaddy |
| CI/CD | GitHub Actions: lint, tests, e2e, deploy over a forced-command SSH key, health check, auto rollback; staging branch deploys a second stack |
| Backups | pg_dump nightly on the server, a daily off-server copy with SHA256 checksums, git bundles |
| Monitoring | Six-hourly log check script on a cron, Docker logs |

## Working method
| Area | Tools |
|---|---|
| AI pair | Claude Code: background agents for test batteries, QA passes and log reviews; a guard hook that blocks any command touching the secrets file |
| Planning | A project map (CLAUDE.md) with a dated decision log, a checklist ticked only when verified, plan documents per agent |
| Testing with real models | Python batteries in `.planning/` that run each case several times and count failures |
