import { site } from "../site-config";
import { abs, SITE_URL } from "./url";
import { treatmentBySlug, treatments } from "@/content/seo/treatments";
import { clinicsFaqs, firstVisitFaqs } from "@/content/seo/faqs";
import type { PageFaq } from "@/content/seo/faqs";

export const IDS = {
  website: `${SITE_URL}/#website`,
  practice: `${SITE_URL}/#practice`,
  doctor: `${SITE_URL}/#dr-jiten-chowdhry`,
  clinicBhandup: `${SITE_URL}/#clinic-bhandup`,
  clinicMulund: `${SITE_URL}/#clinic-mulund`,
  clinicGhatkopar: `${SITE_URL}/#clinic-ghatkopar`,
} as const;

const PORTRAIT = abs("/img/dr-portrait.jpg");
const LOGO = abs("/icons/icon-512.png");

const ref = (id: string) => ({ "@id": id });

export function graph(...nodes: (object | null | undefined | false)[]): object {
  return {
    "@context": "https://schema.org",
    "@graph": nodes.filter(Boolean),
  };
}

const AREA_SERVED = [
  { "@type": "City", name: "Mumbai" },
  { "@type": "City", name: "Thane" },
  { "@type": "City", name: "Navi Mumbai" },
  { "@type": "State", name: "Maharashtra" },
];

// ── site-wide entities ───────────────────────────────────────────────────────

export function websiteNode(): object {
  return {
    "@type": "WebSite",
    "@id": IDS.website,
    name: site.name,
    alternateName: site.brand,
    url: `${SITE_URL}/`,
    inLanguage: "en-IN",
    publisher: ref(IDS.practice),
  };
}

export function practiceNode(): object {
  return {
    "@type": "MedicalOrganization",
    "@id": IDS.practice,
    name: site.brand,
    url: `${SITE_URL}/`,
    logo: { "@type": "ImageObject", url: LOGO },
    image: LOGO,
    description:
      "Surgical practice of Dr. Jiten Chowdhry: general, laparoscopic and laser proctology surgery consultations in Mulund, Bhandup and Ghatkopar, Mumbai.",
    medicalSpecialty: ["Surgical", "Gastroenterologic"],
    areaServed: AREA_SERVED,
    isAcceptingNewPatients: true,
    founder: ref(IDS.doctor),
  };
}

function clinicAddress(c: (typeof site.clinics)[number]): object {
  return {
    "@type": "PostalAddress",
    streetAddress: c.streetAddress,
    addressLocality: c.city,
    addressRegion: c.region,
    postalCode: c.postalCode,
    addressCountry: c.country,
  };
}

export function clinicNodes(): object[] {
  const idByClinic = {
    bhandup: IDS.clinicBhandup,
    mulund: IDS.clinicMulund,
    ghatkopar: IDS.clinicGhatkopar,
  } as const;
  return site.clinics.map((c) => ({
    "@type": c.kind === "hospital" ? "Hospital" : "MedicalClinic",
    "@id": idByClinic[c.id],
    name: c.name,
    description:
      (c.relationship === "owner-director"
        ? `${c.name}, ${c.area}: NABH-accredited hospital where ${site.doctor.name} is owner and director, and consults.`
        : `${c.name}, ${c.area}: Dr. Chowdhry's own clinic (Arogyam Healing Touch, established ${"founded" in c && c.founded ? c.founded : ""}).`) +
      ("services" in c && c.services && c.services.length
        ? ` Consultations, in-clinic procedures, day-care surgery and endoscopy are available here.`
        : ""),
    address: clinicAddress(c),
    ...(c.geo
      ? { geo: { "@type": "GeoCoordinates", latitude: c.geo.lat, longitude: c.geo.lng } }
      : {}),
    ...(c.directionsUrl ? { hasMap: c.directionsUrl } : {}),
    ...(c.googleBusinessProfile ? { sameAs: [c.googleBusinessProfile] } : {}),
    ...("hoursSpec" in c && c.hoursSpec
      ? {
          openingHoursSpecification: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: c.hoursSpec.days,
            opens: c.hoursSpec.opens,
            closes: c.hoursSpec.closes,
          },
        }
      : {}),
    ...("founded" in c && c.founded ? { foundingDate: c.founded } : {}),
    ...("amenities" in c && c.amenities
      ? {
          amenityFeature: c.amenities.map((a) => ({
            "@type": "LocationFeatureSpecification",
            name: a,
            value: true,
          })),
        }
      : {}),
    ...(c.id === "ghatkopar" ? { url: abs("/clinics"), parentOrganization: ref(IDS.practice) } : {}),
  }));
}

