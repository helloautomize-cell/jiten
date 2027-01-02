/* The live production build is indexable. Previews and local builds are not.
   Every *.vercel.app address also sends X-Robots-Tag: noindex (see next.config.ts), so only the real domain is indexed.
   NEXT_PUBLIC_NOINDEX=1 switches indexing off; NEXT_PUBLIC_ALLOW_INDEXING=true switches it on for a local check. */
export const isIndexable =
  process.env.NEXT_PUBLIC_NOINDEX !== "1" &&
  (process.env.VERCEL_ENV === "production" || process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true");
