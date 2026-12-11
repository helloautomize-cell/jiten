import type { Metadata } from "next";
import { pageMetadata, seoTitle } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { treatmentGraph } from "@/lib/seo/schema";
import DiabeticFootPage from "@/components/pages/DiabeticFootPage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/diabetic-foot.css";

export const metadata: Metadata = pageMetadata({
  path: "/diabetic-foot",
  title: seoTitle("Diabetic foot care in Mumbai"),
  description: "Diabetes can dull feeling in the feet and slow healing. Learn warning signs, ulcer care and when urgent surgical review is needed.",
});

export default function Page() {
  return (
    <>
      <DiabeticFootPage />
      <JsonLd graph={treatmentGraph("diabetic-foot")} />
      <PageScript page="DiabeticFootPage" />
    </>
  );
}
