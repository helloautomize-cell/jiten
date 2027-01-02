import type { Metadata } from "next";
import { corePageMetadata } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { clinicsGraph } from "@/lib/seo/schema";
import ClinicsPage from "@/components/pages/ClinicsPage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/clinics.css";

export const metadata: Metadata = corePageMetadata("/clinics");

export default function Page() {
  return (
    <>
      <ClinicsPage />
      <JsonLd graph={clinicsGraph()} />
      <PageScript page="ClinicsPage" />
    </>
  );
}
