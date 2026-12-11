import type { Metadata } from "next";
import { pageMetadata, seoTitle } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { treatmentGraph } from "@/lib/seo/schema";
import PilonidalSinusPage from "@/components/pages/PilonidalSinusPage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/pilonidal-sinus.css";

export const metadata: Metadata = pageMetadata({
  path: "/pilonidal-sinus",
  title: seoTitle("Pilonidal sinus treatment in Mumbai"),
  description: "A pilonidal sinus can stay quiet, flare into an abscess or keep leaking. Learn symptoms, treatment and recovery in Mumbai.",
});

export default function Page() {
  return (
    <>
      <PilonidalSinusPage />
      <JsonLd graph={treatmentGraph("pilonidal-sinus")} />
      <PageScript page="PilonidalSinusPage" />
    </>
  );
}
