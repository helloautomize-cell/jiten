import type { MetadataRoute } from "next";
import { coreRoutes, policyRoutes } from "@/lib/routes";
import { answerArticles, answerPath } from "@/content/seo/answers";
import { abs, SITE_URL } from "@/lib/seo/url";
import { site } from "@/lib/site-config";

/* Date of the last content change on the core and policy pages. Update it when their text changes. */
const CONTENT_UPDATED = "2027-01-02";

const doctorPhoto = abs(site.doctor.image);
const images: Record<string, string[]> = {
  "/": [doctorPhoto],
  "/doctor": [doctorPhoto],
  "/clinics": ["clinic-exterior", "room-reception", "room-consult2", "room-exam", "room-waiting", "ot"].map((n) => abs(`/img/${n}.webp`)),
};

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...[...coreRoutes, ...policyRoutes].map((route) => ({
      url: `${SITE_URL}${route === "/" ? "" : route}`,
      lastModified: CONTENT_UPDATED,
      ...(images[route] ? { images: images[route] } : {}),
    })),
    ...answerArticles.map((a) => ({ url: abs(answerPath(a.slug)), lastModified: a.updatedAt ?? a.publishedAt })),
  ];
}
