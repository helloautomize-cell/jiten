import type { MetadataRoute } from "next";
import { routes } from "@/lib/routes";
import { abs, SITE_URL } from "@/lib/seo/url";

const LAST_MODIFIED = "2026-12-11";

type RouteSetting = {
  priority: number;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;
  images?: string[];
};

const portraitImages = [abs("/img/dr-portrait.jpg"), abs("/img/dr-smile.jpg")];

const settings: Record<string, RouteSetting> = {
  "/": { priority: 1, changeFrequency: "monthly", images: portraitImages },
  "/doctor": { priority: 0.8, changeFrequency: "yearly", images: portraitImages },
  "/treatments": { priority: 0.9, changeFrequency: "monthly" },
  "/piles": { priority: 0.9, changeFrequency: "yearly" },
  "/fissure": { priority: 0.9, changeFrequency: "yearly" },
  "/fistula": { priority: 0.9, changeFrequency: "yearly" },
  "/pilonidal-sinus": { priority: 0.9, changeFrequency: "yearly" },
  "/hernia": { priority: 0.9, changeFrequency: "yearly" },
  "/gallstones": { priority: 0.9, changeFrequency: "yearly" },
  "/appendicitis": { priority: 0.9, changeFrequency: "yearly" },
  "/varicose-veins": { priority: 0.9, changeFrequency: "yearly" },
  "/diabetic-foot": { priority: 0.9, changeFrequency: "yearly" },
  "/endoscopy": { priority: 0.9, changeFrequency: "yearly" },
  "/circumcision": { priority: 0.9, changeFrequency: "yearly" },
  "/conditions": { priority: 0.7, changeFrequency: "monthly" },
  "/clinics": { priority: 0.8, changeFrequency: "monthly" },
  "/first-visit": { priority: 0.7, changeFrequency: "yearly" },
  "/faq": { priority: 0.8, changeFrequency: "monthly" },
  "/answers": { priority: 0.8, changeFrequency: "weekly" },
  "/answers/piles-surgery-needed": { priority: 0.7, changeFrequency: "monthly" },
  "/answers/piles-surgery-cost-mumbai": { priority: 0.7, changeFrequency: "monthly" },
  "/answers/piles-symptoms-bleeding": { priority: 0.7, changeFrequency: "monthly" },
  "/answers/laser-vs-conventional-piles-surgery": { priority: 0.7, changeFrequency: "monthly" },
  "/answers/piles-surgery-recovery-time": { priority: 0.7, changeFrequency: "monthly" },
  "/answers/piles-diet-home-care": { priority: 0.7, changeFrequency: "monthly" },
  "/answers/painless-piles-surgery-meaning": { priority: 0.7, changeFrequency: "monthly" },
  "/answers/piles-fissure-fistula-difference": { priority: 0.7, changeFrequency: "monthly" },
  "/answers/anal-fissure-treatment": { priority: 0.7, changeFrequency: "monthly" },
  "/answers/laser-surgery-anal-fistula": { priority: 0.7, changeFrequency: "monthly" },
  "/answers/fistula-surgery-cost-mumbai": { priority: 0.7, changeFrequency: "monthly" },
  "/answers/pilonidal-sinus-surgery-needed": { priority: 0.7, changeFrequency: "monthly" },
  "/answers/pilonidal-sinus-recurrence": { priority: 0.7, changeFrequency: "monthly" },
  "/answers/hernia-surgery-needed": { priority: 0.7, changeFrequency: "monthly" },
  "/answers/hernia-symptoms-diagnosis": { priority: 0.7, changeFrequency: "monthly" },
  "/answers/hernia-surgery-cost-mumbai": { priority: 0.7, changeFrequency: "monthly" },
  "/answers/laparoscopic-vs-open-hernia-surgery": { priority: 0.7, changeFrequency: "monthly" },
  "/answers/hernia-recurrence-after-surgery": { priority: 0.7, changeFrequency: "monthly" },
  "/answers/laparoscopic-vs-open-surgery": { priority: 0.7, changeFrequency: "monthly" },
  "/answers/single-incision-laparoscopic-surgery-sils": { priority: 0.7, changeFrequency: "monthly" },
  "/answers/scarless-surgery-meaning": { priority: 0.7, changeFrequency: "monthly" },
  "/answers/gastroenterologist-vs-gi-surgeon": { priority: 0.7, changeFrequency: "monthly" },
  "/answers/upper-gi-endoscopy-preparation": { priority: 0.7, changeFrequency: "monthly" },
  "/answers/varicose-veins-surgery-needed": { priority: 0.7, changeFrequency: "monthly" },
  "/answers/laser-treatment-varicose-veins-safety": { priority: 0.7, changeFrequency: "monthly" },
  "/answers/varicose-vein-laser-cost-mumbai": { priority: 0.7, changeFrequency: "monthly" },
  "/answers/general-surgeon-breast-thyroid": { priority: 0.7, changeFrequency: "monthly" },
  "/answers/questions-before-thyroid-breast-surgery": { priority: 0.7, changeFrequency: "monthly" },
  "/answers/leukoplakia-meaning-cancer-risk": { priority: 0.7, changeFrequency: "monthly" },
  "/answers/laser-surgery-oral-lesions-leukoplakia": { priority: 0.7, changeFrequency: "monthly" },
  "/guides": { priority: 0.6, changeFrequency: "monthly" },
  "/privacy": { priority: 0.2, changeFrequency: "yearly" },
  "/terms": { priority: 0.2, changeFrequency: "yearly" },
  "/disclaimer": { priority: 0.3, changeFrequency: "yearly" },
  "/editorial-policy": { priority: 0.3, changeFrequency: "yearly" },
  "/patient-rights": { priority: 0.3, changeFrequency: "yearly" },
  "/appointments-refunds": { priority: 0.3, changeFrequency: "yearly" },
  "/accessibility": { priority: 0.2, changeFrequency: "yearly" },
  "/book": { priority: 0.8, changeFrequency: "monthly" },
};

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => {
    const setting = settings[route] ?? { priority: 0.5, changeFrequency: "monthly" as const };
    return {
      url: `${SITE_URL}${route === "/" ? "" : route}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: setting.changeFrequency,
      priority: setting.priority,
      ...(setting.images ? { images: setting.images } : {}),
    };
  });
}
