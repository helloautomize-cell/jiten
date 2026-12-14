export type AnswerArticle = {
  slug: string;
  title: string;
  h1: string;
  description: string;
  cardText: string;
  publishedAt: string;
  category: string;
  icon: string;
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
    publishedAt: "2026-12-05",
    category: "Piles",
    icon: "a-diet",
  },
];

export const answersHub = {
  path: "/answers",
  title: "Answer pages",
  description: "Plain-language answers about piles surgery, cost, symptoms, laser treatment, recovery and home care, medically reviewed by Dr. Jiten Chowdhry.",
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
