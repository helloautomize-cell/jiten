import type { Metadata } from "next";
import { pageMetadata, seoTitle } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { simpleGraph } from "@/lib/seo/schema";
import PatientRightsPage from "@/components/pages/PatientRightsPage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/patient-rights.css";

export const metadata: Metadata = pageMetadata({
  path: "/patient-rights",
  title: seoTitle("Patient rights and responsibilities"),
  description: "What you can expect from the practice, your responsibilities during care, and how questions, consent, privacy and complaints are handled.",
});

export default function Page() {
  return (
    <>
      <PatientRightsPage />
      <JsonLd graph={simpleGraph({path: "/patient-rights", name: "Patient rights and responsibilities | Dr. Jiten Chowdhry", description: "What you can expect from the practice, your responsibilities during care, and how questions, consent, privacy and complaints are handled.", crumb: "Patient rights and responsibilities"})} />
      <PageScript page="PatientRightsPage" />
    </>
  );
}
