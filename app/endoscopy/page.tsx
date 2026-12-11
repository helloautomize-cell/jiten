import type { Metadata } from "next";
import { pageMetadata, seoTitle } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { treatmentGraph } from "@/lib/seo/schema";
import EndoscopyPage from "@/components/pages/EndoscopyPage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/endoscopy.css";

export const metadata: Metadata = pageMetadata({
  path: "/endoscopy",
  title: seoTitle("Endoscopy and colonoscopy in Mumbai"),
  description: "Endoscopy and colonoscopy help investigate acidity, bleeding, anaemia and bowel change. Learn preparation, safety and what results mean.",
});

export default function Page() {
  return (
    <>
      <EndoscopyPage />
      <JsonLd graph={treatmentGraph("endoscopy")} />
      <PageScript page="EndoscopyPage" />
    </>
  );
}
