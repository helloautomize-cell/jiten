import type { Metadata } from "next";
import { corePageMetadata } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { firstVisitGraph } from "@/lib/seo/schema";
import FirstVisitPage from "@/components/pages/FirstVisitPage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/first-visit.css";

export const metadata: Metadata = corePageMetadata("/first-visit");

export default function Page() {
  return (
    <>
      <FirstVisitPage />
      <JsonLd graph={firstVisitGraph()} />
      <PageScript page="FirstVisitPage" />
    </>
  );
}
