import type { Metadata } from "next";
import { site } from "../site-config";
import { isIndexable } from "./indexing";
import { abs } from "./url";
import { coreMeta } from "@/content/seo/core-meta";

const SUFFIX = " | Dr. Jiten Chowdhry";
const TITLE_MAX = 60;
const DESC_MIN = 120;
const DESC_MAX = 160;

export function seoTitle(
  base: string,
  ...fallbacks: (string | undefined)[]
): string | { absolute: string } {
  if (base.length + SUFFIX.length <= TITLE_MAX) return base;
  if (base.length <= TITLE_MAX) return { absolute: base };
  for (const fallback of fallbacks) {
    if (fallback && fallback.length <= TITLE_MAX) return { absolute: fallback };
  }
  return { absolute: base };
}

export function cleanText(value: string): string {
  return value
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function fitDescription(text: string, tail?: string): string {
  let out = cleanText(text).replace(/…\s*$/, "").trim();
  if (out.length < DESC_MIN && tail) out = `${out} ${cleanText(tail)}`.trim();
  if (out.length > DESC_MAX) {
    const cut = out.slice(0, DESC_MAX);
    const sentence = cut.match(/[\s\S]*[.!?](?=\s|$)/);
    out =
      sentence && sentence[0].trim().length >= DESC_MIN
        ? sentence[0].trim()
        : out
            .slice(0, DESC_MAX - 1)
            .replace(/\s+\S*$/, "")
            .trim() + "…";
  }
  if (out.length < DESC_MIN && tail) out = `${out} ${cleanText(tail)}`.trim();
  return out;
}

export function ogImagePath(path: string): string {
  const slug = path === "/" ? "home" : path.replace(/^\//, "").replace(/\//g, "--");
  return `/og/${slug}`;
}

function renderedTitle(title: string | { absolute: string }): string {
  return typeof title === "string" ? `${title}${SUFFIX}` : title.absolute;
}

type PageMetadataInput = {
  path: string;
  title: string | { absolute: string };
  description: string;
  type?: "website" | "article";
  noindex?: boolean;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
};

export function pageMetadata({
  path,
  title,
  description,
  type = "website",
  noindex = false,
  image,
  imageAlt,
  imageWidth = 1200,
  imageHeight = 630,
}: PageMetadataInput): Metadata {
  const fittedDescription = fitDescription(description);
  const socialTitle = renderedTitle(title);
  const imagePath = image ?? ogImagePath(path);
  const absoluteImage = abs(imagePath);

  return {
    title,
    description: fittedDescription,
    alternates: {
      canonical: path,
      languages: { "en-IN": path, "x-default": path },
    },
    openGraph: {
      type,
      locale: "en_IN",
      url: abs(path),
      siteName: site.name,
      title: socialTitle,
      description: fittedDescription,
      images: [
        {
          url: absoluteImage,
          width: imageWidth,
          height: imageHeight,
          alt: imageAlt ?? socialTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: fittedDescription,
      images: [{ url: absoluteImage, alt: imageAlt ?? socialTitle }],
    },
    robots: !isIndexable
      ? "noindex,nofollow"
      : noindex
        ? { index: false, follow: true }
        : {
            index: true,
            follow: true,
            "max-snippet": -1,
            "max-image-preview": "large",
            "max-video-preview": -1,
          },
  };
}

/** Metadata for a core page. Words come from content/seo/core-meta.ts; the doctor page shares the official photo. */
export function corePageMetadata(path: string): Metadata {
  const entry = coreMeta[path];
  return pageMetadata({
    path,
    title: entry.absolute ? { absolute: entry.title } : entry.title,
    description: entry.description,
    ...(path === site.doctor.profilePath
      ? { image: site.doctor.image, imageAlt: site.doctor.imageAlt, imageWidth: site.doctor.imageWidth, imageHeight: site.doctor.imageHeight }
      : {}),
  });
}
