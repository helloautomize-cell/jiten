import type { Metadata } from "next";
import { pageMetadata, seoTitle } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { simpleGraph } from "@/lib/seo/schema";
import DisclaimerPage from "@/components/pages/DisclaimerPage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/disclaimer.css";

export const metadata: Metadata = pageMetadata({
  path: "/disclaimer",
  title: seoTitle("Medical disclaimer"),
  description: "What the health information on this site can and cannot do, and when you need personal medical advice or urgent care in an emergency.",
});

export default function Page() {
  return (
    <>
      <DisclaimerPage />
      <JsonLd graph={simpleGraph({path: "/disclaimer", name: "Medical disclaimer | Dr. Jiten Chowdhry", description: "What the health information on this site can and cannot do, and when you need personal medical advice or urgent care in an emergency.", crumb: "Medical disclaimer"})} />
      <PageScript page="DisclaimerPage" />
    </>
  );
}
