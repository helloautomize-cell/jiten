/* Title and meta description for every core page. Titles get " | Dr. Jiten Chowdhry" added unless absolute. */
export type CoreMeta = { title: string; absolute?: boolean; description: string };

export const coreMeta: Record<string, CoreMeta> = {
  "/": {
    title: "Dr. Jiten Chowdhry | General and laser surgeon in Mumbai",
    absolute: true,
    description: "Dr. Jiten Chowdhry is a general, laparoscopic and laser surgeon in Mumbai with 28 years of experience. Visit him in Bhandup, Mulund or Ghatkopar.",
  },
  "/doctor": {
    title: "Dr. Jiten Chowdhry, MS | Piles and hernia surgeon, Mumbai",
    absolute: true,
    description: "Dr. Jiten Chowdhry, MBBS and MS (General Surgery) from IMS-BHU, MMC Reg. no. 31744. Read about his training, fellowships, awards and his talks.",
  },
  "/treatments": {
    title: "All surgical treatments in Mumbai",
    description: "See the 11 conditions Dr. Jiten Chowdhry treats in Mumbai, from piles and hernia to gallstones and varicose veins, with first steps and recovery time.",
  },
  "/piles": {
    title: "Piles laser treatment in Mumbai",
    description: "Piles can bleed, itch or slip out. Learn the four grades, what helps at home, and how Dr. Jiten Chowdhry treats piles with laser or surgery in Mumbai.",
  },
  "/fissure": {
    title: "Anal fissure treatment in Mumbai",
    description: "Sharp pain when you pass stool may be a fissure. Learn what helps it heal, when ointment or surgery is needed, and how to see Dr. Chowdhry in Mumbai.",
  },
  "/fistula": {
    title: "Anal fistula treatment in Mumbai",
    description: "An anal fistula leaks pus and does not close on its own. Learn about fistulotomy, seton, LIFT and laser treatment with Dr. Jiten Chowdhry in Mumbai.",
  },
  "/pilonidal-sinus": {
    title: "Pilonidal sinus treatment in Mumbai",
    description: "Pain, swelling or pus near the tailbone may be a pilonidal sinus. Learn about drainage, laser and surgery with Dr. Jiten Chowdhry in Mumbai.",
  },
  "/hernia": {
    title: "Hernia repair surgery in Mumbai",
    description: "A hernia is a bulge that grows when you stand or cough. Learn when repair is advised, and how keyhole and open surgery work, with Dr. Chowdhry, Mumbai.",
  },
  "/gallstones": {
    title: "Gallstones treatment in Mumbai",
    description: "Pain under the right ribs after meals may be gallstones. Learn when to remove the gallbladder, how keyhole surgery works and how long recovery takes.",
  },
  "/appendicitis": {
    title: "Appendicitis treatment in Mumbai",
    description: "Pain that moves to the lower right of the tummy may be appendicitis. Learn the warning signs, the tests, keyhole surgery and how long recovery takes.",
  },
  "/varicose-veins": {
    title: "Varicose veins treatment in Mumbai",
    description: "Swollen, twisted leg veins can ache and change the skin. Learn about the Doppler scan, laser, foam and stockings with Dr. Jiten Chowdhry in Mumbai.",
  },
  "/diabetic-foot": {
    title: "Diabetic foot treatment in Mumbai",
    description: "A small foot wound can turn serious with diabetes. Learn daily foot checks, warning signs and how Dr. Jiten Chowdhry treats foot ulcers in Mumbai.",
  },
  "/endoscopy": {
    title: "Endoscopy and colonoscopy in Mumbai",
    description: "Endoscopy and colonoscopy find the cause of acidity, bleeding or bowel change. Learn how to prepare, what happens in the test and when you get results.",
  },
  "/circumcision": {
    title: "Adult circumcision surgery in Mumbai",
    description: "A tight, infected or scarred foreskin may need circumcision. Learn what to try first, how the day care surgery is done and how long healing takes.",
  },
  "/conditions": {
    title: "Condition finder for surgical symptoms",
    description: "Answer four short questions about your symptoms. See which conditions may match, and when you should not wait, before you meet Dr. Jiten Chowdhry.",
  },
  "/clinics": {
    title: "Bhandup, Mulund and Ghatkopar clinics",
    description: "See addresses, clinic hours and directions for Dr. Jiten Chowdhry in Bhandup West, Mulund West and Ghatkopar. Book your visit on WhatsApp or by phone.",
  },
  "/first-visit": {
    title: "Your first visit: what to expect",
    description: "Know what happens at your first visit to Dr. Jiten Chowdhry, from the talk and the examination to tests and your plan, and what to bring with you.",
  },
  "/guides": {
    title: "Patient guides on surgery and recovery",
    description: "Read our simple guides on piles, fissure, hernia, varicose veins, surgery and recovery. Each page is checked against current medical guidance.",
  },
  "/faq": {
    title: "Patient questions, answered plainly",
    description: "Real questions patients ask about piles, fissure, fistula, hernia, gallstones and more, answered in simple words and reviewed by Dr. Jiten Chowdhry.",
  },
  "/answers": {
    title: "Answers on piles, hernia and surgery",
    description: "Simple answers about piles, fistula, hernia, keyhole surgery, endoscopy, varicose veins, breast, thyroid and oral care, by Dr. Jiten Chowdhry.",
  },
  "/book": {
    title: "Book a surgeon appointment in Mumbai",
    description: "Choose a clinic in Bhandup, Mulund or Ghatkopar, say what the problem is and pick a day. Send the request on WhatsApp and the clinic confirms a time.",
  },
};

export function coreTitle(path: string): string {
  const entry = coreMeta[path];
  return entry.absolute ? entry.title : `${entry.title} | Dr. Jiten Chowdhry`;
}
