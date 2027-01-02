import type { Metadata } from "next";
import { corePageMetadata } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { profileGraph } from "@/lib/seo/schema";
import DoctorPage from "@/components/pages/DoctorPage";
import PageScript from "@/components/PageScript";
import "@/styles/pages/doctor.css";

export const metadata: Metadata = corePageMetadata("/doctor");

export default function Page() {
  return (
    <>
      <DoctorPage />
      <JsonLd graph={profileGraph()} />
      <PageScript page="DoctorPage" />
    </>
  );
}
