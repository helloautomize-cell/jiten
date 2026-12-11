import type { Metadata } from "next";
import { pageMetadata, seoTitle } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { treatmentGraph } from "@/lib/seo/schema";
import PilesPage from "@/components/pages/PilesPage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/piles.css";

export const metadata: Metadata = pageMetadata({
  path: "/piles",
  title: seoTitle("Piles treatment in Mumbai"),
  description: "Piles can bleed, itch or slip out. Learn what causes them, when they need treatment and how Dr. Jiten Chowdhry treats them in Mumbai.",
});

export default function Page() {
  return (
    <>
      <PilesPage />
      <JsonLd graph={treatmentGraph("piles")} />
      <PageScript page="PilesPage" />
    </>
  );
}
