import type { Metadata } from "next";
import { corePageMetadata } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { simpleGraph } from "@/lib/seo/schema";
import BookPage from "@/components/pages/BookPage";
import { coreMeta, coreTitle } from "@/content/seo/core-meta";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/book.css";

export const metadata: Metadata = corePageMetadata("/book");

export default function Page() {
  return (
    <>
      <BookPage />
      <JsonLd graph={simpleGraph({path: "/book", name: coreTitle("/book"), description: coreMeta["/book"].description, crumb: "Book an appointment"})} />
      <PageScript page="BookPage" />
    </>
  );
}
