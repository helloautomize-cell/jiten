import type { Metadata } from "next";
import { pageMetadata, seoTitle } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { treatmentGraph } from "@/lib/seo/schema";
import AppendicitisPage from "@/components/pages/AppendicitisPage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/appendicitis.css";

export const metadata: Metadata = pageMetadata({
  path: "/appendicitis",
  title: seoTitle("Appendicitis treatment in Mumbai"),
  description: "Appendicitis can begin as pain around the navel before settling low on the right. Learn warning signs, tests and appendix removal.",
});

export default function Page() {
  return (
    <>
      <AppendicitisPage />
      <JsonLd graph={treatmentGraph("appendicitis")} />
      <PageScript page="AppendicitisPage" />
    </>
  );
}
