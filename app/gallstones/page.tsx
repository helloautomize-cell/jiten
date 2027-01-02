import type { Metadata } from "next";
import { corePageMetadata } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { treatmentGraph } from "@/lib/seo/schema";
import GallstonesPage from "@/components/pages/GallstonesPage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/gallstones.css";

export const metadata: Metadata = corePageMetadata("/gallstones");

export default function Page() {
  return (
    <>
      <GallstonesPage />
      <JsonLd graph={treatmentGraph("gallstones")} />
      <PageScript page="GallstonesPage" />
    </>
  );
}
