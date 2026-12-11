import type { Metadata } from "next";
import NotFoundPage from "@/components/pages/NotFoundPage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/not-found.css";

export const metadata: Metadata = {
  title: "Page not found | Dr. Jiten Chowdhry",
  description: "The link may be old, from one of the earlier clinic websites. Here are the places most people are looking for.",
  
};

export default function NotFound() {
  return (
    <>
      <NotFoundPage />
      <PageScript page="NotFoundPage" />
    </>
  );
}
