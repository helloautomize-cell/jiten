import type { Metadata } from "next";
import { pageMetadata, seoTitle } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { simpleGraph } from "@/lib/seo/schema";
import AppointmentsRefundsPage from "@/components/pages/AppointmentsRefundsPage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/appointments-refunds.css";

export const metadata: Metadata = pageMetadata({
  path: "/appointments-refunds",
  title: seoTitle("Appointments, cancellation and refunds"),
  description: "How appointments are booked, changed or cancelled, how fees are handled where applicable, and what to do if you cannot attend.",
});

export default function Page() {
  return (
    <>
      <AppointmentsRefundsPage />
      <JsonLd graph={simpleGraph({path: "/appointments-refunds", name: "Appointments, cancellation and refunds | Dr. Jiten Chowdhry", description: "How appointments are booked, changed or cancelled, how fees are handled where applicable, and what to do if you cannot attend.", crumb: "Appointments, cancellation and refunds"})} />
      <PageScript page="AppointmentsRefundsPage" />
    </>
  );
}
