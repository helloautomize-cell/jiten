import type { NextConfig } from "next";
import { oldRedirects } from "./lib/old-redirects";
import { site } from "./lib/site-config";

const OTHER_HOSTS: Record<string, string> = {
  "pilesclinicmumbai.com": "(?:www\\.)?pilesclinicmumbai\\.com",
  "pilesclinicmumbai.in": "(?:www\\.)?pilesclinicmumbai\\.in",
};

const nextConfig: NextConfig = {
  reactStrictMode: false, // the ported page scripts must run once; turn on after they become React hooks
  poweredByHeader: false,
  images: { unoptimized: true },
  async redirects() {
    const own = oldRedirects
      .filter((r) => r.host === "drjitenchowdhry.com")
      .map((r) => ({ source: r.source, destination: r.destination, permanent: true }));
    const other = oldRedirects
      .filter((r) => OTHER_HOSTS[r.host])
      .map((r) => ({ source: r.source, has: [{ type: "host" as const, value: OTHER_HOSTS[r.host] }], destination: `${site.url}${r.destination}`, permanent: true }));
    const catchAll = Object.values(OTHER_HOSTS).map((value) => ({ source: "/:path*", has: [{ type: "host" as const, value }], destination: `${site.url}/`, permanent: true }));
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/:slug.html", destination: "/:slug", permanent: true },
      ...own,
      ...other,
      ...catchAll,
    ];
  },
  async headers() {
    return [{ source: "/(.*)", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ] }];
  },
};

export default nextConfig;
