import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { homeGraph } from "@/lib/seo/schema";
import HomePage from "@/components/pages/HomePage";
import PageScript from "@/components/PageScript";

export const metadata: Metadata = pageMetadata({
  path: "/",
  title: { absolute: "Dr. Jiten Chowdhry | General surgeon in Mumbai" },
  description: "General, laparoscopic and laser proctology surgeon in Mumbai. Consult Dr. Jiten Chowdhry in Mulund, Bhandup or Ghatkopar, with booking by WhatsApp.",
});

export default function Page() {
  return (
    <>
      <HomePage />
      <JsonLd graph={homeGraph()} />
      <PageScript page="HomePage" />
    </>
  );
}
