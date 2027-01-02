// Runs after `next build`. Fails the build if a production build would hide the site from search.
import fs from "node:fs";

const expected = process.env.VERCEL_ENV === "production" || process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
if (!expected || process.env.NEXT_PUBLIC_NOINDEX === "1") {
  console.log("indexing check skipped: this build is not meant for search");
  process.exit(0);
}

const out = ".next/server/app";
const errors = [];

let agents = [];
let open = false;
for (const raw of fs.readFileSync(`${out}/robots.txt.body`, "utf8").split("\n")) {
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

const paths = [...fs.readFileSync(`${out}/sitemap.xml.body`, "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
if (!paths.length) errors.push("sitemap.xml is empty");
for (const path of paths) {
  const file = `${out}${path === "/" ? "/index" : path}.html`;
  if (!fs.existsSync(file)) errors.push(`${path} is in the sitemap but was not built`);
  else if (/<meta name="(robots|googlebot)" content="[^"]*noindex/i.test(fs.readFileSync(file, "utf8"))) errors.push(`${path} has noindex`);
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`indexing check passed for ${paths.length} pages`);
