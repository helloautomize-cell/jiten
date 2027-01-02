import type { Metadata } from "next";
import { corePageMetadata } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { treatmentGraph } from "@/lib/seo/schema";
import DiabeticFootPage from "@/components/pages/DiabeticFootPage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/diabetic-foot.css";

export const metadata: Metadata = corePageMetadata("/diabetic-foot");

export default function Page() {
  return (
    <>
      <DiabeticFootPage />
      <JsonLd graph={treatmentGraph("diabetic-foot")} />
      <PageScript page="DiabeticFootPage" />
    </>
  );
}
