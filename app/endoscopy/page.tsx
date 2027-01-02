import type { Metadata } from "next";
import { corePageMetadata } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { treatmentGraph } from "@/lib/seo/schema";
import EndoscopyPage from "@/components/pages/EndoscopyPage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/endoscopy.css";

export const metadata: Metadata = corePageMetadata("/endoscopy");

export default function Page() {
  return (
    <>
      <EndoscopyPage />
      <JsonLd graph={treatmentGraph("endoscopy")} />
      <PageScript page="EndoscopyPage" />
    </>
  );
}
