import type { Metadata } from "next";
import { pageMetadata, seoTitle } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { treatmentGraph } from "@/lib/seo/schema";
import CircumcisionPage from "@/components/pages/CircumcisionPage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/circumcision.css";

export const metadata: Metadata = pageMetadata({
  path: "/circumcision",
  title: seoTitle("Adult circumcision in Mumbai"),
  description: "Adult circumcision may be advised for a tight, infected or scarred foreskin. Learn when it helps, how surgery is done and recovery.",
});

export default function Page() {
  return (
    <>
      <CircumcisionPage />
      <JsonLd graph={treatmentGraph("circumcision")} />
      <PageScript page="CircumcisionPage" />
    </>
  );
}
