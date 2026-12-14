"use client";
import { useEffect } from "react";

type Init = () => void;
const loaders: Record<string, () => Promise<{ default: Init }>> = {
  HomePage: () => import("@/lib/page-scripts/HomePage"),
  DoctorPage: () => import("@/lib/page-scripts/DoctorPage"),
  TreatmentsPage: () => import("@/lib/page-scripts/TreatmentsPage"),
  PilesPage: () => import("@/lib/page-scripts/PilesPage"),
  FissurePage: () => import("@/lib/page-scripts/FissurePage"),
  FistulaPage: () => import("@/lib/page-scripts/FistulaPage"),
  PilonidalSinusPage: () => import("@/lib/page-scripts/PilonidalSinusPage"),
  HerniaPage: () => import("@/lib/page-scripts/HerniaPage"),
  GallstonesPage: () => import("@/lib/page-scripts/GallstonesPage"),
  AppendicitisPage: () => import("@/lib/page-scripts/AppendicitisPage"),
  VaricoseVeinsPage: () => import("@/lib/page-scripts/VaricoseVeinsPage"),
  DiabeticFootPage: () => import("@/lib/page-scripts/DiabeticFootPage"),
  EndoscopyPage: () => import("@/lib/page-scripts/EndoscopyPage"),
  CircumcisionPage: () => import("@/lib/page-scripts/CircumcisionPage"),
  ConditionsPage: () => import("@/lib/page-scripts/ConditionsPage"),
  ClinicsPage: () => import("@/lib/page-scripts/ClinicsPage"),
  FirstVisitPage: () => import("@/lib/page-scripts/FirstVisitPage"),
  GuidesPage: () => import("@/lib/page-scripts/GuidesPage"),
  FaqPage: () => import("@/lib/page-scripts/FaqPage"),
  AnswersPage: () => import("@/lib/page-scripts/AnswersPage"),
  AnswerArticlePage: () => import("@/lib/page-scripts/AnswerArticlePage"),
 
  PrivacyPage: () => import("@/lib/page-scripts/PrivacyPage"),
  TermsPage: () => import("@/lib/page-scripts/TermsPage"),
  DisclaimerPage: () => import("@/lib/page-scripts/DisclaimerPage"),
  EditorialPolicyPage: () => import("@/lib/page-scripts/EditorialPolicyPage"),
  PatientRightsPage: () => import("@/lib/page-scripts/PatientRightsPage"),
  AppointmentsRefundsPage: () => import("@/lib/page-scripts/AppointmentsRefundsPage"),
  AccessibilityPage: () => import("@/lib/page-scripts/AccessibilityPage"),
  BookPage: () => import("@/lib/page-scripts/BookPage"),
  NotFoundPage: () => import("@/lib/page-scripts/NotFoundPage"),
};

/* Runs the page's ported browser script once, after the page has rendered. */
export default function PageScript({ page }: { page: string }) {
  useEffect(() => {
    let alive = true;
    loaders[page]?.().then((m) => { if (alive) m.default(); });
    return () => { alive = false; };
  }, [page]);
  return null;
}
