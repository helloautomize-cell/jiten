import type { Metadata } from "next";
import { pageMetadata, seoTitle } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { guidesHubGraph } from "@/lib/seo/schema";
import GuidesPage from "@/components/pages/GuidesPage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/guides.css";

export const metadata: Metadata = pageMetadata({
  path: "/guides",
  title: seoTitle("Patient guides"),
  description: "Careful plain language reads on surgical conditions, treatment choices and recovery, checked against current medical guidance.",
});

export default function Page() {
  return (
    <>
      <GuidesPage />
      <JsonLd graph={guidesHubGraph()} />
      <PageScript page="GuidesPage" />
    </>
  );
}
