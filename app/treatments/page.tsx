import type { Metadata } from "next";
import { corePageMetadata } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { treatmentsHubGraph } from "@/lib/seo/schema";
import TreatmentsPage from "@/components/pages/TreatmentsPage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/treatments.css";

export const metadata: Metadata = corePageMetadata("/treatments");

export default function Page() {
  return (
    <>
      <TreatmentsPage />
      <JsonLd graph={treatmentsHubGraph()} />
      <PageScript page="TreatmentsPage" />
    </>
  );
}
