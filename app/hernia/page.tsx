import type { Metadata } from "next";
import { pageMetadata, seoTitle } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { treatmentGraph } from "@/lib/seo/schema";
import HerniaPage from "@/components/pages/HerniaPage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/hernia.css";

export const metadata: Metadata = pageMetadata({
  path: "/hernia",
  title: seoTitle("Hernia repair in Mumbai"),
  description: "A hernia often appears as a bulge that grows on standing or coughing. Learn when repair is advised and how surgery is planned.",
});

export default function Page() {
  return (
    <>
      <HerniaPage />
      <JsonLd graph={treatmentGraph("hernia")} />
      <PageScript page="HerniaPage" />
    </>
  );
}
