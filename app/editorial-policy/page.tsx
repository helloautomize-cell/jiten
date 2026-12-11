import type { Metadata } from "next";
import { pageMetadata, seoTitle } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { simpleGraph } from "@/lib/seo/schema";
import EditorialPolicyPage from "@/components/pages/EditorialPolicyPage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/editorial-policy.css";

export const metadata: Metadata = pageMetadata({
  path: "/editorial-policy",
  title: seoTitle("Editorial and medical review policy"),
  description: "How health content on this site is written, medically reviewed, sourced and updated, including how images and AI assistance are disclosed.",
});

export default function Page() {
  return (
    <>
      <EditorialPolicyPage />
      <JsonLd graph={simpleGraph({path: "/editorial-policy", name: "Editorial and medical review policy | Dr. Jiten Chowdhry", description: "How health content on this site is written, medically reviewed, sourced and updated, including how images and AI assistance are disclosed.", crumb: "Editorial and medical review policy"})} />
      <PageScript page="EditorialPolicyPage" />
    </>
  );
}
