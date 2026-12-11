import type { Metadata } from "next";
import { pageMetadata, seoTitle } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { treatmentGraph } from "@/lib/seo/schema";
import FistulaPage from "@/components/pages/FistulaPage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/fistula.css";

export const metadata: Metadata = pageMetadata({
  path: "/fistula",
  title: seoTitle("Anal fistula treatment in Mumbai"),
  description: "An anal fistula rarely closes on its own. Learn why it happens, how it is assessed and which treatment options Dr. Chowdhry may discuss.",
});

export default function Page() {
  return (
    <>
      <FistulaPage />
      <JsonLd graph={treatmentGraph("fistula")} />
      <PageScript page="FistulaPage" />
    </>
  );
}
