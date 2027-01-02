import type { Metadata } from "next";
import { corePageMetadata } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { homeGraph } from "@/lib/seo/schema";
import HomePage from "@/components/pages/HomePage";
import PageScript from "@/components/PageScript";

export const metadata: Metadata = corePageMetadata("/");

export default function Page() {
  return (
    <>
      <HomePage />
      <JsonLd graph={homeGraph()} />
      <PageScript page="HomePage" />
    </>
  );
}
