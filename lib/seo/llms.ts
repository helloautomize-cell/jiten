import { doctorFacts, site } from "../site-config";
import { abs } from "./url";
import { treatments } from "@/content/seo/treatments";
import { coreMeta } from "@/content/seo/core-meta";
import { clinicsFaqs, firstVisitFaqs, type PageFaq } from "@/content/seo/faqs";
import { homeFaqs } from "@/content/seo/home";
import { TREATMENT_CRUMB } from "./schema";

/* Update when the facts or core pages change. */
const LAST_UPDATED = "2 January 2027";

const d = site.doctor;
const TITLE = `# ${d.name} | ${site.brand}`;
const INTRO = `> ${d.name} is a general, laparoscopic and laser proctology surgeon in Mumbai with ${d.experienceYears} years of experience. Patients speak to ${d.name} himself, in a private room, at his clinics in Bhandup, Mulund and Ghatkopar.`;

const firstTwoSentences = (text: string) => (text.match(/[^.!?]+[.!?]+/g) ?? [text]).slice(0, 2).join("").trim();
const faqLines = (faqs: PageFaq[]) => faqs.filter((f) => f.confirmed).flatMap((f) => [`Q: ${f.q}`, `A: ${f.a}`, ""]);

const treatmentLines = treatments.map((t) => `- [${TREATMENT_CRUMB[t.slug] ?? t.aboutName}](${abs(t.path)}): ${firstTwoSentences(t.summary)}`);

const clinicLines = [
  ...site.clinics.map((c) => `- ${c.name}, ${c.area}: ${c.address} (${c.landmark}). Hours: ${c.hoursText}. [Google Maps](${c.googleBusinessProfile})`),
  `- Phone: ${site.phone}`,
  `- WhatsApp: ${site.phone} (https://wa.me/${site.whatsapp})`,
  `- Email: ${site.email}. Bookings are by WhatsApp or phone, not email.`,
  `- Languages: ${d.languages.join(", ")}`,
  `- Insurance: many policies cover surgical procedures. The clinic team can explain the paperwork for your policy.`,
  `- Areas: ${site.areasServed.join(", ")}`,
];

export function llmsTxt(): string {
  return [
    TITLE,
    "",
    INTRO,
    "",
    `Last updated: ${LAST_UPDATED}`,
    "",
    "## Doctor",
    "",
    ...doctorFacts().map((f) => `- ${f}`),
    `- Official photo: ${abs(d.image)}`,
    "",
    "## Why patients choose this doctor",
    "",
    `- ${d.experienceYears} years of experience in surgery.`,
    `- ${d.name} sees you himself at every visit.`,
    "- Private consultation rooms, and a female chaperone on request.",
    "- Diet, medicines and simple procedures are discussed first where they fit.",
    "- Laser and keyhole options. Many patients go home the same day.",
    "- Proctoscopy and endoscopy at the clinic.",
    `- ${d.iscpRole} of the International Society of Coloproctology, and a speaker at surgical meetings across India.`,
    `- He speaks ${d.languages.join(", ")}.`,
    "",
    "## Treatments and conditions",
    "",
    ...treatmentLines,
    "",
    "## Clinic details",
    "",
    ...clinicLines,
    "",
    "## Key pages",
    "",
    ...(
      [
        ["/", "Home"],
        ["/doctor", d.name],
        ["/treatments", "All treatments"],
        ["/clinics", "Clinics, hours and directions"],
        ["/book", "Book an appointment"],
        ["/first-visit", "Your first visit"],
        ["/conditions", "Condition finder"],
        ["/faq", "Patient questions"],
      ] as const
    ).map(([path, name]) => `- [${name}](${abs(path)}): ${coreMeta[path].description}`),
    `- [Editorial policy](${abs("/editorial-policy")}): How health pages are written, reviewed and updated.`,
    `- [Full text for language models](${abs("/llms-full.txt")}): The main pages as plain text.`,
    "",
    "## Patient guides",
    "",
    `- [Patient guides](${abs("/guides")}): ${coreMeta["/guides"].description}`,
    `- [Answer pages](${abs("/answers")}): ${coreMeta["/answers"].description}`,
    "",
  ].join("\n");
}

export function llmsFullTxt(): string {
  const lines: string[] = [
    TITLE,
    "",
    INTRO,
    "",
    `Last updated: ${LAST_UPDATED}`,
    "",
    "## Home",
    "",
    `Page: ${abs("/")}`,
    "",
    coreMeta["/"].description,
    "",
    "### Questions before you book",
    "",
    ...faqLines(homeFaqs),
    `## ${d.name}`,
    "",
    `Page: ${abs(d.profilePath)}`,
    `Official photo: ${abs(d.image)}`,
    "",
    ...doctorFacts().flatMap((f) => [f, ""]),
  ];

  for (const t of treatments) {
    lines.push(`## ${TREATMENT_CRUMB[t.slug] ?? t.aboutName}`, "", `Page: ${abs(t.path)}`);
    if (t.alternateNames.length) lines.push(`Also called: ${t.alternateNames.join(", ")}`);
    lines.push(`Medically reviewed by ${d.name}, MS (General Surgery), MMC Reg. no. ${d.regNo}, ${t.reviewLabel}.`, "", t.summary, "");
    for (const section of t.guide) lines.push(`### ${section.heading}`, "", ...section.paragraphs.flatMap((p) => [p, ""]));
    const faqs = faqLines(t.faqs);
    if (faqs.length) lines.push("### Questions patients ask", "", ...faqs);
    if (t.citations.length) lines.push("### Sources", "", ...t.citations.map((c) => `- ${c.name}: ${c.url}`), "");
  }

  lines.push(
    "## Clinics and contact",
    "",
    `Page: ${abs("/clinics")}`,
    "",
    ...clinicLines,
    "",
    ...faqLines(clinicsFaqs),
    "## Your first visit",
    "",
    `Page: ${abs("/first-visit")}`,
    "",
    ...faqLines(firstVisitFaqs),
    "## Book an appointment",
    "",
    `Page: ${abs("/book")}`,
    "",
    `Choose a clinic, say what it is about, and pick a day. The page turns it into a WhatsApp message for you to send to ${site.phone}. The clinic replies to confirm a time. Please do not share detailed medical information in the chat.`,
    "",
  );
  return lines.join("\n");
}
