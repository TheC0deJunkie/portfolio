# Skills used and learnt on Road Quest

Grouped by what I can now do. "Learnt" means this project is where I picked it up or took it much further.

## Product and full-stack engineering
- Next.js (App Router, a newer version with breaking changes I had to read the bundled docs for), React, TypeScript, Tailwind CSS 4.
- Firebase (Firestore, Auth, Admin SDK) for accounts, progress, bookings and admin data.
- API design for payments, referrals, invoices, refunds, partner and creator programmes.
- Deploys on Vercel with a permanent staging branch and a check that the build is READY before calling anything live.
- Git workflows when several agents edit the same files: staging individual hunks, building commits from plumbing (`merge-tree`, `commit-tree`) so nothing in a dirty working tree leaks into a release.

## 3D, games and maps (learnt)
- Three.js scene building for the phone: streamed map tiles, instanced trees and grass, culling, mirror cameras, and keeping a 3D city playable on a mid-range phone.
- Shaders: triplanar projection for steep cut banks, procedural soil, gravel and rock detail with no extra textures.
- Terrain and road geometry: grading roads to a height model, grade caps per road class, bridge clearances, freeway merges and tapers. I also learnt to find the bug when one NaN breaks a whole town.
- GIS data: OpenStreetMap, Overture building footprints, Mapillary sign detections, my own projection and tiling, plus scripts to fix wrong places and mark hospital campuses.
- Vehicle physics and controls for touch screens: tilt steering with a filtered centre, a manual gearbox, collisions that don't freeze traffic.
- Blender modelling and glTF packing with meshopt for web delivery.

## South African road law and teaching
- Reading the National Road Traffic Act and Regulations, SARTSM and the SADC RTSM closely enough to place signs, paint markings and script lessons correctly.
- Turning test papers into lessons, and explaining jargon in everyday words.
- Knowing what not to claim: where a rule can't be verified, it stays out.

## Payments and compliance
- Integrating SA payment gateways (Peach Payments, Yoco) and going through merchant onboarding, including being declined by one (Netcash) and finding other methods.
- Learning why checkouts fail: 16 of 17 abandoned checkouts opened the card page and left. The fix was more payment methods, not a lower price.
- Meta WhatsApp Business: templates, opt-in, opt-out, commerce policy.
- Company paperwork for a Pty Ltd: contracts signed as RIVERRR (Pty) Ltd, products kept separate from the company name.

## Marketing and content (learnt)
- Short-form video strategy from data: studying the 100 most-viewed Shorts, then A/B testing hooks. Two winners got 150 000+ views; most formats sat at about 1 000.
- Writing for South African audiences: local phrasing ("one thousand two hundred", "sixty k's"), real road culture (taxis, robots), no fake slang.
- Script, voice and avatar production with ElevenLabs and HeyGen, matching voices to faces and keeping raw takes clean.
- AI video with Seedance: image-first shots, prompt craft, multi-shot generations.
- Press outreach: pitches to business, tech and community media.

## Working with AI agents (learnt)
- Running Claude Code as a team: background agents building in parallel, one shared lock so only one headless Chrome runs at a time, partial commits when agents share files.
- Writing briefs an agent can act on: goal, files, constraints, what's already ruled out.
- Building review skills from personas: a build team, a road team and an ad team, each scoring work and stating its dissent.
- Checking agent output instead of trusting it: looking at every picture, re-measuring suspicious numbers (one "2× slowdown" turned out to be a vsync step), and correcting reports when they were wrong.

## Running a product
- Shipping in steps with phone tests between them, and freezing scope when it creeps.
- Listening to testers: Samkelo's "my car failed to climb" led to a real bug (frozen traffic, not a hill).
- Saying no to work that would mislead: no inflated user numbers, no invented fines.
