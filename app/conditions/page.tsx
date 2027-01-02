import type { Metadata } from "next";
import { corePageMetadata } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { simpleGraph } from "@/lib/seo/schema";
import ConditionsPage from "@/components/pages/ConditionsPage";
import { coreMeta, coreTitle } from "@/content/seo/core-meta";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/conditions.css";

export const metadata: Metadata = corePageMetadata("/conditions");

export default function Page() {
  return (
    <>
      <ConditionsPage />
      <JsonLd graph={simpleGraph({path: "/conditions", name: coreTitle("/conditions"), description: coreMeta["/conditions"].description, crumb: "Condition finder"})} />
      <PageScript page="ConditionsPage" />
    </>
  );
}
