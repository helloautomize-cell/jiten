import type { Metadata } from "next";
import { corePageMetadata } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { treatmentGraph } from "@/lib/seo/schema";
import PilonidalSinusPage from "@/components/pages/PilonidalSinusPage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/pilonidal-sinus.css";

export const metadata: Metadata = corePageMetadata("/pilonidal-sinus");

export default function Page() {
  return (
    <>
      <PilonidalSinusPage />
      <JsonLd graph={treatmentGraph("pilonidal-sinus")} />
      <PageScript page="PilonidalSinusPage" />
    </>
  );
}
