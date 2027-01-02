/* Single source of truth for practice facts. */
const fallbackUrl = "https://www.drjitenchowdhry.com";
const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");

export const site = {
  url: envUrl ?? fallbackUrl,
  name: "Dr. Jiten Chowdhry",
  brand: "Healing Touch clinics",
  doctor: {
    name: "Dr. Jiten Chowdhry",
    qualifications: "MBBS, MS (General Surgery), FMAS, FICS (USA)",
    jobTitle: "General, laparoscopic and laser proctology surgeon",
    registration: "Maharashtra Medical Council Reg. no. 31744", // client-confirmed correct 2026-12-11
    registrationCouncil: "Maharashtra Medical Council",
    regNo: "31744",
    profilePath: "/doctor",
    image: "/img/dr-jiten-chowdhry-general-laser-surgeon-mumbai.webp",
    imageAlt: "Dr. Jiten Chowdhry, general and laser surgeon in Mumbai",
    imageWidth: 1200,
    imageHeight: 1200,
    medicalSpecialties: ["Surgical", "Gastroenterologic"],
    experienceYears: 28, // specialist years, confirmed: Practo "28 years as specialist" + own site
    msYear: 1998, // confirmed: own site + directory bios
    pmtRank: 7, // confirmed: own site, all-India 7th rank in PMT
    iscpRole: "Treasurer", // confirmed: ISCP office-bearers + WorldCon'27 leadership pages
    iscpPastRole: "Vice President", // held through ~2024 to 2026 per society records
    trainingHospitals: ["Tata Memorial Hospital", "KEM Hospital", "Sion Hospital"], // confirmed: own site
    degreeCollege: "Institute of Medical Sciences, Banaras Hindu University",
    fellowships: [
      { short: "FMAS", name: "Fellowship in Minimal Access Surgery", year: "2013" },
      { short: "FAIS", name: "Fellow of the Association of Surgeons of India" },
      { short: "FICS (USA)", name: "Fellow of the International College of Surgeons" },
      { short: "FIAGES", name: "Fellow of the Indian Association of Gastrointestinal Endo Surgeons" },
      { short: "FALS (Hernia)", name: "Fellowship in Advanced Laparoscopic Surgery, Hernia" },
      { short: "FISCP", name: "Fellow of the International Society of Coloproctology" },
      { short: "EFIAGES", name: "Endoscopic Fellowship of the Indian Association of Gastrointestinal Endo Surgeons" },
      { short: "DLS", name: "Diploma in Laparoscopic Surgery" },
    ], // confirmed: own site
    memberships: [
      "Association of Surgeons of India",
      "Association of Minimal Access Surgeons of India",
      "Association of Colon and Rectal Surgeons of India",
      "International College of Surgeons",
      "Society of Abdominal Wall Reconstruction",
      "Association of Medical Consultants, Mumbai",
    ], // as shown on the doctor page
    awards: [
      { name: "Mumbai Trendsetters", by: "The Times Group", year: "2020" },
      { name: "Iconic Centre for Proctology", by: "Mid-day", year: "2020" },
      { name: "Certificate of excellence", by: "International Healthcare Awards", year: "2013" },
    ], // as shown on the doctor page. A 2016 Times Group award is client-confirmed but not shown on the site yet.
    talks: [
      "Banaras Hindu University (Varanasi)",
      "the Godrej Memorial Hospital CME (Mumbai)",
      "ACRSICON 2018 (Kolkata)",
      "ISCP 2023 (Jabalpur)",
      "Proctocure 2024 (Jaipur)",
      "WORLDCON 2025 (Kochi)",
    ], // as shown on the doctor page
    languages: ["English", "Hindi", "Marathi"], // client-approved 2026-12-11
    topics: [
      "piles",
      "anal fissure",
      "anal fistula",
      "pilonidal sinus",
      "hernia",
      "gallstones",
      "appendicitis",
      "varicose veins",
      "diabetic foot",
      "endoscopy",
      "circumcision",
    ],
  },
  phone: "+91 70219 47836", // confirmed: published on his own pilesclinicmumbai.in as his clinic contact
  tel: "tel:+917021947836",
  whatsapp: "917021947836", // confirmed booking number
  email: "chowdhryjiten@gmail.com",
  mailto: "mailto:chowdhryjiten@gmail.com",
  profiles: {
    googleBusinessBhandup: "",
    googleBusinessMulund: "https://www.google.com/maps/place/Arogyam+Healing+Touch+-+Piles,+Hernia,+Varicose+Veins,+Fissure+%26+Fistula,+Doctor,+Treatment,+Hospital+in+Mulund+West/@19.1751066,72.9535539,17z/data=!4m8!3m7!1s0x43bbdb4e7ebd5cd:0x57c638bc17de1d29!8m2!3d19.1751066!4d72.9535539!16s%2Fg%2F11kpw0_vyg",
    googleBusinessGhatkopar: "https://maps.app.goo.gl/aafhnw2H2L4FtoGM6",
    practo: "https://www.practo.com/mumbai/doctor/dr-jiten-chowdhry-general-surgeon-1",
    linkedin: "",
    youtubeChannel: "",
    instagram: "",
    facebook: "",
  },
  areasServed: ["Bhandup", "Mulund", "Ghatkopar", "Mumbai"],
  clinics: [
    {
      id: "bhandup",
      name: "Ruby Hospital",
      area: "Bhandup West",
      address: "Arunodaya Tower, Jangal Mangal Road, Bhandup West, Mumbai 400078",
      landmark: "1st floor, Kokan Nagar",
      streetAddress: "Arunodaya Tower, Jangal Mangal Road, Bhandup West",
      city: "Mumbai",
      region: "Maharashtra",
      postalCode: "400078",
      country: "IN",
      kind: "hospital",
      relationship: "owner-director", // confirmed: own site "Owner & Director at Ruby Hospital"
      hours: "Mon to Fri, 4 to 6 pm",
      hoursText: "Monday to Friday, 4 pm to 6 pm",
      hoursConfirmed: true, // client-confirmed 2026-12-11
      hoursSpec: { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "16:00", closes: "18:00" },
      geo: { lat: 19.145736, lng: 72.928893 }, // confirmed: client-provided GBP embed 2026-12-11
      directionsUrl: "https://www.google.com/maps/search/?api=1&query=Arunodaya+Tower%2C+Jangal+Mangal+Road%2C+Bhandup+West%2C+Mumbai+400078",
      googleBusinessProfile: "https://www.google.com/maps?cid=9857473736436903244", // confirmed: client-provided embed, cid 0x88ccc822db106d4c
      services: ["consultation", "in-clinic procedures", "day-care surgery", "endoscopy"], // client: all at all 3 places, 2026-12-11
      servicesConfirmed: true,
      amenities: ["Female chaperone on request", "Insurance help", "English, Hindi and Marathi spoken"], // client-approved 2026-12-11
    },
    {
      id: "mulund",
      name: "Sigma Hospital",
      area: "Mulund West",
      address: "Shankar Smruti Building, MG Road, Mulund West, Mumbai 400080",
      landmark: "2nd floor, opposite Bank of Baroda",
      streetAddress: "Shankar Smruti Building, MG Road, Mulund West",
      city: "Mumbai",
      region: "Maharashtra",
      postalCode: "400080",
      country: "IN",
      kind: "hospital",
      relationship: "owner-director", // confirmed: own site "Owner & Director at ... Sigma Hospital"
      hours: "Mon to Fri, 12 to 2 pm",
      hoursText: "Monday to Friday, 12 noon to 2 pm",
      hoursConfirmed: true, // client approved current values 2026-12-11; doctor preview before launch
      hoursSpec: { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "12:00", closes: "14:00" },
      geo: { lat: 19.1751066, lng: 72.9535539 }, // confirmed: coordinates embedded in the GBP link on his own site
      directionsUrl: "https://www.google.com/maps/search/?api=1&query=Sigma+Hospital+Shankar+Smruti+Building%2C+M.+G.+Road%2C+Mulund+West%2C+Mumbai+400080",
      googleBusinessProfile: "https://www.google.com/maps/place/Arogyam+Healing+Touch+-+Piles,+Hernia,+Varicose+Veins,+Fissure+%26+Fistula,+Doctor,+Treatment,+Hospital+in+Mulund+West/@19.1751066,72.9535539,17z/data=!4m8!3m7!1s0x43bbdb4e7ebd5cd:0x57c638bc17de1d29!8m2!3d19.1751066!4d72.9535539!16s%2Fg%2F11kpw0_vyg",
      services: ["consultation", "in-clinic procedures", "day-care surgery", "endoscopy"], // client: all at all 3 places, 2026-12-11
      servicesConfirmed: true,
      amenities: ["Female chaperone on request", "Insurance help", "English, Hindi and Marathi spoken"], // client-approved 2026-12-11
    },
    {
      id: "ghatkopar",
      name: "Healing Touch Clinic",
      area: "Ghatkopar",
      address: "Shop 9A, Bhaveshwar Plaza, LBS Marg, Ghatkopar West, Mumbai 400086",
      landmark: "near Nidan Imaging",
      streetAddress: "Shop 9A, Bhaveshwar Plaza, LBS Marg, Ghatkopar West",
      city: "Mumbai",
      region: "Maharashtra",
      postalCode: "400086",
      country: "IN",
      kind: "clinic",
      relationship: "own-clinic", // confirmed: Arogyam Healing Touch is his own clinic brand
      founded: "1994", // client-confirmed 2026-12-11
      hours: "Tue to Fri, 6 to 8 pm",
      hoursText: "Tuesday to Friday, 6 pm to 8 pm",
      hoursConfirmed: true, // client approved current values 2026-12-11; doctor preview before launch
      hoursSpec: { days: ["Tuesday", "Wednesday", "Thursday", "Friday"], opens: "18:00", closes: "20:00" },
      geo: null,
      directionsUrl: "https://www.google.com/maps/search/?api=1&query=Healing+Touch+clinic+Bhaveshwar+Plaza%2C+LBS+Marg%2C+Ghatkopar%2C+Mumbai+400086",
      googleBusinessProfile: "https://maps.app.goo.gl/aafhnw2H2L4FtoGM6", // confirmed: published in directory listings for this clinic
      services: ["consultation", "in-clinic procedures", "day-care surgery", "endoscopy"], // client: all at all 3 places, 2026-12-11
      servicesConfirmed: true,
      amenities: ["Female chaperone on request", "Insurance help", "English, Hindi and Marathi spoken"], // client-approved 2026-12-11
    },
  ],
  credit: { label: "Powered by Automize Media Labs", href: "https://www.automizemedialabs.com/" },
} as const;

