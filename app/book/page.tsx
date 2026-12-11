import type { Metadata } from "next";
import { pageMetadata, seoTitle } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { simpleGraph } from "@/lib/seo/schema";
import BookPage from "@/components/pages/BookPage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/book.css";

export const metadata: Metadata = pageMetadata({
  path: "/book",
  title: seoTitle("Book an appointment"),
  description: "Choose a clinic, share what the concern is and pick a preferred day. The page prepares a WhatsApp message for the practice to confirm.",
});

export default function Page() {
  return (
    <>
      <BookPage />
      <JsonLd graph={simpleGraph({path: "/book", name: "Book an appointment | Dr. Jiten Chowdhry", description: "Choose a clinic, share what the concern is and pick a preferred day. The page prepares a WhatsApp message for the practice to confirm.", crumb: "Book an appointment"})} />
      <PageScript page="BookPage" />
    </>
  );
}
