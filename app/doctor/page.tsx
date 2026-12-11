import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { profileGraph } from "@/lib/seo/schema";
import DoctorPage from "@/components/pages/DoctorPage";
import PageScript from "@/components/PageScript";
import "@/styles/pages/doctor.css";

export const metadata: Metadata = pageMetadata({
  path: "/doctor",
  title: { absolute: "About Dr. Jiten Chowdhry, surgeon in Mumbai" },
  description: "Learn about Dr. Jiten Chowdhry, MS in General Surgery from IMS BHU, his training, teaching, publications and surgical practice across Mumbai.",
});

export default function Page() {
  return (
    <>
      <DoctorPage />
      <JsonLd graph={profileGraph()} />
      <PageScript page="DoctorPage" />
    </>
  );
}