export function whatsappUrl(topic: string) {
  const text = `Hello Dr. Chowdhry's clinic, I would like to ask about ${topic}.`;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

const list = (items: readonly string[]) =>
  items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

/* Plain sentences about the doctor. The doctor page, schema and llms files all use these. */
export function doctorFacts(): string[] {
  const d = site.doctor;
  return [
    `${d.name} is a general, laparoscopic and laser proctology surgeon in Mumbai with ${d.experienceYears} years of experience.`,
    `He studied MBBS and MS (General Surgery) at the ${d.degreeCollege}. He completed his MS in ${d.msYear}.`,
    `He is registered with the ${d.registrationCouncil}, Reg. no. ${d.regNo}.`,
    `He trained at ${list(d.trainingHospitals)} in Mumbai.`,
    `He is owner and director of Ruby Hospital in Bhandup West and Sigma Hospital in Mulund West. He also consults at his Healing Touch Clinic in Ghatkopar.`,
    `He is ${d.iscpRole} of the International Society of Coloproctology and was earlier its ${d.iscpPastRole}.`,
    `His fellowships and diplomas are ${list(d.fellowships.map((f) => `${f.short} (${f.name}${"year" in f ? `, ${f.year}` : ""})`))}.`,
    `He is a member of the ${list(d.memberships)}.`,
    `His awards are ${list(d.awards.map((a) => `${a.name} (${a.by}, ${a.year})`))}.`,
    `He has spoken at ${list(d.talks)}.`,
    `He wrote the Health corner column on gallstones in the Maharashtra Times in August 2011.`,
    `He speaks ${list(d.languages)}.`,
  ];
}

export type Site = typeof site;
