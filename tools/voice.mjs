// Shaun's lines in the room, spoken: one ElevenLabs take per line -> audio/*.mp3 and audio/lines.json
//   node tools/voice.mjs [voice id] [model]      (defaults: Shaun's professional voice clone, eleven_v4)
// The lines are read from os.html (every sayLine("...")), so the audio can't drift from the text.
// The key is loaded by the K53 pipeline's el.mjs, read by that process only and never printed or committed.
// A take is reused when its text, voice and model haven't changed, so re-running only pays for edited lines.
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, unlinkSync } from "node:fs";
import { createHash } from "node:crypto";
import { el, KEY_OK } from "../../k53-ar/marketing/video/pipeline/el.mjs";

const [voiceId = "yCCH3iWXryXKgS287ETj", model = "eleven_v4"] = process.argv.slice(2);
if (!KEY_OK) throw new Error("no ElevenLabs key found by k53-ar/marketing/video/pipeline/el.mjs");
const root = new URL("../", import.meta.url), dir = new URL("audio/", root);
mkdirSync(dir, { recursive: true });

const html = readFileSync(new URL("os.html", root), "utf8");
// the room's lines, plus the desktop balloon's fixed lines (each node's "=>[\"text\"" and the STORIES list)
const q = (m) => JSON.parse(`"${m[1]}"`);
const shBlock = html.slice(html.indexOf("/* ---- Shaun, inside the PC"), html.indexOf("/* ---- keys ---- */"));
const stories = shBlock.slice(shBlock.indexOf("const STORIES=["), shBlock.indexOf("];", shBlock.indexOf("const STORIES=[")));
const lines = [...new Set([
  ...[...html.matchAll(/sayLine\("((?:[^"\\]|\\.)*)"/g)].map(q),
  ...[...shBlock.matchAll(/=>\["((?:[^"\\]|\\.)*)"/g)].map(q),
  ...[...stories.matchAll(/^  "((?:[^"\\]|\\.)*)"/gm)].map(q),
].filter((l) => l.length > 12))];
if (process.env.DRY) { console.log(lines.length + " lines, " + lines.join("").length + " chars"); lines.forEach((l) => console.log("- " + l.slice(0, 70))); process.exit(0); }
const indexUrl = new URL("lines.json", dir);
const prev = existsSync(indexUrl) ? JSON.parse(readFileSync(indexUrl, "utf8")) : {};
const out = {};
let paid = 0;
for (const text of lines) {
  const id = createHash("sha1").update(`${voiceId}|${model}|${text}`).digest("hex").slice(0, 10);
  const file = `${id}.mp3`;
  if (prev[text]?.f === file && existsSync(new URL(file, dir))) { out[text] = prev[text]; continue; }
  const r = await el(`/v1/text-to-speech/${voiceId}/with-timestamps?output_format=mp3_44100_96`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ text, model_id: model }),
  });
  const j = await r.json();
  writeFileSync(new URL(file, dir), Buffer.from(j.audio_base64, "base64"));
  const a = j.alignment || j.normalized_alignment;
  // when each character has been said: the bubble reveals the text in step with the voice
  const ends = a.character_end_times_seconds.map((t) => Math.round(t * 100) / 100);
  out[text] = { f: file, d: ends.at(-1), t: ends.length === text.length ? ends : null };
  paid += text.length;
  console.log(`${file}  ${ends.at(-1).toFixed(1)}s  ${text.slice(0, 50)}`);
}
writeFileSync(indexUrl, JSON.stringify(out));
// drop takes for lines that no longer exist
const keep = new Set(Object.values(out).map((v) => v.f));
for (const f of readdirSync(dir)) if (f.endsWith(".mp3") && !keep.has(f)) unlinkSync(new URL(f, dir));
console.log(`${lines.length} lines, ${paid} characters generated this run, voice ${voiceId}, model ${model}`);