// standard documented expansions of the fellowship abbreviations (client to correct if any differ)
const FELLOWSHIP_EXPANSIONS: Record<string, string> = {
  FAIS: "Fellow of the Association of Surgeons of India",
  FMAS: "Fellowship in Minimal Access Surgery",
  DLS: "Diploma in Laparoscopic Surgery",
  "FICS (USA)": "Fellow of the International College of Surgeons (USA)",
  FISCP: "Fellow of the International Society of Coloproctology",
  FIAGES: "Fellow of the Indian Association of Gastrointestinal Endo Surgeons",
  "FALS (Hernia)": "Fellowship in Advanced Laparoscopic Surgery (Hernia)",
  EFIAGES: "Endoscopic Fellowship of the Indian Association of Gastrointestinal Endo Surgeons",
};

export function personNode(): object {
  return {
    "@type": "Person",
    "@id": IDS.doctor,
    name: site.doctor.name,
    honorificPrefix: "Dr.",
    honorificSuffix: "MBBS, MS (General Surgery), " + site.doctor.fellowships.join(", "),
    jobTitle: site.doctor.jobTitle,
    description:
      "Dr. Jiten Chowdhry is a general, laparoscopic and laser proctology surgeon consulting in Mulund, Bhandup and Ghatkopar, Mumbai. MBBS and MS (General Surgery, 1998) from the Institute of Medical Sciences, Banaras Hindu University, with 28 years of specialist experience. Owner and director of Ruby Hospital (Bhandup West) and Sigma Hospital (Mulund West), and Treasurer of the International Society of Coloproctology (previously its Vice President). Maharashtra Medical Council registration no. 31744.",
    image: PORTRAIT,
    url: abs("/doctor"),
    identifier: {
      "@type": "PropertyValue",
      propertyID: "Maharashtra Medical Council registration",
      value: site.doctor.regNo,
    },
    knowsAbout: site.doctor.topics,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Institute of Medical Sciences, Banaras Hindu University",
    },
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "degree",
        name: "MS (General Surgery)",
        recognizedBy: {
          "@type": "CollegeOrUniversity",
          name: "Institute of Medical Sciences, Banaras Hindu University",
        },
      },
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "degree",
        name: "MBBS",
        recognizedBy: {
          "@type": "CollegeOrUniversity",
          name: "Institute of Medical Sciences, Banaras Hindu University",
        },
      },
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "Medical registration",
        name: `Maharashtra Medical Council registration no. ${site.doctor.regNo}`,
        recognizedBy: { "@type": "Organization", name: "Maharashtra Medical Council" },
      },
      ...site.doctor.fellowships.map((f) => ({
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "fellowship",
        name: FELLOWSHIP_EXPANSIONS[f] ? `${f} — ${FELLOWSHIP_EXPANSIONS[f]}` : f,
      })),
    ],
    memberOf: site.doctor.memberships.map((m) => ({
      "@type": "Organization",
      name: m,
    })),
    award: site.doctor.awards.map((a) => `${a.name} (${a.year})`),
    ...(site.profiles.practo ? { sameAs: [site.profiles.practo] } : {}),
    workLocation: [ref(IDS.clinicBhandup), ref(IDS.clinicMulund), ref(IDS.clinicGhatkopar)],
  };
}

export function siteWideGraph(): object {
  return graph(websiteNode(), practiceNode(), personNode(), ...clinicNodes());
}

// ── page-level builders ──────────────────────────────────────────────────────

export function webpageNode(opts: {
  url: string;
  name: string;
  description?: string;
  type?: string;
  extra?: object;
}): object {
  return {
    "@type": opts.type ?? "WebPage",
    "@id": `${opts.url}#webpage`,
    url: opts.url,
    name: opts.name,
    ...(opts.description ? { description: opts.description } : {}),
    inLanguage: "en-IN",
    isPartOf: ref(IDS.website),
    ...(opts.extra ?? {}),
  };
}

export function breadcrumbNode(url: string, items: { name: string; url?: string }[]): object {
  return {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.url ? { item: item.url } : {}),
    })),
  };
}

export function faqNode(url: string, faqs: PageFaq[]): object | null {
  const confirmed = faqs.filter((f) => f.confirmed);
  if (!confirmed.length) return null;
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: confirmed.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function collectionNode(opts: {
  url: string;
  name: string;
  description?: string;
  items?: { name: string; url: string }[];
}): object {
  return {
    "@type": "CollectionPage",
    "@id": `${opts.url}#webpage`,
    url: opts.url,
    name: opts.name,
    ...(opts.description ? { description: opts.description } : {}),
    inLanguage: "en-IN",
    isPartOf: ref(IDS.website),
    ...(opts.items?.length
      ? {
          mainEntity: {
            "@type": "ItemList",
            itemListElement: opts.items.map((item, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: item.name,
              url: item.url,
            })),
          },
        }
      : {}),
  };
}

