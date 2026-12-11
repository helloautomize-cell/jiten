import { isIndexable } from "@/lib/seo/indexing";
import { SITE_URL } from "@/lib/seo/url";

export const dynamic = "force-static";

const SEARCH_AND_AI_BOTS = [
  "Googlebot",
  "Googlebot-Image",
  "Googlebot-Video",
  "Google-Extended",
  "Bingbot",
  "Applebot",
  "Applebot-Extended",
  "DuckDuckBot",
  "DuckAssistBot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Meta-ExternalAgent",
  "Meta-ExternalFetcher",
  "Amazonbot",
  "MistralAI-User",
  "cohere-ai",
  "YouBot",
  "CCBot",
  "DiffBot",
  "Bytespider",
  "facebookexternalhit",
  "WhatsApp",
  "LinkedInBot",
  "Twitterbot",
];

/* Staging, previews and local development stay out of search unless indexing is explicitly enabled. */
export function GET() {
  const lines: string[] = [];
  if (isIndexable) {
    for (const bot of SEARCH_AND_AI_BOTS) {
    }
  } else {
    lines.push("User-agent: *", "Disallow: /", "");
  }
  lines.push(
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    `# LLM guide: ${SITE_URL}/llms.txt`,
    `# Full content: ${SITE_URL}/llms-full.txt`,
    "",
  );
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
