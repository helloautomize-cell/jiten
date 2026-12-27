import { site } from "../site-config";
import { abs, SITE_URL } from "./url";
import { treatments } from "@/content/seo/treatments";
import { clinicsFaqs, firstVisitFaqs } from "@/content/seo/faqs";
import { TREATMENT_CRUMB } from "./schema";
import { answerArticles, answerPath } from "@/content/seo/answers";
import { readAnswerMarkdown } from "@/lib/answer-content";

const VIDEOS: { title: string; url: string }[] = [
  { title: "Laser treatment for piles, explained", url: "https://www.youtube.com/watch?v=uUZ8KxRA9cQ" },
  { title: "Fissure and piles, explained in a talk", url: "https://www.youtube.com/watch?v=jRI3muCVhCA" },
  { title: "Laser treatment for fistula", url: "https://www.youtube.com/watch?v=o1aKPKj4hIA" },
  { title: "Pilonidal sinus: the Bascom approach", url: "https://www.youtube.com/watch?v=6hEjisxmY1w" },
  { title: "Sphincter saving surgery for fistula", url: "https://www.youtube.com/watch?v=Vk-rajSbupY" },
];

function firstSentence(text: string): string {
  const match = text.match(/^[^.!?]*[.!?]/);
  return match ? match[0] : text;
}

function clinicLines(): string[] {
  return site.clinics.map(
    (c) =>
      `${c.name}, ${c.area}: ${c.address}.` +
      ("hoursConfirmed" in c && c.hoursConfirmed ? ` Consultations: ${c.hoursText}` : "")
  );
}

function confirmedFaqs(faqs: { q: string; a: string; confirmed: boolean }[]) {
  return faqs.filter((f) => f.confirmed);
}

export function llmsTxt(): string {
  const lines: string[] = [
    "# Dr. Jiten Chowdhry",
    "",
    `> Dr. Jiten Chowdhry is a general, laparoscopic and laser proctology surgeon consulting in Mumbai, India, with 28 years of specialist experience. He sees patients at three locations: Ruby Hospital (Bhandup West), Sigma Hospital (Mulund West) and Healing Touch clinic (Ghatkopar). He is owner and director of Ruby Hospital and Sigma Hospital, and Treasurer of the International Society of Coloproctology (previously Vice President). Qualifications: MBBS, MS (General Surgery, 1998) from the Institute of Medical Sciences, Banaras Hindu University. Medical registration: Maharashtra Medical Council no. ${site.doctor.regNo}.`,
    "",
    `> Booking is by WhatsApp only, on ${site.phone}, through the links on every page or the booking page. Patients speak to Dr. Chowdhry himself, in a private room.`,
    "",
    `> Full plain-text content of this site is at ${abs("/llms-full.txt")}.`,
    "",
    "## Treatments",
    "",
    ...treatments.map((t) => `- [${TREATMENT_CRUMB[t.slug] ?? t.aboutName}](${abs(t.path)}): ${firstSentence(t.summary)}`),
    "",
    "## Clinics",
    "",
    `- [Clinics and directions](${abs("/clinics")}): ${clinicLines().join("; ")}.`,
    "",
    "## Patient information",
    "",
    `- [Book an appointment](${abs("/book")}): choose a clinic, say what the concern is, pick a preferred day; the page prepares a WhatsApp message to send.`,
    `- [Your first visit](${abs("/first-visit")}): what happens at the first consultation, step by step.`,
    `- [Condition finder](${abs("/conditions")}): four short questions that match symptoms to the conditions treated here.`,
    `- [Patient questions](${abs("/faq")}): real questions patients ask, answered plainly and medically reviewed.`,
    `- [Patient guides](${abs("/guides")}): longer plain-language reads.`,
    `- [Answer pages](${abs("/answers")}): detailed answers about piles, fissure, fistula, pilonidal sinus, hernia, laparoscopic surgery, endoscopy, varicose veins, breast and thyroid conditions, oral lesions, cost, symptoms, laser treatment, recovery and home care.`,
    "",
    "## Answer pages",
    "",
    ...answerArticles.map((a) => `- [${a.h1}](${abs(answerPath(a.slug))}): ${a.cardText}`),
    "",
    "## About the doctor",
    "",
    `- [Dr. Jiten Chowdhry](${abs("/doctor")}): training, teaching, publications and practice.`,
    "",
    "## Verified profiles",
    "",
    `- [Practo profile](${site.profiles.practo}): claimed and registration-verified, with patient reviews.`,
    `- [Google Business Profile, Mulund West](${site.profiles.googleBusinessMulund})`,
    `- [Google Business Profile, Ghatkopar](${site.profiles.googleBusinessGhatkopar})`,
    "",
    "## Videos of Dr. Chowdhry explaining conditions",
    "",
    ...VIDEOS.map((v) => `- [${v.title}](${v.url})`),
    "",
    "## Trust and policies",
    "",
    `- [Editorial and medical review policy](${abs("/editorial-policy")}): how health content is written, reviewed and updated.`,
    `- [Medical disclaimer](${abs("/disclaimer")})`,
    `- [Privacy policy](${abs("/privacy")})`,
    `- [Patient rights and responsibilities](${abs("/patient-rights")})`,
    `- [Appointments, cancellation and refunds](${abs("/appointments-refunds")})`,
    `- [Terms of use](${abs("/terms")})`,
    `- [Accessibility statement](${abs("/accessibility")})`,
    "",
    "## Notes",
    "",
    "- Health information on this site is medically reviewed by Dr. Chowdhry and follows the editorial policy linked above. It is general information, not personal medical advice.",
    "- Patient-language terms used on this site: " +
      treatments
        .filter((t) => t.alternateNames.length)
        .map((t) => `${(TREATMENT_CRUMB[t.slug] ?? t.aboutName).toLowerCase()} = ${t.alternateNames.join(", ")}`)
        .join("; ") +
      ".",
    "",
  ];
  return lines.join("\n");
}