const SURGICAL_HINT =
  /surgery|surgical|laser|stapler|fistulotomy|seton|drain|repair|removal|ablation|debridement|excision|closure|circumcision|sphincterotomy|haemorrhoid|ligation|botox|injection|amputation|flap|graft/i;

function treatmentTypeNode(entry: NonNullable<ReturnType<typeof treatmentBySlug>>): object {
  const url = abs(entry.path);
  const id = `${url}#about`;
  const base = {
    "@id": id,
    name: entry.aboutName,
    ...(entry.alternateNames.length ? { alternateName: entry.alternateNames } : {}),
    url,
  };
  if (entry.aboutType === "MedicalCondition") {
    return {
      "@type": "MedicalCondition",
      ...base,
      possibleTreatment: entry.treatmentOptions.map((name) => ({
        "@type": SURGICAL_HINT.test(name) ? "MedicalProcedure" : "MedicalTherapy",
        name,
        url: `${url}#treatment`,
      })),
    };
  }
  return { "@type": entry.aboutType, ...base };
}

export const TREATMENT_CRUMB: Record<string, string> = {
  piles: "Piles",
  fissure: "Fissure",
  fistula: "Fistula",
  "pilonidal-sinus": "Pilonidal sinus",
  hernia: "Hernia",
  gallstones: "Gallstones",
  appendicitis: "Appendicitis",
  "varicose-veins": "Varicose veins",
  "diabetic-foot": "Diabetic foot",
  endoscopy: "Endoscopy",
  circumcision: "Circumcision",
};

export function treatmentGraph(slug: string): object {
  const entry = treatmentBySlug(slug);
  if (!entry) return graph();
  const url = abs(entry.path);
  const crumb = TREATMENT_CRUMB[slug] ?? entry.aboutName;
  const title = `${crumb === "Endoscopy" ? "Endoscopy and colonoscopy" : entry.aboutType === "MedicalCondition" ? `${crumb} treatment` : crumb} in Mumbai`;
  const about = treatmentTypeNode(entry);
  const medicalPage = {
    "@type": "MedicalWebPage",
    "@id": `${url}#webpage`,
    url,
    name: `${title} | Dr. Jiten Chowdhry`,
    headline: entry.aboutName,
    description: entry.summary,
    image: abs(`/og/${slug}`),
    inLanguage: "en-IN",
    isPartOf: ref(IDS.website),
    about: ref(`${url}#about`),
    mainEntity: ref(`${url}#about`),
    audience: { "@type": "Patient" },
    specialty: "Surgical",
    author: ref(IDS.doctor),
    reviewedBy: ref(IDS.doctor),
    publisher: ref(IDS.practice),
    ...(entry.citations.length
      ? {
          citation: entry.citations.map((c) => ({
            "@type": "CreativeWork",
            name: c.name,
            url: c.url,
          })),
        }
      : {}),
  };
  return graph(
    medicalPage,
    about,
    faqNode(url, entry.faqs),
    breadcrumbNode(url, [
      { name: "Home", url: abs("/") },
      { name: "Treatments", url: abs("/treatments") },
      { name: crumb },
    ]),
  );
}

function treatmentItems(): { name: string; url: string }[] {
  return treatments.map((t) => ({ name: TREATMENT_CRUMB[t.slug] ?? t.aboutName, url: abs(t.path) }));
}

export function homeGraph(): object {
  const url = abs("/");
  return graph(
    webpageNode({
      url,
      name: "Dr. Jiten Chowdhry | General surgeon in Mumbai",
      description:
        "General, laparoscopic and laser proctology surgeon in Mumbai. Consult Dr. Jiten Chowdhry in Mulund, Bhandup or Ghatkopar, with booking by WhatsApp.",
      extra: {
        about: ref(IDS.practice),
        mainEntity: {
          "@type": "ItemList",
          itemListElement: treatmentItems().map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            url: item.url,
          })),
        },
      },
    }),
  );
}

export function treatmentsHubGraph(): object {
  return collectionGraph({
    path: "/treatments",
    name: "Treatments | Dr. Jiten Chowdhry, surgeon in Mumbai",
    description:
      "Plain language guides to piles, fissure, fistula, hernia, gallstones, appendix, leg veins and other conditions treated by Dr. Chowdhry.",
    items: treatmentItems(),
    crumb: "Treatments",
  });
}

