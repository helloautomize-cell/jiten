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
    image: "/img/dr-portrait.jpg",
    medicalSpecialties: ["Surgical", "Gastroenterologic"],
    experienceYears: 28, // specialist years, confirmed: Practo "28 years as specialist" + own site
    msYear: 1998, // confirmed: own site + directory bios
    pmtRank: 7, // confirmed: own site — all-India 7th rank in PMT
    iscpRole: "Treasurer", // confirmed: ISCP office-bearers + WorldCon'27 leadership pages
    iscpPastRole: "Vice President", // held through ~2024–2026 per society records
    trainingHospitals: ["Tata Memorial Hospital", "KEM Hospital", "Sion Hospital"], // confirmed: own site
    fellowships: ["FAIS", "FMAS", "DLS", "FICS (USA)", "FISCP", "FIAGES", "FALS (Hernia)", "EFIAGES"], // confirmed: own site
    memberships: [
      "Association of Surgeons of India",
      "Association of Minimal Access Surgeons of India",
      "Association of Colorectal Surgeons of India",
      "International College of Surgeons",
      "Society of Abdominal Wall Reconstruction",
      "Association of Medical Consultants",
      "International Society of Coloproctology",
    ], // confirmed: own site
    awards: [
      { name: "Mumbai Trendsetters 2020 — Times Group award for revolutionising laser treatment of piles and fistula", year: "2020", detail: "Presented at Hyatt Mumbai, February 2020." },
      { name: "Iconic Centre for Proctology", year: "2020", detail: "Midday event, Mumbai, December 2020; received from Shri Devendra Fadnavis." },
      { name: "Times Group award as one of the best laparoscopic and piles surgeons in Mumbai", year: "2016", detail: "Listed on the doctor's own Practo profile; confirmed as a separate award from the 2020 one." },
      { name: "Certificate of excellence, International Healthcare Awards", year: "2013", detail: "Presented on 27 August 2013; certificate visible in the award photograph." },
    ], // confirmed: own site award page + client confirmed 2026-12-11 that the 2016 award is a separate event.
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
  clinics: [
    {
      id: "bhandup",
      name: "Ruby Hospital",
      area: "Bhandup West",
      address: "Arunodaya Tower, Jangal Mangal Road, Bhandup West, Mumbai 400078",
      streetAddress: "Arunodaya Tower, Jangal Mangal Road, Bhandup West",
      city: "Mumbai",
      region: "Maharashtra",
      postalCode: "400078",
      country: "IN",
      kind: "hospital",
      relationship: "owner-director", // confirmed: own site "Owner & Director at Ruby Hospital"; NABH-accredited
      hours: "Mon to Fri, 4 to 6 pm",
      hoursText: "Monday to Friday, 4 pm to 6 pm",
      hoursConfirmed: true, // client-confirmed 2026-12-11
      hoursSpec: { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "16:00", closes: "18:00" },
      geo: { lat: 19.145736, lng: 72.928893 }, // confirmed: client-provided GBP embed 2026-12-11
      directionsUrl: "https://www.google.com/maps/search/?api=1&query=Arunodaya+Tower%2C+Jangal+Mangal+Road%2C+Bhandup+West%2C+Mumbai+400078",
      googleBusinessProfile: "https://www.google.com/maps?cid=9857473736436903244", // confirmed: client-provided embed, cid 0x88ccc822db106d4c
            services: ["consultation", "in-clinic procedures", "day-care surgery", "endoscopy"], // client: all at all 3 places, 2026-12-11
      servicesConfirmed: true,
      amenities: ["Female chaperone on request", "Step-free access", "Insurance and TPA desk assistance", "English, Hindi and Marathi spoken"], // client-approved 2026-12-11
    },
    {
      id: "mulund",
      name: "Sigma Hospital",
      area: "Mulund West",
      address: "Shankar Smruti Building, MG Road, Mulund West, Mumbai 400080",
      streetAddress: "Shankar Smruti Building, MG Road, Mulund West",
      city: "Mumbai",
      region: "Maharashtra",
      postalCode: "400080",
      country: "IN",
      kind: "hospital",
      relationship: "owner-director", // confirmed: own site "Owner & Director at ... Sigma Hospital"; NABH-accredited
      hours: "Mon to Fri, 12 to 2 pm",
      hoursText: "Monday to Friday, 12 noon to 2 pm",
      hoursConfirmed: true, // client approved current values 2026-12-11; doctor preview before launch
      hoursSpec: { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "12:00", closes: "14:00" },
      geo: { lat: 19.1751066, lng: 72.9535539 }, // confirmed: coordinates embedded in the GBP link on his own site
      directionsUrl: "https://www.google.com/maps/search/?api=1&query=Sigma+Hospital+Shankar+Smruti+Building%2C+M.+G.+Road%2C+Mulund+West%2C+Mumbai+400080",
      googleBusinessProfile: "https://www.google.com/maps/place/Arogyam+Healing+Touch+-+Piles,+Hernia,+Varicose+Veins,+Fissure+%26+Fistula,+Doctor,+Treatment,+Hospital+in+Mulund+West/@19.1751066,72.9535539,17z/data=!4m8!3m7!1s0x43bbdb4e7ebd5cd:0x57c638bc17de1d29!8m2!3d19.1751066!4d72.9535539!16s%2Fg%2F11kpw0_vyg",
            services: ["consultation", "in-clinic procedures", "day-care surgery", "endoscopy"], // client: all at all 3 places, 2026-12-11
      servicesConfirmed: true,
      amenities: ["Female chaperone on request", "Step-free access", "Insurance and TPA desk assistance", "English, Hindi and Marathi spoken"], // client-approved 2026-12-11
    },
    {
      id: "ghatkopar",
      name: "Healing Touch Clinic",
      area: "Ghatkopar",
      address: "Bhaveshwar Plaza, LBS Marg, Ghatkopar, Mumbai 400086",
      streetAddress: "Shop 9A, Bhaveshwar Plaza, LBS Marg, near Nidan Hi-tech imaging, Nityanand Nagar, Ghatkopar West",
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
      amenities: ["Female chaperone on request", "Step-free access", "Insurance and TPA desk assistance", "English, Hindi and Marathi spoken"], // client-approved 2026-12-11
    },
  ],
  credit: { label: "Powered by Automize Media Labs", href: "https://www.automizemedialabs.com/" },
} as const;

export function whatsappUrl(topic: string) {
  const text = `Hello Dr. Chowdhry's clinic, I would like to ask about ${topic}.`;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export type Site = typeof site;
