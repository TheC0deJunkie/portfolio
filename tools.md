# Tools and stack

## App
| Area | Tools |
|---|---|
| Framework | Next.js (App Router), React, TypeScript |
| Styling | Tailwind CSS 4 |
| State | Zustand |
| 3D | Three.js, three-stdlib, React Three Fiber and drei (earlier AR scenes), Rapier physics (earlier scenes), MapLibre GL for map views |
| Data and auth | Firebase (Firestore, Auth), Firebase Admin |
| Documents | pdf-lib, QR codes (qrcode), resvg for images |
| Hosting | Vercel (production plus a permanent staging branch), GitHub |
| Payments | Peach Payments (Capitec Pay, Pay By Bank, 1Voucher), Yoco, my own callCash package |
| Messaging | WhatsApp Cloud API (Meta Graph v25), Resend email with Svix webhooks, Web Push |
| Analytics | Google Analytics 4, our own event store |

## Map and world
| Area | Tools |
|---|---|
| Map data | OpenStreetMap (ODbL), Overture Maps buildings, Mapillary sign detections, terrain heights |
| Pipeline | Node.js scripts in kzn-map-model: building, tiling, terrain profiles, sign placement |
| 3D models | Blender, glTF with meshopt compression, Sketchfab CC-BY models (credited in-game) |
| Testing | Headless Chrome on the GPU (ANGLE/D3D11), Puppeteer, esbuild harnesses that bundle the real drive page |

## Video and marketing
| Area | Tools |
|---|---|
| Rendering | Headless Chrome frame capture, ffmpeg |
| Voice | ElevenLabs |
| Presenters | HeyGen avatars |
| AI video | Seedance (BytePlus ModelArk), Gemini for frames |
| Social | TikTok, Instagram, Meta ads policy checks, Apify for comment research |
| Design | A brand kit generator (Python); flyers, posters and carousels built from code |

## Working method
| Area | Tools |
|---|---|
| AI pair | Claude Code: background agents, custom skills (build review, road review, ad review, social week), 34 expert review agents |
| Writing | A "human writing" checklist so copy doesn't read as AI |
| Planning | Markdown docs in the repo, TODO lists, sample folders with before-and-after pictures |
