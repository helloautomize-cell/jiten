import type { Metadata } from "next";
import { pageMetadata, seoTitle } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { treatmentsHubGraph } from "@/lib/seo/schema";
import TreatmentsPage from "@/components/pages/TreatmentsPage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/treatments.css";

export const metadata: Metadata = pageMetadata({
  path: "/treatments",
  title: seoTitle("Treatments and surgery in Mumbai"),
  description: "Plain language guides to piles, fissure, fistula, hernia, gallstones, appendix, leg veins and other conditions treated by Dr. Chowdhry.",
});

export default function Page() {
  return (
    <>
      <TreatmentsPage />
      <JsonLd graph={treatmentsHubGraph()} />
      <PageScript page="TreatmentsPage" />
    </>
  );
}
