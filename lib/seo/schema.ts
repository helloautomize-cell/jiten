import { doctorFacts, site } from "../site-config";
import { abs, SITE_URL } from "./url";
import { treatmentBySlug, treatments } from "@/content/seo/treatments";
import { clinicsFaqs, firstVisitFaqs } from "@/content/seo/faqs";
import { coreMeta, coreTitle } from "@/content/seo/core-meta";
import { answerArticles, answerPath } from "@/content/seo/answers";
import { homeFaqs } from "@/content/seo/home";
import { videos } from "@/content/seo/videos";
import type { PageFaq } from "@/content/seo/faqs";

export const IDS = {
  website: `${SITE_URL}/#website`,
  practice: `${SITE_URL}/#practice`,
  doctor: `${SITE_URL}/#dr-jiten-chowdhry`,
  clinicBhandup: `${SITE_URL}/#clinic-bhandup`,
  clinicMulund: `${SITE_URL}/#clinic-mulund`,
  clinicGhatkopar: `${SITE_URL}/#clinic-ghatkopar`,
} as const;

const PORTRAIT = abs(site.doctor.image);
const LOGO = abs("/icons/icon-512.png");

const ref = (id: string) => ({ "@id": id });

export function graph(...nodes: (object | null | undefined | false)[]): object {
  return {
    "@context": "https://schema.org",
    "@graph": nodes.filter(Boolean),
  };
}

const AREA_SERVED = site.areasServed.map((name) => ({ "@type": "Place", name }));

const portraitNode = {
  "@type": "ImageObject",
  "@id": `${SITE_URL}/#doctor-photo`,
  url: PORTRAIT,
  contentUrl: PORTRAIT,
  width: site.doctor.imageWidth,
  height: site.doctor.imageHeight,
  caption: `${site.doctor.name}, ${site.doctor.jobTitle}`,
};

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
    description: "Healing Touch clinics of Dr. Jiten Chowdhry in Bhandup, Mulund and Ghatkopar, Mumbai.",
    telephone: site.phone,
    email: site.email,
    medicalSpecialty: site.doctor.medicalSpecialties,
    areaServed: AREA_SERVED,
    founder: ref(IDS.doctor),
    subOrganization: [ref(IDS.clinicBhandup), ref(IDS.clinicMulund), ref(IDS.clinicGhatkopar)],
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
    description: `${c.name}, ${c.area}. ${site.doctor.name} consults here, ${c.hoursText}.`,
    url: `${abs("/clinics")}#c-${c.id}`,
    telephone: site.phone,
    medicalSpecialty: site.doctor.medicalSpecialties,
    areaServed: AREA_SERVED,
    parentOrganization: ref(IDS.practice),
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
    ...("amenities" in c && c.amenities
      ? {
          amenityFeature: c.amenities.map((a) => ({
            "@type": "LocationFeatureSpecification",
            name: a,
            value: true,
          })),
        }
      : {}),
  }));
}

const IMS_BHU = { "@type": "CollegeOrUniversity", name: site.doctor.degreeCollege };
const COUNCIL = { "@type": "Organization", name: site.doctor.registrationCouncil };
const credential = (credentialCategory: string, name: string, recognizedBy?: object) => ({
  "@type": "EducationalOccupationalCredential",
  credentialCategory,
  name,
  ...(recognizedBy ? { recognizedBy } : {}),
});

