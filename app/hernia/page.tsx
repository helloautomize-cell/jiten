import type { Metadata } from "next";
import { corePageMetadata } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { treatmentGraph } from "@/lib/seo/schema";
import HerniaPage from "@/components/pages/HerniaPage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/hernia.css";

export const metadata: Metadata = corePageMetadata("/hernia");

export default function Page() {
  return (
    <>
      <HerniaPage />
      <JsonLd graph={treatmentGraph("hernia")} />
      <PageScript page="HerniaPage" />
    </>
  );
}
