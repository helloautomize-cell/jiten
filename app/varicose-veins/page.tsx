import type { Metadata } from "next";
import { pageMetadata, seoTitle } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { treatmentGraph } from "@/lib/seo/schema";
import VaricoseVeinsPage from "@/components/pages/VaricoseVeinsPage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/varicose-veins.css";

export const metadata: Metadata = pageMetadata({
  path: "/varicose-veins",
  title: seoTitle("Varicose veins treatment in Mumbai"),
  description: "Varicose veins can ache, itch, swell or change the skin over time. Learn assessment, treatment choices and recovery in Mumbai.",
});

export default function Page() {
  return (
    <>
      <VaricoseVeinsPage />
      <JsonLd graph={treatmentGraph("varicose-veins")} />
      <PageScript page="VaricoseVeinsPage" />
    </>
  );
}
