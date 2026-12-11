import type { Metadata } from "next";
import { pageMetadata, seoTitle } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { clinicsGraph } from "@/lib/seo/schema";
import ClinicsPage from "@/components/pages/ClinicsPage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/clinics.css";

export const metadata: Metadata = pageMetadata({
  path: "/clinics",
  title: seoTitle("Mulund, Bhandup and Ghatkopar clinics"),
  description: "Dr. Chowdhry consults in Mulund, Bhandup and Ghatkopar. Compare locations, directions and consultation notes before booking on WhatsApp.",
});

export default function Page() {
  return (
    <>
      <ClinicsPage />
      <JsonLd graph={clinicsGraph()} />
      <PageScript page="ClinicsPage" />
    </>
  );
}
