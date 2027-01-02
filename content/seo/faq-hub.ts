import { treatments } from "@/content/seo/treatments";
import { clinicsFaqs, firstVisitFaqs, bookingFaqs, type PageFaq } from "@/content/seo/faqs";

export type FaqGroup = {
  id: string;
  chip: string;
  title: string;
  intro: string;
  sourcePath: string;
  sourceLabel: string;
  faqs: PageFaq[];
};

const conditionLabels: Record<string, { chip: string; title: string; intro: string }> = {
  piles: { chip: "Piles", title: "Piles (haemorrhoids)", intro: "Bleeding, itching or a lump at the opening." },
  fissure: { chip: "Fissure", title: "Anal fissure", intro: "A small tear with sharp pain on passing stool." },
  fistula: { chip: "Fistula", title: "Anal fistula", intro: "A tunnel that leaks pus near the opening." },
  "pilonidal-sinus": { chip: "Pilonidal sinus", title: "Pilonidal sinus", intro: "A painful pit in the buttock cleft, near the tailbone." },
  hernia: { chip: "Hernia", title: "Hernia", intro: "A bulge through a weak spot in the tummy wall." },
  gallstones: { chip: "Gallstones", title: "Gallstones", intro: "Stones in the gallbladder causing pain under the right ribs." },
  appendicitis: { chip: "Appendicitis", title: "Appendicitis", intro: "A swollen, infected appendix. This is an emergency." },
  "varicose-veins": { chip: "Varicose veins", title: "Varicose veins", intro: "Swollen, twisted leg veins." },
  "diabetic-foot": { chip: "Diabetic foot", title: "Diabetic foot", intro: "Wounds and ulcers in diabetes." },
  endoscopy: { chip: "Endoscopy", title: "Endoscopy and colonoscopy", intro: "A camera look inside the gut." },
  circumcision: { chip: "Circumcision", title: "Circumcision", intro: "For a tight or infected foreskin." },
};

function confirmed(faqs: PageFaq[]): PageFaq[] {
  return faqs.filter((f) => f.confirmed);
}

const treatmentGroups: FaqGroup[] = treatments
  .map((t) => {
    const label = conditionLabels[t.slug];
    const faqs = confirmed(t.faqs);
    if (!label || faqs.length === 0) return null;
    return {
      id: `q-${t.slug}`,
      chip: label.chip,
      title: label.title,
      intro: label.intro,
      sourcePath: t.path,
      sourceLabel: `Read the full ${label.chip.toLowerCase()} guide`,
      faqs,
    } satisfies FaqGroup;
  })
  .filter((g): g is FaqGroup => g !== null);

const visitGroups: FaqGroup[] = [
  {
    id: "q-booking",
    chip: "Booking",
    title: "Booking an appointment",
    intro: "How the WhatsApp booking works.",
    sourcePath: "/book",
    sourceLabel: "Go to the booking page",
    faqs: confirmed(bookingFaqs),
  },
  {
    id: "q-clinics",
    chip: "Clinics",
    title: "Clinics and locations",
    intro: "Choosing between Bhandup, Mulund and Ghatkopar.",
    sourcePath: "/clinics",
    sourceLabel: "See the clinics, hours and directions",
    faqs: confirmed(clinicsFaqs),
  },
  {
    id: "q-first-visit",
    chip: "First visit",
    title: "Your first visit",
    intro: "What happens at the first consultation.",
    sourcePath: "/first-visit",
    sourceLabel: "Walk through a first visit step by step",
    faqs: confirmed(firstVisitFaqs),
  },
].filter((g) => g.faqs.length > 0);

export const faqGroups: FaqGroup[] = [...treatmentGroups, ...visitGroups];

export const allFaqs: (PageFaq & { group: string })[] = faqGroups.flatMap((g) =>
  g.faqs.map((f) => ({ ...f, group: g.title }))
);

export const faqCount = allFaqs.length;
