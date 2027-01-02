import type { Metadata } from "next";
import { corePageMetadata } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { faqWebpageGraph } from "@/lib/seo/schema";
import { allFaqs } from "@/content/seo/faq-hub";
import FaqPage from "@/components/pages/FaqPage";
import { coreMeta, coreTitle } from "@/content/seo/core-meta";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/faq.css";

export const metadata: Metadata = corePageMetadata("/faq");

export default function Page() {
  return (
    <>
      <FaqPage />
      <JsonLd graph={faqWebpageGraph({
        path: "/faq",
        name: coreTitle("/faq"),
        description: coreMeta["/faq"].description,
        faqs: allFaqs,
        crumb: "Questions",
      })} />
      <PageScript page="FaqPage" />
    </>
  );
}
