import type { Metadata } from "next";
import { pageMetadata, seoTitle } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { simpleGraph } from "@/lib/seo/schema";
import PrivacyPage from "@/components/pages/PrivacyPage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/privacy.css";

export const metadata: Metadata = pageMetadata({
  path: "/privacy",
  title: seoTitle("Privacy policy"),
  description: "How this website and the practice collect, use, store and protect personal information under India's Digital Personal Data Protection Act.",
});

export default function Page() {
  return (
    <>
      <PrivacyPage />
      <JsonLd graph={simpleGraph({path: "/privacy", name: "Privacy policy | Dr. Jiten Chowdhry", description: "How this website and the practice collect, use, store and protect personal information under India's Digital Personal Data Protection Act.", crumb: "Privacy policy"})} />
      <PageScript page="PrivacyPage" />
    </>
  );
}
