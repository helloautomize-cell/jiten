import type { Metadata } from "next";
import { corePageMetadata } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { treatmentGraph } from "@/lib/seo/schema";
import FistulaPage from "@/components/pages/FistulaPage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/fistula.css";

export const metadata: Metadata = corePageMetadata("/fistula");

export default function Page() {
  return (
    <>
      <FistulaPage />
      <JsonLd graph={treatmentGraph("fistula")} />
      <PageScript page="FistulaPage" />
    </>
  );
}
