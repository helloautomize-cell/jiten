import type { Metadata } from "next";
import { pageMetadata, seoTitle } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { simpleGraph } from "@/lib/seo/schema";
import AccessibilityPage from "@/components/pages/AccessibilityPage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/accessibility.css";

export const metadata: Metadata = pageMetadata({
  path: "/accessibility",
  title: seoTitle("Accessibility statement"),
  description: "Our commitment to making this website usable for everyone, with text size controls, keyboard access, contrast and contact support.",
});

export default function Page() {
  return (
    <>
      <AccessibilityPage />
      <JsonLd graph={simpleGraph({path: "/accessibility", name: "Accessibility statement | Dr. Jiten Chowdhry", description: "Our commitment to making this website usable for everyone, with text size controls, keyboard access, contrast and contact support.", crumb: "Accessibility statement"})} />
      <PageScript page="AccessibilityPage" />
    </>
  );
}