/** One record for the doctor, typed as the person and as the physician listing. */
export function doctorNode(): object {
  const d = site.doctor;
  return {
    "@type": ["Person", "Physician"],
    "@id": IDS.doctor,
    name: d.name,
    honorificPrefix: "Dr.",
    honorificSuffix: d.qualifications,
    jobTitle: d.jobTitle,
    description: doctorFacts()[0],
    image: portraitNode,
    url: abs(d.profilePath),
    telephone: site.phone,
    email: site.email,
    address: site.clinics.map(clinicAddress),
    areaServed: AREA_SERVED,
    medicalSpecialty: d.medicalSpecialties,
    identifier: {
      "@type": "PropertyValue",
      propertyID: `${d.registrationCouncil} registration number`,
      value: d.regNo,
    },
    knowsAbout: d.topics,
    knowsLanguage: d.languages,
    alumniOf: IMS_BHU,
    hasCredential: [
      credential("degree", "MS (General Surgery)", IMS_BHU),
      credential("degree", "MBBS", IMS_BHU),
      credential("Medical registration", `Reg. no. ${d.regNo}`, COUNCIL),
      ...d.fellowships.map((f) => credential(f.short === "DLS" ? "diploma" : "fellowship", `${f.short}: ${f.name}`)),
    ],
    memberOf: d.memberships.map((name) => ({ "@type": "Organization", name })),
    award: d.awards.map((a) => `${a.name}, ${a.by}, ${a.year}`),
    worksFor: ref(IDS.practice),
    workLocation: [ref(IDS.clinicBhandup), ref(IDS.clinicMulund), ref(IDS.clinicGhatkopar)],
    hospitalAffiliation: [ref(IDS.clinicBhandup), ref(IDS.clinicMulund)],
    ...(site.profiles.practo ? { sameAs: [site.profiles.practo] } : {}),
  };
}

export function siteWideGraph(): object {
  return graph(websiteNode(), practiceNode(), doctorNode(), ...clinicNodes());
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
  const about = treatmentTypeNode(entry);
  const medicalPage = {
    "@type": "MedicalWebPage",
    "@id": `${url}#webpage`,
    url,
    name: coreTitle(entry.path),
    headline: entry.aboutName,
    description: coreMeta[entry.path].description,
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
      name: coreTitle("/"),
      description: coreMeta["/"].description,
      extra: {
        about: ref(IDS.practice),
        primaryImageOfPage: ref(`${SITE_URL}/#doctor-photo`),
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
    faqNode(url, homeFaqs),
  );
}

export function treatmentsHubGraph(): object {
  return collectionGraph({
    path: "/treatments",
    name: coreTitle("/treatments"),
    description: coreMeta["/treatments"].description,
    items: treatmentItems(),
    crumb: "Treatments",
  });
}

export function guidesHubGraph(): object {
  return collectionGraph({
    path: "/guides",
    name: coreTitle("/guides"),
    description: coreMeta["/guides"].description,
    items: answerArticles.map((a) => ({ name: a.title, url: abs(answerPath(a.slug)) })),
    crumb: "Patient guides",
  });
}

export function clinicsGraph(): object {
  return faqWebpageGraph({
    path: "/clinics",
    name: coreTitle("/clinics"),
    description: coreMeta["/clinics"].description,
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
    name: coreTitle("/first-visit"),
    description: coreMeta["/first-visit"].description,
    faqs: firstVisitFaqs,
    crumb: "Your first visit",
  });
}

function videoNodes(): object[] {
  return videos.flatMap((v) =>
    v.uploadDate
      ? [{
          "@type": "VideoObject",
          "@id": `${abs("/doctor")}#video-${v.id}`,
          name: v.title,
          description: v.description,
          thumbnailUrl: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`,
          uploadDate: v.uploadDate,
          duration: v.duration,
          url: `https://www.youtube.com/watch?v=${v.id}`,
          embedUrl: `https://www.youtube.com/embed/${v.id}`,
          about: ref(IDS.doctor),
        }]
      : [],
  );
}

export function profileGraph(): object {
  const url = abs("/doctor");
  return graph(
    webpageNode({
      url,
      name: coreTitle("/doctor"),
      type: "ProfilePage",
      description: coreMeta["/doctor"].description,
      extra: {
        mainEntity: ref(IDS.doctor),
        about: ref(IDS.doctor),
        primaryImageOfPage: ref(`${SITE_URL}/#doctor-photo`),
      },
    }),
    ...videoNodes(),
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
  updatedAt?: string;
  reviewedOn?: string;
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
        publisher: ref(IDS.practice),
        author: { "@id": IDS.doctor },
        reviewedBy: { "@id": IDS.doctor },
        datePublished: opts.publishedAt,
        dateModified: opts.updatedAt ?? opts.publishedAt,
        ...(opts.reviewedOn ? { lastReviewed: opts.reviewedOn } : {}),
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
