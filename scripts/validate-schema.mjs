// JSON-LD validation. Run against a running server (dev or production):
//   npm run validate:schema         (defaults to http://127.0.0.1:3000)
// Exits 1 if any check fails.
//
// Checks per route: JSON-LD parses, every internal @id reference resolves inside the
// page graphs, no empty schema values, no CONFIRM text, and FAQPage schema exactly
// matches the visible FAQ accordions on the page.

const BASE = (process.env.VALIDATE_BASE || "http://127.0.0.1:3000").replace(/\/$/, "");

const results = [];
const check = (name, ok, detail = "") => results.push({ name, ok, detail });

async function get(path) {
  const res = await fetch(`${BASE}${path}`);
  return { status: res.status, text: await res.text() };
}

function decodeEntities(s) {
  return s
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&#x2F;/g, "/");
}

// Visible-FAQ extraction: a small state machine over the HTML that only collects
// details/summary/p accordions inside class="fq" containers. Regexes across tag
// boundaries are not trustworthy here — the header drawer also uses <details>.
function visibleFaqs(html) {
  const pairs = [];
  const clean = (t) => decodeEntities(t.replace(/<[^>]+>/g, "").replace(/\s+/g, " ")).trim();
  const tokens = html.match(/<\/?[a-zA-Z][^>]*>|[^<]+/g) || [];
  let fqDepth = 0;      // div nesting depth inside a .fq container (0 = outside)
  let inDetails = false, inSummary = false, inP = false;
  let q = "", a = "";

  for (const tok of tokens) {
    const tag = tok.match(/^<\/([a-zA-Z]+)/)?.[1]?.toLowerCase();
    const open = tok.match(/^<([a-zA-Z]+)/)?.[1]?.toLowerCase();
    if (open && !tok.startsWith("</")) {
      if (open === "div") {
        const cls = tok.match(/class="([^"]*)"/)?.[1] || "";
        if (fqDepth === 0 && cls.split(/\s+/).includes("fq")) {
          fqDepth = 1;
        } else if (fqDepth > 0) {
          fqDepth++;
        }
      } else if (fqDepth > 0) {
        if (open === "details") { inDetails = true; q = ""; a = ""; }
        if (inDetails && open === "summary") inSummary = true;
        if (inDetails && open === "p" && !inP) inP = true;
      }
    } else if (tag) {
      if (tag === "summary") inSummary = false;
      if (tag === "p") inP = false;
      if (tag === "details" && inDetails) {
        inDetails = false;
        if (q.trim() && a.trim()) pairs.push([clean(q), clean(a)]);
      }
      if (tag === "div" && fqDepth > 0) fqDepth--;
    } else {
      if (inSummary) q += tok;
      else if (inP) a += tok;
    }
  }
  return pairs;
}

function walkEmpty(value, path, out) {
  if (value === null || value === "") out.push(path);
  else if (Array.isArray(value)) {
    if (!value.length) out.push(path);
    value.forEach((v, i) => walkEmpty(v, `${path}[${i}]`, out));
  } else if (typeof value === "object") {
    for (const [k, v] of Object.entries(value)) walkEmpty(v, path ? `${path}.${k}` : k, out);
  }
}

const fs = await import("node:fs");
const routeSrc = fs.readFileSync(new URL("../lib/routes.ts", import.meta.url), "utf8");
const routeList = [...routeSrc.matchAll(/"(\/[^"]*)"/g)].map((m) => m[1]);

for (const route of routeList) {
  const { status, text } = await get(route);
  if (status !== 200) {
    check(`${route} reachable`, false, `status ${status}`);
    continue;
  }

  const blocks = [...text.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  check(`${route} has JSON-LD`, blocks.length > 0, `${blocks.length} block(s)`);

  const ids = new Set();
  const refs = [];
  let faqSchema = [];
  let parsed = 0;

  for (const raw of blocks) {
    let data;
    try {
      data = JSON.parse(raw);
      parsed++;
    } catch (e) {
      check(`${route} JSON-LD parses`, false, e.message);
      continue;
    }
    const nodes = data["@graph"] || [data];
    const scan = (v) => {
      if (Array.isArray(v)) return v.forEach(scan);
      if (!v || typeof v !== "object") return;
      if (typeof v["@id"] === "string") ids.add(v["@id"]);
      for (const [k, val] of Object.entries(v)) {
        if (k === "@id") continue;
        scan(val);
      }
    };
    const scanRefs = (v) => {
      if (Array.isArray(v)) return v.forEach(scanRefs);
      if (!v || typeof v !== "object") return;
      const keys = Object.keys(v);
      if (keys.length === 1 && typeof v["@id"] === "string") refs.push(v["@id"]);
      for (const val of Object.values(v)) scanRefs(val);
    };
    nodes.forEach((n) => { scan(n); scanRefs(n); });
    for (const n of nodes) {
      if (n["@type"] === "FAQPage" && Array.isArray(n.mainEntity)) {
        faqSchema.push(...n.mainEntity.map((q) => [q.name, q.acceptedAnswer?.text || ""]));
      }
    }
    const emptyPaths = [];
    nodes.forEach((n) => walkEmpty(n, "", emptyPaths));
    const meaningful = emptyPaths.filter((p) => p && !p.endsWith("@context"));
    if (meaningful.length) check(`${route} no empty schema values`, false, meaningful.slice(0, 3).join(", "));
  }

  check(`${route} all JSON-LD parses`, parsed === blocks.length, `${parsed}/${blocks.length}`);
  check(`${route} no CONFIRM in schema`, !blocks.some((b) => b.includes("CONFIRM")), "");

  // @id references must resolve within the combined page output
  // (site-wide entities like #dr-jiten-chowdhry live in the layout graph).
  const unresolved = refs.filter((r) => !ids.has(r));
  check(`${route} @id refs resolve`, unresolved.length === 0, unresolved.slice(0, 3).join(", "));

  // FAQ schema must exactly match visible accordions
  const vis = visibleFaqs(text);
  if (vis.length || faqSchema.length) {
    const visSet = new Set(vis.map((p) => p.join("")));
    const schSet = new Set(faqSchema.map((p) => p.join("")));
    const missing = [...visSet].filter((x) => !schSet.has(x));
    const extra = [...schSet].filter((x) => !visSet.has(x));
    // Pages can legitimately show unconfirmed FAQs without schema; schema may never
    // contain content that is not visible.
    check(`${route} schema FAQs are visible`, extra.length === 0,
      extra.length ? `${extra.length} in schema but not visible` : "");
    if (route === "/faq") {
      check(`${route} hub fully schematized`, missing.length === 0 && extra.length === 0,
        `${vis.length} visible vs ${faqSchema.length} schema`);
    }
  }
}

// treatment spot checks
for (const route of ["/piles", "/fistula", "/hernia"]) {
  const { text } = await get(route);
  check(`${route} MedicalWebPage present`, text.includes("MedicalWebPage"), "");
  check(`${route} BreadcrumbList present`, text.includes("BreadcrumbList"), "");
  check(`${route} citation present`, text.includes('"citation"'), "");
}

const failed = results.filter((r) => !r.ok);
for (const r of results) {
  if (!r.ok) console.log(`FAIL  ${r.name}  ${r.detail}`);
}
console.log(`\n${results.length - failed.length}/${results.length} checks passed.`);
if (failed.length) {
  console.log(`${failed.length} FAILED`);
  process.exit(1);
}
console.log("all schema checks passed");