export function llmsFullTxt(): string {
  const lines: string[] = [
    "# Dr. Jiten Chowdhry, surgeon in Mumbai",
    "",
    "Full plain-text version of the patient-facing content on this website, for language models. The canonical pages always win if anything here differs.",
    "",
    "## About the doctor",
    "",
    `Dr. Jiten Chowdhry is a general, laparoscopic and laser proctology surgeon consulting in Mumbai, India, with ${site.doctor.experienceYears} years of specialist experience.`,
    `Qualifications: MBBS and MS (General Surgery, ${site.doctor.msYear}), Institute of Medical Sciences, Banaras Hindu University — he ranked ${site.doctor.pmtRank}th all-India in the PMT entrance examination. He trained further at ${site.doctor.trainingHospitals.join(", ")}.`,
    `Fellowships: ${site.doctor.fellowships.join(", ")}.`,
    `Roles: owner and director of Ruby Hospital (Bhandup West) and Sigma Hospital (Mulund West), both NABH-accredited; Treasurer of the International Society of Coloproctology, and earlier its Vice President.`,
    `Memberships: ${site.doctor.memberships.join("; ")}.`,
    `Awards: ${site.doctor.awards.map((a) => `${a.name}, ${a.year}`).join("; ")}.`,
    `Medical registration: Maharashtra Medical Council registration no. ${site.doctor.regNo}.`,
    `Contact: WhatsApp and phone ${site.phone}; email ${site.email}.`,
    `Profile page: ${abs("/doctor")}`,
    `Verified external profiles: Practo ${site.profiles.practo}; Google Business Mulund ${site.profiles.googleBusinessMulund}; Google Business Ghatkopar ${site.profiles.googleBusinessGhatkopar}.`,
    "",
    "## Booking an appointment",
    "",
    `Booking is by WhatsApp only, on ${site.phone}. On the booking page the patient chooses a clinic, says what the concern is in a few words, and picks a preferred day. The page turns this into a WhatsApp message for the patient to send. The clinic replies to confirm a time. Patients are asked not to share detailed medical information in the chat.`,
    `Booking page: ${abs("/book")}`,
    "",
    "## Clinics",
    "",
    ...clinicLines().map((l) => `- ${l}`),
    "",
    `Clinic details, directions and the latest displayed timings: ${abs("/clinics")}`,
    "",
    "## First visit questions",
    "",
    ...confirmedFaqs(firstVisitFaqs).flatMap((f) => [`Q: ${f.q}`, `A: ${f.a}`, ""]),
    "## Questions about the clinics",
    "",
    ...confirmedFaqs(clinicsFaqs).flatMap((f) => [`Q: ${f.q}`, `A: ${f.a}`, ""]),
  ];

  for (const t of treatments) {
    const crumb = TREATMENT_CRUMB[t.slug] ?? t.aboutName;
    lines.push(`## ${crumb}`);
    lines.push("");
    lines.push(`Canonical page: ${abs(t.path)}`);
    if (t.alternateNames.length) lines.push(`Also called: ${t.alternateNames.join(", ")}`);
    lines.push(`Medically reviewed by Dr. Jiten Chowdhry, MS (General Surgery), MMC Reg. ${site.doctor.regNo}, ${t.reviewLabel}.`);
    lines.push("");
    lines.push(t.summary);
    lines.push("");
    lines.push("### In depth");
    lines.push("");
    for (const section of t.guide) {
      lines.push(`#### ${section.heading}`);
      lines.push("");
      for (const paragraph of section.paragraphs) {
        lines.push(paragraph);
        lines.push("");
      }
    }
    const faqs = confirmedFaqs(t.faqs);
    if (faqs.length) {
      lines.push("### Frequently asked questions");
      lines.push("");
      for (const f of faqs) {
        lines.push(`Q: ${f.q}`);
        lines.push(`A: ${f.a}`);
        lines.push("");
      }
    }
    if (t.citations.length) {
      lines.push("### Sources");
      lines.push("");
      for (const c of t.citations) lines.push(`- ${c.name}: ${c.url}`);
      lines.push("");
    }
  }

  for (const article of answerArticles) {
    lines.push(`## Answer page: ${article.h1}`);
    lines.push("");
    lines.push(`Canonical page: ${abs(answerPath(article.slug))}`);
    lines.push(`Published: ${article.publishedAt}. Medically reviewed by Dr. Jiten Chowdhry, MS (General Surgery), MMC Reg. ${site.doctor.regNo}.`);
    lines.push("");
    const body = readAnswerMarkdown(article.slug)
      .replace(/^#\s+.*\n/, "")
      .replace(/\]\(\//g, `](${SITE_URL}/`);
    lines.push(body);
    lines.push("");
  }

  lines.push(
    "## Policies",
    "",
    `- Editorial and medical review policy: ${abs("/editorial-policy")}`,
    `- Medical disclaimer: ${abs("/disclaimer")}`,
    `- Privacy policy: ${abs("/privacy")}`,
    `- Patient rights and responsibilities: ${abs("/patient-rights")}`,
    `- Appointments, cancellation and refunds: ${abs("/appointments-refunds")}`,
    `- Terms of use: ${abs("/terms")}`,
    `- Accessibility statement: ${abs("/accessibility")}`,
    "",
  );
  return lines.join("\n");
}
