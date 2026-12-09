// Saves a static copy of each of Shaun's live sites into sites/<id>/ so the ShaunOS
// browser can still show them if a site is down (and always for Kept In Print,
// which refuses to be framed). Scripts are stripped: the copy is the rendered page,
// its CSS, fonts and images. Links point back to the live site.
// Usage: node tools/snapshot.mjs [id ...]
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const SITES = {
  roadquest: "https://roadquest.riverrr.co.za/",
  callcash: "https://callcash.riverrr.co.za/",
  // givvy renders in the browser (its home is a sign-in form), so it falls back to img/givvy.png
  keptinprint: "https://keptinprint.co.za/",
};
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, "$1")), "..", "sites");
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36";
const MAX = 4 * 1024 * 1024; // skip any single asset over 4 MB

async function get(url) {
  const r = await fetch(url, { headers: { "user-agent": UA, accept: "*/*" }, redirect: "follow" });
  if (!r.ok) throw new Error(r.status + " " + url);
  return { buf: Buffer.from(await r.arrayBuffer()), type: r.headers.get("content-type") || "", url: r.url };
}
const extOf = (u, type) => {
  const m = new URL(u).pathname.match(/\.(css|woff2?|ttf|otf|png|jpe?g|webp|avif|gif|svg|ico|mp4|webm)$/i);
  if (m) return m[1].toLowerCase();
  if (/css/.test(type)) return "css";
  if (/woff2/.test(type)) return "woff2";
  if (/svg/.test(type)) return "svg";
  if (/png/.test(type)) return "png";
  if (/webp/.test(type)) return "webp";
  if (/avif/.test(type)) return "avif";
  if (/jpe?g/.test(type)) return "jpg";
  if (/icon/.test(type)) return "ico";
  return "bin";
};
const decode = s => s.replace(/&amp;/g, "&").replace(/&#x2F;/g, "/").replace(/&quot;/g, '"');

async function snap(id, start) {
  const dir = path.join(ROOT, id), adir = path.join(dir, "a");
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(adir, { recursive: true });
  const page = await get(start), base = page.url;
  let html = page.buf.toString("utf8");
  const done = new Map(); let bytes = 0, files = 0;

  async function asset(raw, from, depth = 0) {
    let u; try { u = new URL(decode(raw.trim()), from).href } catch { return null }
    if (!/^https?:/.test(u)) return null;
    if (done.has(u)) return done.get(u);
    done.set(u, null);
    let r; try { r = await get(u) } catch (e) { console.warn("  skip", e.message); return null }
    if (r.buf.length > MAX) { console.warn("  too big", u); return null }
    const ext = extOf(u, r.type), name = crypto.createHash("sha1").update(u).digest("hex").slice(0, 12) + "." + ext;
    let body = r.buf;
    if (ext === "css" && depth < 3) {
      let css = body.toString("utf8");
      css = await swap(css, /url\(\s*(['"]?)([^'")]+)\1\s*\)/g, 2, async v => { const n = await asset(v, u, depth + 1); return n && n.replace(/^a\//, "") }, m => `url(${m})`);
      css = await swap(css, /@import\s+(['"])([^'"]+)\1/g, 2, async v => { const n = await asset(v, u, depth + 1); return n && n.replace(/^a\//, "") }, m => `@import "${m}"`);
      body = Buffer.from(css);
    }
    fs.writeFileSync(path.join(adir, name), body); bytes += body.length; files++;
    const rel = "a/" + name; done.set(u, rel); return rel;
  }
  // replace each match's group g with f(value); keep the match when f returns null
  async function swap(s, re, g, f, wrap) {
    const ms = [...s.matchAll(re)], out = [];
    for (const m of ms) out.push(m[g].startsWith("data:") ? null : await f(m[g]));
    let i = 0; return s.replace(re, (...m) => { const n = out[i++]; return n ? wrap(n, m) : m[0] });
  }

  // strip scripts and script preloads; the copy is the rendered page
  html = html.replace(/<script\b[\s\S]*?<\/script>/gi, "")
    .replace(/<link\b[^>]*rel=["']?(?:modulepreload|preload)["']?[^>]*as=["']?script[^>]*>/gi, "")
    .replace(/<link\b[^>]*rel=["']?modulepreload[^>]*>/gi, "")
    .replace(/<noscript>([\s\S]*?)<\/noscript>/gi, "$1");
  // stylesheets, icons, images, srcsets, inline style urls
  html = await swap(html, /<link\b[^>]*>/gi, 0, async tag => {
    if (!/rel=["']?(stylesheet|icon|shortcut icon|apple-touch-icon|preload)/i.test(tag)) return null;
    if (/rel=["']?preload/i.test(tag) && !/as=["']?(style|font|image)/i.test(tag)) return null;
    const h = tag.match(/href=(["'])(.*?)\1/i); if (!h) return null;
    const n = await asset(h[2], base); return n && tag.replace(h[0], `href="${n}"`);
  }, t => t);
  html = await swap(html, /\s(src|poster)=(["'])(.*?)\2/gi, 3, async v => asset(v, base), (n, m) => ` ${m[1]}="${n}"`);
  html = await swap(html, /\s(?:srcset|imagesrcset)=(["'])(.*?)\1/gi, 2, async v => {
    const parts = await Promise.all(decode(v).split(/,\s+/).map(async p => { const [u, d] = p.trim().split(/\s+/); const n = await asset(u, base); return n ? n + (d ? " " + d : "") : null }));
    return parts.filter(Boolean).join(", ") || null;
  }, (n, m) => ` ${m[0].trim().split("=")[0]}="${n}"`);
  html = await swap(html, /url\(\s*(&quot;|['"]?)([^'")&]+)\1\s*\)/g, 2, async v => asset(v, base), n => `url(${n})`);
  // links go back to the live site, in a new tab
  html = html.replace(/<a\b([^>]*?)href=(["'])(.*?)\2/gi, (m, pre, q, h) => {
    if (h.startsWith("#") || /^(mailto|tel):/.test(h)) return m;
    let u; try { u = new URL(decode(h), base).href } catch { return m }
    return `<a${pre}target="_blank" rel="noopener" href="${u}"`;
  });
  // anything that waits for JavaScript to fade in should just be visible
  const fix = `<style>[style*="opacity:0"],[style*="opacity: 0"]{opacity:1!important;transform:none!important}</style>`;
  const note = `<!-- Static copy of ${base} saved ${new Date().toISOString().slice(0, 10)} by tools/snapshot.mjs -->`;
  html = html.replace(/<head([^>]*)>/i, `<head$1><meta name="robots" content="noindex">${fix}`).replace(/^/, note + "\n");
  fs.writeFileSync(path.join(dir, "index.html"), html);
  console.log(`${id}: ${files} assets, ${(bytes / 1024).toFixed(0)} KB + ${(html.length / 1024).toFixed(0)} KB html`);
}

const ids = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(SITES);
for (const id of ids) { try { await snap(id, SITES[id]) } catch (e) { console.error(id, "failed:", e.message) } }
