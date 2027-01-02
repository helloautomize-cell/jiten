import type { Metadata } from "next";
import { corePageMetadata } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { treatmentGraph } from "@/lib/seo/schema";
import VaricoseVeinsPage from "@/components/pages/VaricoseVeinsPage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/varicose-veins.css";

export const metadata: Metadata = corePageMetadata("/varicose-veins");

export default function Page() {
  return (
    <>
      <VaricoseVeinsPage />
      <JsonLd graph={treatmentGraph("varicose-veins")} />
      <PageScript page="VaricoseVeinsPage" />
    </>
  );
}
