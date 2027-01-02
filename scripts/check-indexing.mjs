// Runs after `next build`. Fails the build if a production build would hide the site from search.
import fs from "node:fs";

const expected = process.env.VERCEL_ENV === "production" || process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
if (!expected || process.env.NEXT_PUBLIC_NOINDEX === "1") {
  console.log("indexing check skipped: this build is not meant for search");
  process.exit(0);
}

const errors = [];

// Vercel moves prerendered files to .next/output during the build; a local build leaves them in .next/server/app.
function built(name, ext) {
  const file = [`.next/server/app/${name}.${ext}`, `.next/output/static/${name}`, `.next/output/functions/${name}.prerender-fallback.${ext}`].find((f) => fs.existsSync(f));
  return file ? fs.readFileSync(file, "utf8") : null;
}

const robots = built("robots.txt", "body");
const sitemap = built("sitemap.xml", "body");
if (robots === null || sitemap === null) {
  console.error("indexing check could not find the built robots.txt or sitemap.xml");
  process.exit(1);
}

let agents = [];
let open = false;
for (const raw of robots.split("\n")) {
  const [key, ...rest] = raw.split("#")[0].split(":");
  const name = key.trim().toLowerCase();
  const value = rest.join(":").trim();
  if (name === "user-agent") {
    agents = open ? [...agents, value.toLowerCase()] : [value.toLowerCase()];
    open = true;
  } else if (name) {
    open = false;
    if (name === "disallow" && value === "/" && agents.some((a) => a === "*" || a.startsWith("googlebot"))) {
      errors.push(`robots.txt disallows "/" for ${agents.join(", ")}`);
    }
  }
}

const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
if (!paths.length) errors.push("sitemap.xml is empty");
for (const path of paths) {
  const html = built(path === "/" ? "index" : path.slice(1), "html");
  if (html === null) errors.push(`${path} is in the sitemap but was not built`);
  else if (/<meta name="(robots|googlebot)" content="[^"]*noindex/i.test(html)) errors.push(`${path} has noindex`);
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`indexing check passed for ${paths.length} pages`);
