import type { Metadata } from "next";
import { pageMetadata, seoTitle } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { simpleGraph } from "@/lib/seo/schema";
import TermsPage from "@/components/pages/TermsPage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/terms.css";

export const metadata: Metadata = pageMetadata({
  path: "/terms",
  title: seoTitle("Terms of use"),
  description: "The rules for using this website, including medical information limits, intellectual property, external links and contact details.",
});

export default function Page() {
  return (
    <>
      <TermsPage />
      <JsonLd graph={simpleGraph({path: "/terms", name: "Terms of use | Dr. Jiten Chowdhry", description: "The rules for using this website, including medical information limits, intellectual property, external links and contact details.", crumb: "Terms of use"})} />
      <PageScript page="TermsPage" />
    </>
  );
}
