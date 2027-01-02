import { isIndexable } from "@/lib/seo/indexing";
import { SITE_URL } from "@/lib/seo/url";

export const dynamic = "force-static";

/* One group for every crawler, search and AI alike. Only the API is closed. */
export function GET() {
  const rules = isIndexable ? ["Allow: /", "Disallow: /api/"] : ["Disallow: /"];
  return new Response(["User-agent: *", ...rules, "", `Sitemap: ${SITE_URL}/sitemap.xml`, ""].join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
