import type { Metadata } from "next";
import { pageMetadata, seoTitle } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { treatmentGraph } from "@/lib/seo/schema";
import FissurePage from "@/components/pages/FissurePage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/fissure.css";

export const metadata: Metadata = pageMetadata({
  path: "/fissure",
  title: seoTitle("Anal fissure treatment in Mumbai"),
  description: "An anal fissure can make passing stool sharply painful. Learn simple care, warning signs and treatment options in Mumbai with Dr. Chowdhry.",
});

export default function Page() {
  return (
    <>
      <FissurePage />
      <JsonLd graph={treatmentGraph("fissure")} />
      <PageScript page="FissurePage" />
    </>
  );
}
