import type { Metadata } from "next";
import { corePageMetadata } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { treatmentGraph } from "@/lib/seo/schema";
import PilesPage from "@/components/pages/PilesPage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/piles.css";

export const metadata: Metadata = corePageMetadata("/piles");

export default function Page() {
  return (
    <>
      <PilesPage />
      <JsonLd graph={treatmentGraph("piles")} />
      <PageScript page="PilesPage" />
    </>
  );
}
