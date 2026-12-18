export type OgPage = {
  eyebrow: string;
  title: string;
  subtitle: string;
  alt: string;
};

export const ogPages: Record<string, OgPage> = {
  home: {
    eyebrow: "GENERAL · LAPAROSCOPIC · LASER PROCTOLOGY",
    title: "Dr. Jiten Chowdhry",
    subtitle: "General surgeon in Mumbai, consulting in Mulund, Bhandup and Ghatkopar",
    alt: "Dr. Jiten Chowdhry, general surgeon in Mumbai",
  },
  doctor: {
    eyebrow: "ABOUT THE SURGEON",
    title: "Dr. Jiten Chowdhry",
    subtitle: "MS General Surgery, IMS BHU · MMC Reg. no. 31744",
    alt: "About Dr. Jiten Chowdhry, surgeon in Mumbai",
  },
  treatments: {
    eyebrow: "PATIENT INFORMATION",
    title: "Treatments, explained plainly",
    subtitle: "Piles, fissure, fistula, hernia, gallstones and more",
    alt: "Treatments explained by Dr. Jiten Chowdhry",
  },
  piles: {
    eyebrow: "TREATMENT GUIDE",
    title: "Piles treatment in Mumbai",
    subtitle: "Causes, symptoms, treatment choices and recovery",
    alt: "Piles treatment in Mumbai with Dr. Jiten Chowdhry",
  },
  fissure: {
    eyebrow: "TREATMENT GUIDE",
    title: "Anal fissure treatment in Mumbai",
    subtitle: "Simple care, warning signs and treatment choices",
    alt: "Anal fissure treatment in Mumbai with Dr. Jiten Chowdhry",
  },
  fistula: {
    eyebrow: "TREATMENT GUIDE",
    title: "Anal fistula treatment in Mumbai",
    subtitle: "Assessment, treatment choices and recovery",
    alt: "Anal fistula treatment in Mumbai with Dr. Jiten Chowdhry",
  },
  "pilonidal-sinus": {
    eyebrow: "TREATMENT GUIDE",
    title: "Pilonidal sinus treatment in Mumbai",
    subtitle: "Symptoms, procedures and recovery",
    alt: "Pilonidal sinus treatment in Mumbai with Dr. Jiten Chowdhry",
  },
  hernia: {
    eyebrow: "TREATMENT GUIDE",
    title: "Hernia repair in Mumbai",
    subtitle: "When repair is advised and how surgery is planned",
    alt: "Hernia repair in Mumbai with Dr. Jiten Chowdhry",
  },
  gallstones: {
    eyebrow: "TREATMENT GUIDE",
    title: "Gallstones treatment in Mumbai",
    subtitle: "When gallbladder surgery is advised and what recovery involves",
    alt: "Gallstones treatment in Mumbai with Dr. Jiten Chowdhry",
  },
  appendicitis: {
    eyebrow: "TREATMENT GUIDE",
    title: "Appendicitis treatment in Mumbai",
    subtitle: "Warning signs, tests and appendix removal",
    alt: "Appendicitis treatment in Mumbai with Dr. Jiten Chowdhry",
  },
  "varicose-veins": {
    eyebrow: "TREATMENT GUIDE",
    title: "Varicose veins treatment in Mumbai",
    subtitle: "Assessment, treatment choices and recovery",
    alt: "Varicose veins treatment in Mumbai with Dr. Jiten Chowdhry",
  },
  "diabetic-foot": {
    eyebrow: "TREATMENT GUIDE",
    title: "Diabetic foot care in Mumbai",
    subtitle: "Warning signs, ulcer care and urgent review",
    alt: "Diabetic foot care in Mumbai with Dr. Jiten Chowdhry",
  },
  endoscopy: {
    eyebrow: "TREATMENT GUIDE",
    title: "Endoscopy and colonoscopy in Mumbai",
    subtitle: "Preparation, safety and what results mean",
    alt: "Endoscopy and colonoscopy in Mumbai with Dr. Jiten Chowdhry",
  },
  circumcision: {
    eyebrow: "TREATMENT GUIDE",
    title: "Adult circumcision in Mumbai",
    subtitle: "When it helps, how surgery is done and recovery",
    alt: "Adult circumcision in Mumbai with Dr. Jiten Chowdhry",
  },
  conditions: {
    eyebrow: "SYMPTOM GUIDE",
    title: "Condition finder",
    subtitle: "Answer four short questions and understand what may fit",
    alt: "Condition finder for surgical symptoms",
  },
  clinics: {
    eyebrow: "CONSULTATION LOCATIONS",
    title: "Clinics across Mumbai",
    subtitle: "Mulund · Bhandup · Ghatkopar",
    alt: "Dr. Jiten Chowdhry clinics in Mumbai",
  },
  "first-visit": {
    eyebrow: "PATIENT INFORMATION",
    title: "Your first visit",
    subtitle: "What happens from consultation to clear next steps",
    alt: "Your first visit with Dr. Jiten Chowdhry",
  },
  faq: {
    eyebrow: "PATIENT QUESTIONS",
    title: "Asked in the clinic, answered here",
    subtitle: "Real patient questions about piles, fissure, hernia and more, in plain language",
    alt: "Patient questions answered by Dr. Jiten Chowdhry",
  },
  guides: {
    eyebrow: "PATIENT INFORMATION",
    title: "Patient guides",
    subtitle: "Careful plain language reads, medically reviewed",
    alt: "Patient guides by Dr. Jiten Chowdhry",
  },
  answers: {
    eyebrow: "PATIENT ANSWERS",
    title: "Answer pages",
    subtitle: "Plain answers about piles, fissure, fistula, surgery, recovery and home care",
    alt: "Answer pages by Dr. Jiten Chowdhry",
  },
  "answers--piles-surgery-needed": {
    eyebrow: "PILES ANSWER",
    title: "Do all piles need surgery?",
    subtitle: "Which grades settle without an operation and when surgery is advised",
    alt: "Do all piles need surgery? Answer by Dr. Jiten Chowdhry",
  },
  "answers--piles-surgery-cost-mumbai": {
    eyebrow: "PILES ANSWER",
    title: "Piles surgery cost in Mumbai",
    subtitle: "Approximate price ranges, insurance questions and how to compare estimates",
    alt: "Piles surgery cost in Mumbai explained by Dr. Jiten Chowdhry",
  },
  "answers--piles-symptoms-bleeding": {
    eyebrow: "PILES ANSWER",
    title: "Piles symptoms and bleeding",
    subtitle: "Usual symptoms, serious warning signs and when bleeding needs examination",
    alt: "Piles symptoms and serious bleeding explained by Dr. Jiten Chowdhry",
  },
  "answers--laser-vs-conventional-piles-surgery": {
    eyebrow: "PILES ANSWER",
    title: "Laser vs conventional surgery",
    subtitle: "Pain, recovery, recurrence, cost and suitability compared plainly",
    alt: "Laser versus conventional piles surgery explained by Dr. Jiten Chowdhry",
  },
  "answers--piles-surgery-recovery-time": {
    eyebrow: "PILES ANSWER",
    title: "Recovery after piles surgery",
    subtitle: "A day-by-day guide to pain, first stool, work, travel and warning signs",
    alt: "Recovery after piles surgery explained by Dr. Jiten Chowdhry",
  },
  "answers--piles-diet-home-care": {
    eyebrow: "PILES ANSWER",
    title: "Piles diet and home care",
    subtitle: "Fibre, water, sitz baths and habits that help, plus when home care is not enough",
    alt: "Piles diet and home care explained by Dr. Jiten Chowdhry",
  },
  "answers--painless-piles-surgery-meaning": {
    eyebrow: "PILES ANSWER",
    title: "What painless piles surgery means",
    subtitle: "Which techniques hurt less, how pain is controlled and what to ask first",
    alt: "Painless piles surgery explained by Dr. Jiten Chowdhry",
  },
  "answers--piles-fissure-fistula-difference": {
    eyebrow: "ANORECTAL ANSWER",
    title: "Piles, fissure or fistula?",
    subtitle: "How pain, bleeding, swelling and discharge differ, and how diagnosis is confirmed",
    alt: "Difference between piles, fissure and fistula explained by Dr. Jiten Chowdhry",
  },
  "answers--anal-fissure-treatment": {
    eyebrow: "FISSURE ANSWER",
    title: "Anal fissure treatment",
    subtitle: "How fissures heal, when surgery is needed and how recurrence is prevented",
    alt: "Anal fissure treatment explained by Dr. Jiten Chowdhry",
  },
  "answers--laser-surgery-anal-fistula": {
    eyebrow: "FISTULA ANSWER",
    title: "Laser surgery for anal fistula",
    subtitle: "How laser closure works, who it suits and what recovery involves",
    alt: "Laser surgery for anal fistula explained by Dr. Jiten Chowdhry",
  },
  book: {
    eyebrow: "APPOINTMENTS",
    title: "Book an appointment",
    subtitle: "Choose a clinic and send your request on WhatsApp",
    alt: "Book an appointment with Dr. Jiten Chowdhry",
  },
  privacy: {
    eyebrow: "PRACTICE POLICY",
    title: "Privacy policy",
    subtitle: "How personal information is collected, used and protected",
    alt: "Privacy policy for Dr. Jiten Chowdhry's website",
  },
  terms: {
    eyebrow: "PRACTICE POLICY",
    title: "Terms of use",
    subtitle: "The rules for using this website",
    alt: "Terms of use for Dr. Jiten Chowdhry's website",
  },
  disclaimer: {
    eyebrow: "PRACTICE POLICY",
    title: "Medical disclaimer",
    subtitle: "What this website can and cannot do for you",
    alt: "Medical disclaimer for Dr. Jiten Chowdhry's website",
  },
  "editorial-policy": {
    eyebrow: "PRACTICE POLICY",
    title: "Editorial and medical review policy",
    subtitle: "How health content is written, checked and kept up to date",
    alt: "Editorial and medical review policy",
  },
  "patient-rights": {
    eyebrow: "PRACTICE POLICY",
    title: "Patient rights and responsibilities",
    subtitle: "What you can expect and how you can help us care for you",
    alt: "Patient rights and responsibilities",
  },
  "appointments-refunds": {
    eyebrow: "PRACTICE POLICY",
    title: "Appointments, cancellation and refunds",
    subtitle: "How booking, changing and cancelling a visit works",
    alt: "Appointments, cancellation and refunds policy",
  },
  accessibility: {
    eyebrow: "PRACTICE POLICY",
    title: "Accessibility statement",
    subtitle: "Making this website usable for everyone",
    alt: "Accessibility statement for Dr. Jiten Chowdhry's website",
  },
};
