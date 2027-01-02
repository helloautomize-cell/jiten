import type { Metadata } from "next";
import { corePageMetadata } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { treatmentGraph } from "@/lib/seo/schema";
import FissurePage from "@/components/pages/FissurePage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/fissure.css";

export const metadata: Metadata = corePageMetadata("/fissure");

export default function Page() {
  return (
    <>
      <FissurePage />
      <JsonLd graph={treatmentGraph("fissure")} />
      <PageScript page="FissurePage" />
    </>
  );
}
