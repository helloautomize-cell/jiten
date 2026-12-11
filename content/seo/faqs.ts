export type PageFaq = { q: string; a: string; confirmed: boolean };

export const clinicsFaqs: PageFaq[] = [
  { q: "Do I need an appointment?", a: "Yes, please book on WhatsApp or call first. This keeps waiting time short and makes sure Dr. Chowdhry is at that clinic on the day.", confirmed: true },
  { q: "Which clinic should I choose?", a: "Choose the one easiest for you to reach at a time that suits you. The consultation is the same at all three, and procedures as well as endoscopy are available at each location.", confirmed: true },
  { q: "Can I see him on a weekend?", a: "Regular hours are on weekdays. Ask on WhatsApp if you can only come on a weekend.", confirmed: true },
  { q: "Is there parking?", a: "Parking near each clinic is limited, especially in the evening. An auto from the station is often easier.", confirmed: true },
  { q: "What if it is an emergency?", a: "Do not wait for clinic hours. Call 108 or 112, or go to the nearest emergency department.", confirmed: true },
];

export const firstVisitFaqs: PageFaq[] = [
  { q: "How long does a first visit take?", a: "Usually 20 to 40 minutes in the room, plus a short wait. Allow about an hour in total.", confirmed: true },
  { q: "Will I need tests on the same day?", a: "Sometimes a quick in-clinic look with a proctoscope is enough. Scans, blood tests or a colonoscopy, if needed, are usually booked for another day.", confirmed: true },
  { q: "Can a woman doctor or nurse be present?", a: "A female staff member can be present as a chaperone for any examination. Just ask at the desk or in the room.", confirmed: true },
  { q: "I am on blood thinners. Should I stop them?", a: "No, keep taking all your medicines as usual and bring the details. Never stop a blood thinner without advice from the doctor who prescribed it.", confirmed: true },
  { q: "Can I come for a second opinion?", a: "Yes. Bring your earlier reports and the advice you were given. You will get an independent view and the reasons behind it.", confirmed: true },
];

export const bookingFaqs: PageFaq[] = [
  { q: "Is there a booking fee?", a: "No. Booking is free and there is no online payment on this website. The consultation fee is paid at the clinic.", confirmed: false },
  { q: "Can I book for a family member?", a: "Yes. Put their name in the message and say that you are booking for them.", confirmed: true },
  { q: "What should I write?", a: "Just your name, the clinic and what it is about in a few words. Please keep detailed medical history for the consultation.", confirmed: true },
  { q: "How do I change or cancel?", a: "Reply in the same WhatsApp chat or call the clinic. See appointments and refunds.", confirmed: true },
];
