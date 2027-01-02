import type { Metadata } from "next";
import { corePageMetadata } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { guidesHubGraph } from "@/lib/seo/schema";
import GuidesPage from "@/components/pages/GuidesPage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/guides.css";

export const metadata: Metadata = corePageMetadata("/guides");

export default function Page() {
  return (
    <>
      <GuidesPage />
      <JsonLd graph={guidesHubGraph()} />
      <PageScript page="GuidesPage" />
    </>
  );
}
