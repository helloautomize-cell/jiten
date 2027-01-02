import type { Metadata } from "next";
import { corePageMetadata } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { treatmentGraph } from "@/lib/seo/schema";
import CircumcisionPage from "@/components/pages/CircumcisionPage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/circumcision.css";

export const metadata: Metadata = corePageMetadata("/circumcision");

export default function Page() {
  return (
    <>
      <CircumcisionPage />
      <JsonLd graph={treatmentGraph("circumcision")} />
      <PageScript page="CircumcisionPage" />
    </>
  );
}
