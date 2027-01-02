import type { Metadata } from "next";
import { corePageMetadata } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { treatmentGraph } from "@/lib/seo/schema";
import AppendicitisPage from "@/components/pages/AppendicitisPage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/appendicitis.css";

export const metadata: Metadata = corePageMetadata("/appendicitis");

export default function Page() {
  return (
    <>
      <AppendicitisPage />
      <JsonLd graph={treatmentGraph("appendicitis")} />
      <PageScript page="AppendicitisPage" />
    </>
  );
}
