# Shaun Madondo: Road Quest (case study)

**Live:** roadquest.riverrr.co.za · **Company:** RIVERRR (Pty) Ltd · **Role:** founder, product, engineering, design and marketing · **Built:** 11 October 2026 to today, one person working with AI coding agents (Claude Code)

Figures below are dated. Where a number came from a dashboard or the owner, it says so.

---

## What Road Quest is

A South African K53 app, built in Pietermaritzburg. It teaches the learner's licence (signs, rules, vehicle controls) and lets you practise driving on a 3D copy of the real roads of Pietermaritzburg on your phone.

Learners who can't afford driving-school theory or a pile of books get the material on the phone they already have. They then practise the streets their real test will use.

## What I built

### The learning app (Next.js on Vercel)

- 760 lesson cards across road signs, rules of the road, markings and vehicle controls. Each one explains jargon in plain words first (for example "motor gate" becomes "cattle grid").
- Past test papers (Book A, Book C and more) sat as full timed tests in the real test's flow: the yellow screen, the answered and unanswered grid, skip and review. The official test sketches are redrawn to match the printed sheet.
- Practice, quizzes, races and squad challenges, referrals, a creator programme, partner and driving-school directories, test-centre finder, tips pages.
- An admin back office: users, payments, refunds, invoices, email campaigns, site settings.
- About 85 000 lines of TypeScript and JavaScript in 485 source files and more than 360 commits (counted 7 December 2026).

### A 3D driving game on the real roads of Pietermaritzburg

This is the part I'm proudest of. It runs in a phone browser with no install.

- **The world comes from open data.** Roads from OpenStreetMap, building footprints from Overture, road signs from Mapillary street photos, and real ground heights. A custom terrain solver grades every road to the ground, with freeway interchanges, bridges, cuttings and embankments.
- **The world is built like the real place.** Houses, flats, RDP homes and township streets; CBD shopfronts; hospitals drawn as storeyed ward blocks; malls with car parks; rivers in real channels; trees at real heights; a railway with a real-scale train; layered red-soil cuttings and gravel roads with ruts.
- **Road signs and markings follow the regulations.** Signs are placed and drawn to SARTSM. There is a South African traffic light ("robot") built to SARTSM Vol 3. Yield lines, zebras, no-overtaking lines and freeway continuity lines are painted where the rules say.
- **Traffic and people.** Cars, minibus taxis, pedestrians and scholar patrols. Drivers hoot when you block a lane or wait at a green robot.
- **Driving controls for a phone:** touch pedals, tilt steering with live re-centring, a manual gearbox that works on a touchscreen, mirrors, driver, chase and drone cameras, and pinch to change view.
- **Navigation:** "Go to" any real place, turn-by-turn directions, and routes that re-plan after a missed turn. Freeway rules stop you reversing to an exit you missed.
- **An in-game phone** with Maps and "Road Quest Request", a ride app for game points. You pick up riders and drop them off where stopping is legal. Delivery and school-run jobs are being built.
- **Lessons acted out on the real streets.** Each lesson card plays on a real Pietermaritzburg road where that sign or rule exists. For example the car stops behind the line for a person at a Church Street zebra, or follows a slow taxi without crossing a solid line on Old Howick Road. 66 of 760 cards so far.
- **Our own car brand:** the RQ Kiro C1000 hatchback and RQ MB1400 taxi, made in Blender and packed with meshopt (4.04 MB down to 1.14 MB). No real manufacturers' logos.

### Payments, messaging and growth

- **Payments:** Peach Payments live with Capitec Pay, Pay By Bank and 1Voucher. Yoco cards came earlier; Netcash declined us. Payments go through callCash, my own npm package that opens a checkout on the merchant's own gateway.
- **WhatsApp:** a WhatsApp bot and Meta-approved templates, opt-in only.
- **Email and push:** transactional and campaign email (Resend), and web push.
- **Analytics:** GA4 and our own event tracking.

### Marketing, video and audience

- **TikTok (@roadquest_k53):** over 800 000 views and over 500 000 unique viewers (owner's figures, settled 29 November 2026), with no paid ads.
- **An automated video pipeline.**
  - 3D road scenes are rendered frame by frame in headless Chrome and assembled with ffmpeg.
  - Voices come from ElevenLabs and presenter videos from HeyGen avatars.
  - A shot-speed fix gave about 1.7× faster renders with byte-identical output.
- **A/B tested video formats.** The winning shape (a true surprising claim in two seconds, one number, one rule, a "who's breaking the law?" card) got 150 000 to 210 000 views per video. The median for other formats was about 1 000.
- Brand kit, press pitches to 12 outlets, flyers, posters, carousels, a pitch deck, and scripts for a TikTok mini-series.

### Users (admin dashboard, 26 November 2026)

102 accounts, 69 in the previous 30 days, 16 active that week, 3 paying. It's early. I'd rather show the real numbers than round them up.

## How I work

- **Rules come from the source.** Every road rule shown or voiced is checked against the National Road Traffic Act and Regulations, SARTSM and the SADC Road Traffic Signs Manual. The real test papers are the authority.
- **Pictures before claims.** Every map change gets before-and-after screenshots on a real GPU, and measurements where they matter: frame times, heights, grades, and how often the car gets stuck.
- **A review team of AI agents.** I set up 34 of them, each playing an expert role: roads engineer, K53 examiner, signs specialist, town planner, ad critic and more. They review work before it ships.
- **Staging first, then live.** Testers try every change on their phones at a staging URL before production.
- **Honest copy.** No invented statistics, no "trading as" confusion, and Meta's commerce and messaging policies on every WhatsApp message.

See [skills.md](skills.md) for what I learnt and [tools.md](tools.md) for the stack.
