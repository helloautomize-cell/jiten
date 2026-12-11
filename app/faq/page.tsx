import type { Metadata } from "next";
import { pageMetadata, seoTitle } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { faqWebpageGraph } from "@/lib/seo/schema";
import { allFaqs } from "@/content/seo/faq-hub";
import FaqPage from "@/components/pages/FaqPage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/faq.css";

export const metadata: Metadata = pageMetadata({
  path: "/faq",
  title: seoTitle("Patient questions, answered plainly"),
  description: "Real questions patients ask about piles, fissure, fistula, hernia, gallstones and more, answered in plain language and reviewed by Dr. Jiten Chowdhry.",
});

export default function Page() {
  return (
    <>
      <FaqPage />
      <JsonLd graph={faqWebpageGraph({
        path: "/faq",
        name: "Patient questions, answered plainly",
        description: "Real questions patients ask about the conditions treated at the clinic, answered in plain language and medically reviewed.",
        faqs: allFaqs,
        crumb: "Questions",
      })} />
      <PageScript page="FaqPage" />
    </>
  );
}
