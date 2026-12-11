import type { Metadata } from "next";
import { pageMetadata, seoTitle } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { treatmentGraph } from "@/lib/seo/schema";
import GallstonesPage from "@/components/pages/GallstonesPage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/gallstones.css";

export const metadata: Metadata = pageMetadata({
  path: "/gallstones",
  title: seoTitle("Gallstones treatment in Mumbai"),
  description: "Gallstones may cause pain after meals, nausea or complications. Learn when gallbladder surgery is advised and what recovery involves.",
});

export default function Page() {
  return (
    <>
      <GallstonesPage />
      <JsonLd graph={treatmentGraph("gallstones")} />
      <PageScript page="GallstonesPage" />
    </>
  );
}
