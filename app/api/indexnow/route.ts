import { NextResponse } from "next/server";
import { isIndexable } from "@/lib/seo/indexing";
import { SITE_URL } from "@/lib/seo/url";

// IndexNow submission for Bing, Yandex, Seznam and Naver. Bing feeds Copilot and some
// ChatGPT search surfaces, so this shortens the time before updated pages are reflected
// in AI answers. A weekly Vercel cron hits this route and submits every sitemap URL.
// Manual full push: GET /api/indexnow with header "Authorization: Bearer $INDEXNOW_SECRET".
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const INDEXNOW_KEY = "25bb37e531b16e097aee4148acaaeabc";

async function sitemapUrls(): Promise<string[]> {
  const res = await fetch(`${SITE_URL}/sitemap.xml`, {
    cache: "no-store",
    headers: { "user-agent": "indexnow-cron" },
  });
  if (!res.ok) return [];
  const xml = await res.text();
  return [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]);
}

export async function GET(req: Request) {
  const auth = req.headers.get("authorization");
  const allowed = [process.env.CRON_SECRET, process.env.INDEXNOW_SECRET].filter(Boolean);
  if (!allowed.length || !allowed.some((s) => auth === `Bearer ${s}`)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  if (!isIndexable) {
    return NextResponse.json({
      skipped: "indexing is disabled for this deployment; nothing submitted",
      hint: "enable indexing at launch and this route starts submitting with no code change",
    });
  }

  const host = new URL(SITE_URL).host;
  const urls = [...new Set((await sitemapUrls()).filter((u) => {
    try {
      return new URL(u).host === host;
    } catch {
      return false;
    }
  }))];
  if (!urls.length) {
    return NextResponse.json({ error: "no sitemap urls found" }, { status: 502 });
  }

  const results: { endpoint: string; count: number; status: number }[] = [];
  for (const endpoint of ["https://api.indexnow.org/indexnow", "https://www.bing.com/indexnow"]) {
    const r = await fetch(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host,
        key: INDEXNOW_KEY,
        keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
        urlList: urls,
      }),
    });
    results.push({ endpoint, count: urls.length, status: r.status });
  }

  return NextResponse.json({ mode: "weekly-all", submitted: urls.length, results });
}
