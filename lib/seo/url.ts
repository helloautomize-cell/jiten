import { site } from "../site-config";

export const SITE_URL = site.url.replace(/\/$/, "");

export function abs(path = "/"): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
