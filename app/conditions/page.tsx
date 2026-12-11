import type { Metadata } from "next";
import { pageMetadata, seoTitle } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { simpleGraph } from "@/lib/seo/schema";
import ConditionsPage from "@/components/pages/ConditionsPage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/conditions.css";

export const metadata: Metadata = pageMetadata({
  path: "/conditions",
  title: seoTitle("Condition finder for surgical symptoms"),
  description: "Answer four short questions to understand which symptoms may match conditions Dr. Chowdhry treats, and when you should not wait.",
});

export default function Page() {
  return (
    <>
      <ConditionsPage />
      <JsonLd graph={simpleGraph({path: "/conditions", name: "Condition finder for surgical symptoms | Dr. Jiten Chowdhry", description: "Answer four short questions to understand which symptoms may match conditions Dr. Chowdhry treats, and when you should not wait.", crumb: "Condition finder"})} />
      <PageScript page="ConditionsPage" />
    </>
  );
}
