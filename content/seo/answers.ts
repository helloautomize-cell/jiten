export type AnswerArticle = {
  slug: string;
  title: string;
  h1: string;
  description: string;
  cardText: string;
  publishedAt: string;
  category: string;
  icon: string;
  schemaAbout?: string;
  related?: string[];
};

export const answerArticles: AnswerArticle[] = [
  {
    slug: "piles-surgery-needed",
    title: "Do all piles need surgery?",
    h1: "Do All Piles Need Surgery?",
    description: "Most grade 1 and 2 piles settle without surgery. Learn which piles need an operation, which do not, and when examination is important.",
    cardText: "Which grades can settle with medicines or banding, and when surgery becomes the sensible choice.",
    publishedAt: "2026-12-01",
    category: "Piles",
    icon: "a-decision",
  },
  {
    slug: "piles-surgery-cost-mumbai",
    title: "Piles surgery cost in Mumbai",
    h1: "How Much Does Piles Surgery Cost in Mumbai?",
    description: "Piles surgery in Mumbai can range widely. See approximate prices, what changes the bill, insurance questions and how to compare estimates.",
    cardText: "Approximate Mumbai price ranges, what hospitals include, and how to compare two quotes properly.",
    publishedAt: "2026-12-02",
    category: "Piles",
    icon: "a-cost",
  },
  {
    slug: "piles-symptoms-bleeding",
    title: "Piles symptoms and serious bleeding",
    h1: "What Are the Symptoms of Piles, and When Is Rectal Bleeding Serious?",
    description: "Learn the usual symptoms of piles, what bleeding from piles looks like, and the warning signs that need urgent medical examination.",
    cardText: "The usual pattern of piles, how bleeding differs from serious causes, and when not to wait.",
    publishedAt: "2026-12-03",
    category: "Piles",
    icon: "a-symptoms",
  },
  {
    slug: "laser-vs-conventional-piles-surgery",
    title: "Laser vs conventional piles surgery",
    h1: "Is Laser Surgery for Piles Better Than Conventional Surgery?",
    description: "Compare laser and conventional piles surgery by pain, recovery, recurrence, cost and suitability, with the limits of each approach explained.",
    cardText: "A plain comparison of pain, recovery, recurrence, cost and which piles suit each technique.",
    publishedAt: "2026-12-04",
    category: "Piles",
    icon: "a-compare",
  },
  {
    slug: "piles-surgery-recovery-time",
    title: "Recovery after piles surgery",
    h1: "How Long Is the Recovery After Piles Surgery?",
    description: "See the usual day-by-day recovery after piles surgery, including pain, first stool, work, travel, diet and warning signs to report.",
    cardText: "What the first days and weeks usually feel like, when work is possible, and what should prompt a call.",
    publishedAt: "2026-12-05",
    category: "Piles",
    icon: "a-recovery",
  },
  {
    slug: "piles-diet-home-care",
    title: "Piles diet and home care",
    h1: "Can Piles Be Treated at Home? Diet and Habits That Help",
    description: "Learn which foods, fibre, water, sitz baths and toilet habits help piles, what makes them worse, and when home care is not enough.",
    cardText: "Fibre, Indian food choices, sitz baths, toilet habits and the point at which home care stops being enough.",
    publishedAt: "2026-12-07",
    category: "Piles",
    icon: "a-diet",
  },
  {
    slug: "painless-piles-surgery-meaning",
    title: "What painless piles surgery means",
    h1: "Is Painless Piles Surgery Really Painless?",
    description: "Painless piles surgery explained: what the term means, which techniques hurt less, how pain is controlled and what to ask before surgery.",
    cardText: "What painless really means, which techniques reduce pain, and the questions to ask before choosing surgery.",
    publishedAt: "2026-12-08",
    category: "Piles",
    icon: "a-painless",
    schemaAbout: "Haemorrhoids (piles)",
  },
  {
    slug: "piles-fissure-fistula-difference",
    title: "Piles, fissure or fistula difference",
    h1: "Piles, Fissure or Fistula: How Do I Tell the Difference?",
    description: "Compare pain, bleeding, swelling and discharge in piles, fissure and fistula, and learn how a surgeon confirms the diagnosis.",
    cardText: "How bleeding, pain, lumps and discharge differ, and why examination matters when symptoms overlap.",
    publishedAt: "2026-12-09",
    category: "Fissure and fistula",
    icon: "a-compare",
    schemaAbout: "Haemorrhoids, anal fissure and anal fistula",
  },
  {
    slug: "anal-fissure-treatment",
    title: "Anal fissure treatment",
    h1: "How Is an Anal Fissure Treated, and Does It Need Surgery?",
    description: "Learn how acute and chronic anal fissures are treated, when surgery is needed, what sphincterotomy involves and how to prevent recurrence.",
    cardText: "How acute fissures heal, when chronic fissures need surgery, and what prevents recurrence.",
    publishedAt: "2026-12-10",
    category: "Fissure",
    icon: "a-fissure-care",
    schemaAbout: "Anal fissure",
  },
  {
    slug: "laser-surgery-anal-fistula",
    title: "Laser surgery for anal fistula",
    h1: "Can an Anal Fistula Be Treated with Laser Surgery?",
    description: "Laser fistula surgery explained: how it works, which fistulas suit it, success rates, risks, MRI mapping and recovery after treatment.",
    cardText: "How laser closure works, which fistulas suit it, and what success and recovery realistically look like.",
    publishedAt: "2026-12-11",
    category: "Fistula",
    icon: "a-fistula-laser",
    schemaAbout: "Anal fistula",
  },
  {
    slug: "fistula-surgery-cost-mumbai",
    title: "Fistula surgery cost in Mumbai",
    h1: "How Much Does Fistula Surgery Cost in Mumbai?",
    description: "Fistula surgery cost in Mumbai usually ranges from about ₹30,000 to ₹1,50,000. See what changes the price, what MRI adds and how to compare quotes.",
    cardText: "Approximate Mumbai price ranges by operation, what an MRI adds, and why staged surgery changes the bill.",
    publishedAt: "2026-12-14",
    category: "Fistula",
    icon: "a-fistula-cost",
    schemaAbout: "Anal fistula",
    related: ["laser-surgery-anal-fistula", "piles-fissure-fistula-difference", "pilonidal-sinus-recurrence"],
  },
  {
    slug: "pilonidal-sinus-surgery-needed",
    title: "Does pilonidal sinus need surgery?",
    h1: "Does Pilonidal Sinus Always Need Surgery?",
    description: "Does a pilonidal sinus always need surgery? Learn when drainage, hygiene or minimal treatment is enough, and when an operation is advised in Mumbai.",
    cardText: "When hygiene and hair control are enough, when an abscess needs drainage, and when surgery is advised.",
    publishedAt: "2026-12-16",
    category: "Pilonidal sinus",
    icon: "t-pilonidal",
    schemaAbout: "Pilonidal sinus",
    related: ["pilonidal-sinus-recurrence", "fistula-surgery-cost-mumbai", "anal-fissure-treatment"],
  },
  {
    slug: "pilonidal-sinus-recurrence",
    title: "Can a pilonidal sinus come back?",
    h1: "Can a Pilonidal Sinus Come Back After Treatment?",
    description: "Can a pilonidal sinus come back after treatment? See recurrence rates by operation, what raises the risk and how to prevent a return in Mumbai.",
    cardText: "How recurrence differs by operation, what raises the risk, and the habits that help prevent a return.",
    publishedAt: "2026-12-18",
    category: "Pilonidal sinus",
    icon: "a-pilonidal-return",
    schemaAbout: "Pilonidal sinus",
    related: ["pilonidal-sinus-surgery-needed", "laser-surgery-anal-fistula", "fistula-surgery-cost-mumbai"],
  },
  {
    slug: "hernia-surgery-needed",
    title: "Does every hernia need surgery?",
    h1: "Does Every Hernia Need Surgery?",
    description: "Does every hernia need surgery? Learn which groin and navel hernias can be watched, which need repair, and which signs mean an emergency in Mumbai.",
    cardText: "Which hernias can be watched safely, which need repair, and the signs that mean emergency care.",
    publishedAt: "2026-12-20",
    category: "Hernia",
    icon: "t-hernia",
    schemaAbout: "Hernia",
    related: ["hernia-symptoms-diagnosis", "pilonidal-sinus-surgery-needed", "piles-surgery-needed"],
  },
  {
    slug: "hernia-symptoms-diagnosis",
    title: "Hernia symptoms and diagnosis",
    h1: "What Are the Symptoms of a Hernia, and How Is It Diagnosed?",
    description: "Learn the common hernia symptoms, how groin and navel hernias are diagnosed, which tests help and which signs mean an emergency, with advice from Mumbai.",
    cardText: "The usual signs of a hernia, the common types, how it is diagnosed, and what else can look like one.",
    publishedAt: "2026-12-22",
    category: "Hernia",
    icon: "a-hernia-check",
    schemaAbout: "Hernia",
    related: ["hernia-surgery-needed", "pilonidal-sinus-surgery-needed", "piles-symptoms-bleeding"],
  },
];

export const answersHub = {
  path: "/answers",
  title: "Answer pages",
  description: "Plain-language answers about piles, fissure, fistula, pilonidal sinus and hernia: symptoms, surgery, cost and recovery, reviewed by Dr. Jiten Chowdhry.",
};

export function answerBySlug(slug: string): AnswerArticle | undefined {
  return answerArticles.find((article) => article.slug === slug);
}

export function answerPath(slug: string): string {
  return `/answers/${slug}`;
}

export function formatAnswerDate(date: string): string {
  const [year, month, day] = date.split("-").map(Number);
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return `${day} ${months[month - 1]} ${year}`;
}