export function guidesHubGraph(): object {
  return collectionGraph({
    path: "/guides",
    name: "Patient guides | Dr. Jiten Chowdhry",
    description:
      "Careful plain language reads on surgical conditions, treatment choices and recovery, checked against current medical guidance.",
    crumb: "Patient guides",
  });
}

export function clinicsGraph(): object {
  return faqWebpageGraph({
    path: "/clinics",
    name: "Mulund, Bhandup and Ghatkopar clinics | Dr. Jiten Chowdhry",
    description:
      "Dr. Chowdhry consults in Mulund, Bhandup and Ghatkopar. Compare locations, directions and consultation notes before booking on WhatsApp.",
    faqs: clinicsFaqs,
    crumb: "Clinics",
    type: "CollectionPage",
    extra: {
      about: [ref(IDS.clinicBhandup), ref(IDS.clinicMulund), ref(IDS.clinicGhatkopar)],
    },
  });
}

export function firstVisitGraph(): object {
  return faqWebpageGraph({
    path: "/first-visit",
    name: "Your first visit | Dr. Jiten Chowdhry",
    description:
      "Know what happens at your first consultation, from history and examination to tests, treatment choices and clear next steps.",
    faqs: firstVisitFaqs,
    crumb: "Your first visit",
  });
}

export function profileGraph(): object {
  const url = abs("/doctor");
  return graph(
    webpageNode({
      url,
      name: "About Dr. Jiten Chowdhry, surgeon in Mumbai",
      type: "ProfilePage",
      description:
        "Learn about Dr. Jiten Chowdhry, MS in General Surgery from IMS BHU, his training, teaching, publications and surgical practice across Mumbai.",
      extra: { mainEntity: ref(IDS.doctor), about: ref(IDS.doctor) },
    }),
    breadcrumbNode(url, [
      { name: "Home", url: abs("/") },
      { name: "Dr. Jiten Chowdhry" },
    ]),
  );
}

export function faqWebpageGraph(opts: {
  path: string;
  name: string;
  description?: string;
  faqs: PageFaq[];
  crumb: string;
  type?: string;
  extra?: object;
}): object {
  const url = abs(opts.path);
  return graph(
    webpageNode({
      url,
      name: opts.name,
      description: opts.description,
      type: opts.type,
      extra: opts.extra,
    }),
    faqNode(url, opts.faqs),
    breadcrumbNode(url, [{ name: "Home", url: abs("/") }, { name: opts.crumb }]),
  );
}

export function collectionGraph(opts: {
  path: string;
  name: string;
  description?: string;
  items?: { name: string; url: string }[];
  crumb: string;
}): object {
  const url = abs(opts.path);
  return graph(
    collectionNode({ url, name: opts.name, description: opts.description, items: opts.items }),
    breadcrumbNode(url, [{ name: "Home", url: abs("/") }, { name: opts.crumb }]),
  );
}

export function simpleGraph(opts: {
  path: string;
  name: string;
  description?: string;
  crumb?: string;
}): object {
  const url = abs(opts.path);
  return graph(
    webpageNode({ url, name: opts.name, description: opts.description }),
    ...(opts.crumb
      ? [breadcrumbNode(url, [{ name: "Home", url: abs("/") }, { name: opts.crumb as string }])]
      : []),
  );
}

export function answerArticleGraph(opts: {
  path: string;
  title: string;
  description: string;
  publishedAt: string;
  faqs: PageFaq[];
  references: string[];
  about?: string;
  aboutType?: "MedicalCondition" | "MedicalProcedure";
}): object {
  const url = abs(opts.path);
  return graph(
    webpageNode({
      url,
      name: opts.title,
      description: opts.description,
      type: "MedicalWebPage",
      extra: {
        about: { "@type": opts.aboutType ?? "MedicalCondition", name: opts.about ?? "Haemorrhoids (piles)" },
        author: { "@id": IDS.doctor },
        reviewedBy: { "@id": IDS.doctor },
        datePublished: opts.publishedAt,
        dateModified: opts.publishedAt,
        lastReviewed: opts.publishedAt,
        ...(opts.references.length ? { citation: opts.references } : {}),
      },
    }),
    faqNode(url, opts.faqs),
    breadcrumbNode(url, [
      { name: "Home", url: abs("/") },
      { name: "Answers", url: abs("/answers") },
      { name: opts.title },
    ]),
  );
}
