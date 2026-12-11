import type { Metadata } from "next";
import { pageMetadata, seoTitle } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { firstVisitGraph } from "@/lib/seo/schema";
import FirstVisitPage from "@/components/pages/FirstVisitPage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/first-visit.css";

export const metadata: Metadata = pageMetadata({
  path: "/first-visit",
  title: seoTitle("Your first visit"),
  description: "Know what happens at your first consultation, from history and examination to tests, treatment choices and clear next steps.",
});

export default function Page() {
  return (
    <>
      <FirstVisitPage />
      <JsonLd graph={firstVisitGraph()} />
      <PageScript page="FirstVisitPage" />
    </>
  );
}
