// SEO output validation. Run against a running server (dev or production):
//   npm run validate:seo            (defaults to http://127.0.0.1:3000)
//   VALIDATE_BASE=https://www.drjitenchowdhry.com node scripts/validate-seo.mjs
// Exits 1 if any check fails.

const BASE = (process.env.VALIDATE_BASE || "http://127.0.0.1:3000").replace(/\/$/, "");
const PROD_HOST = "www.drjitenchowdhry.com";

const results = [];
const check = (name, ok, detail = "") => results.push({ name, ok, detail });

async function get(path, headers = {}) {
  const res = await fetch(`${BASE}${path}`, { headers, redirect: "follow" });
  return { status: res.status, type: res.headers.get("content-type") || "", text: await res.text() };
}

// ---- crawl all routes
console.log(`validating ${BASE}\n`);
const fs = await import("node:fs");
// Route list extracted from lib/routes.ts so this script stays dependency-free.
const routeSrc = fs.readFileSync(new URL("../lib/routes.ts", import.meta.url), "utf8");
const routeList = [...routeSrc.matchAll(/"(\/[^"]*)"/g)].map((m) => m[1]);

const titles = new Map();
const descs = new Map();
let allOk = true;

for (const route of routeList) {
  const { status, text } = await get(route);
  check(`GET ${route}`, status === 200, `status ${status}`);
  if (status !== 200) continue;

  const title = text.match(/<title>([^<]*)<\/title>/)?.[1] || "";
  const desc = text.match(/<meta name="description" content="([^"]*)"/)?.[1] || "";
  const canonical = text.match(/<link rel="canonical" href="([^"]*)"/)?.[1] || "";
  const robotsMeta = text.match(/<meta name="robots" content="([^"]*)"/)?.[1] || "";

  if (title) {
    check(`title length ${route}`, title.length <= 60, `${title.length} chars`);
    if (titles.has(title)) check(`title unique ${route}`, false, `duplicates ${titles.get(title)}`);
    titles.set(title, route);
  } else {
    check(`title present ${route}`, false, "missing");
  }
  if (desc) {
    check(`description length ${route}`, desc.length >= 100 && desc.length <= 165, `${desc.length} chars`);
    check(`description no ellipsis ${route}`, !desc.includes("..."), "literal ... found");
    if (descs.has(desc)) check(`description unique ${route}`, false, `duplicates ${descs.get(desc)}`);
    descs.set(desc, route);
  } else {
    check(`description present ${route}`, false, "missing");
  }
  check(`canonical host ${route}`, canonical.startsWith(`https://${PROD_HOST}`), canonical || "missing");
  check(`robots meta ${route}`, /index/.test(robotsMeta), robotsMeta || "missing");

  const og = text.match(/<meta property="og:image" content="([^"]*)"/)?.[1] || "";
  check(`og:image present ${route}`, og.length > 0, og ? "" : "missing");
}

// ---- machine-readable endpoints
for (const p of ["/robots.txt", "/llms.txt", "/llms-full.txt", "/sitemap.xml", "/manifest.json"]) {
  const { status, type, text } = await get(p);
  check(`GET ${p}`, status === 200, `status ${status}`);
  if (p.endsWith(".txt")) check(`${p} content-type`, type.includes("text/plain"), type);
  if (p === "/sitemap.xml") {
    check("sitemap uses production host", text.includes(`https://${PROD_HOST}`), "");
    check("sitemap no CONFIRM", !text.includes("CONFIRM"), "");
    check("sitemap includes /faq", text.includes("/faq"), "");
  }
  if (p.startsWith("/llms")) {
    check(`${p} no CONFIRM`, !text.includes("CONFIRM"), "");
    // Phone and email are confirmed facts (published on the doctor's own older
    // websites) and are intentionally included since the 2026-12-11 research pass.
    check(`${p} confirmed phone present`, text.includes("70219 47836"), "");
  }
  if (p === "/robots.txt") {
    check("robots no CONFIRM", !text.includes("CONFIRM"), "");
    check("robots references llms.txt", text.includes("llms.txt"), "");
    check("robots references sitemap", text.includes("sitemap.xml"), "");
  }
}


// ---- OG images: 200, PNG, 1200x630
function pngSize(buf) {
  if (buf.length < 24 || buf.readUInt32BE(0) !== 0x89504e47) return null;
  return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
}
for (const slug of ["home", "piles", "doctor", "faq", "clinics"]) {
  const res = await fetch(`${BASE}/og/${slug}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const size = pngSize(buf);
  check(`/og/${slug} 200 png`, res.status === 200 && !!size, `status ${res.status}`);
  if (size) check(`/og/${slug} dimensions`, size.w === 1200 && size.h === 630, `${size.w}x${size.h}`);
}

// ---- no cloaking: GPTBot and Googlebot get equivalent raw HTML
for (const route of ["/", "/piles", "/faq"]) {
  const g = await get(route, { "user-agent": "Mozilla/5.0 (compatible; Googlebot/2.1)" });
  const ai = await get(route, { "user-agent": "GPTBot/1.0" });
  const marker = "Medically reviewed";
  const gHas = g.text.includes(marker) || route !== "/";
  const aiHas = ai.text.includes(marker) || route !== "/";
  const sizeClose = Math.abs(g.text.length - ai.text.length) < 200;
  check(`no cloaking ${route}`, g.status === ai.status && sizeClose && gHas === aiHas,
    `googlebot ${g.text.length}b vs gptbot ${ai.text.length}b`);
}

// ---- key file
{
  const { status } = await get("/25bb37e531b16e097aee4148acaaeabc.txt");
  check("indexnow key file served", status === 200, `status ${status}`);
}

// ---- report
const failed = results.filter((r) => !r.ok);
for (const r of results) {
  if (!r.ok) console.log(`FAIL  ${r.name}  ${r.detail}`);
}
console.log(`\n${results.length - failed.length}/${results.length} checks passed.`);
if (failed.length) {
  console.log(`${failed.length} FAILED`);
  process.exit(1);
}
console.log("all seo checks passed");
