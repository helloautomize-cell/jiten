export const isIndexable =
  process.env.NEXT_PUBLIC_NOINDEX !== "1" &&
  process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
