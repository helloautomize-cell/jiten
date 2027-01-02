import { site, whatsappUrl } from "@/lib/site-config";
import type { PageFaq } from "./faqs";

/* Home page content that is sent in the first HTML and reused by the page script. */
type HomeService = {
  k: string; g: string; t: string; d: string;
  art?: string[];
  body?: [string, number[][], number, string];
};

export const homeFaqs: PageFaq[] = [
  { q: "Is laser surgery right for my piles?", a: "It depends on the size and type of piles, which can only be judged after an examination. Small piles often settle with diet and medicines. For larger piles, Dr. Chowdhry explains the laser and other options, what each involves, and how long recovery usually takes, so you can decide together.", confirmed: true },
  { q: "Will the examination be embarrassing?", a: "The examination is short and done in a private room behind a curtain. Dr. Chowdhry explains each step before he begins, and you can ask for a staff member of your choice to be present. Most patients say it was far easier than they feared.", confirmed: true },
  { q: "How soon can I go back to work?", a: "This depends on the procedure and on your work. After many day-care procedures people return to desk work within a few days, while heavy lifting needs longer. You get a personal estimate at your consultation, before you decide anything.", confirmed: true },
  { q: "Can a hernia go away without surgery?", a: "A hernia does not close on its own, though a small one that causes no trouble can sometimes be watched. A hernia that becomes painful, hard or will not go back in needs urgent care. Dr. Chowdhry will tell you which applies to you.", confirmed: true },
  { q: "Do you accept health insurance?", a: "Many insurance policies cover surgical procedures. The clinic team can explain the paperwork for your policy when you book. Consultation fees are shared at the time of booking.", confirmed: true },
  { q: "When should I go to an emergency department instead?", a: "Go to the nearest emergency department or call 108 or 112 for heavy bleeding, fainting, a hernia that is suddenly very painful and will not go back in, or high fever with severe pain near the anus.", confirmed: true },
];

const photos = [
  { src: "talk-worldcon-2025.webp", w: 1100, h: 825, title: "WORLDCON 2025, Kochi", text: "Talk on core surgical skills in haemorrhoid surgery, 10th World Congress of Coloproctology", tall: false },
  { src: "debate-worldcon-2025.webp", w: 1100, h: 825, title: "WORLDCON 2025, Kochi", text: "Debate on approaches to surgery for pilonidal sinus", tall: false },
  { src: "iscp-2023.webp", w: 825, h: 1100, title: "ISCP 2023, Jabalpur", text: "International Society of Coloproctology live operative workshop", tall: true },
  { src: "proctocure-2024.webp", w: 1100, h: 825, title: "Proctocure 2024, Jaipur", text: "Talk on repairing the surgical defect after pilonidal sinus excision", tall: false },
  { src: "award-times-2020.webp", w: 1100, h: 809, title: "Times Group, February 2020", text: "Recognised for work in laser treatment of piles and fistula", tall: false },
  { src: "award-midday-2020.webp", w: 1100, h: 712, title: "Mid-day, December 2020", text: "Award presented by Shri Devendra Fadnavis", tall: false },
  { src: "acrsicon-2018.webp", w: 825, h: 1100, title: "ACRSICON 2018, Kolkata", text: "41st national conference of the Association of Colon and Rectal Surgeons of India", tall: true },
  { src: "award-certificate.webp", w: 1100, h: 825, title: "International Health Care Award", text: "Award ceremony", tall: false },
];

export const homeServices: HomeService[] = [
 {k:'piles',g:'Anorectal',t:'Piles',d:'Swollen cushions inside the anal canal that may bleed or come out.',art:['100 285 400 250','xsPiles']},
 {k:'fissure',g:'Anorectal',t:'Fissure',d:'A small tear at the opening that makes passing stool painful.',art:['150 290 400 250','xsFissure']},
 {k:'fistula',g:'Anorectal',t:'Fistula and abscess',d:'A tunnel to the skin, usually after a pus-filled swelling.',art:['70 300 360 225','xsFistula']},
 {k:'pilonidal',g:'Anorectal',t:'Pilonidal sinus',d:'A painful swelling or discharge near the tailbone.',body:['20 175 160 100',[[100,252]],1,'<circle cx="100" cy="252" r="4" fill="#C8DD4F" stroke="#0A7A45" vector-effect="non-scaling-stroke" stroke-width="1.5"/><path vector-effect="non-scaling-stroke" d="M97 246 l-3 -6 M100 245 v-7 M103 246 l3 -6" stroke="#17262E" stroke-width="1.2"/>']},
 {k:'hernia',g:'Abdominal wall',t:'Hernia',d:'A bulge in the groin, navel or an old scar, from a weak spot in the muscle.',body:['20 150 160 100',[[80,234]],0,'<path vector-effect="non-scaling-stroke" d="M68 238 C68 222 92 222 92 238" fill="#C8DD4F" fill-opacity=".7" stroke="#0A7A45" stroke-width="2"/><path vector-effect="non-scaling-stroke" d="M80 212 v8 M76 216 l4 4 4 -4" stroke="#0A7A45" stroke-width="1.6" fill="none"/>']},
 {k:'gall',g:'Laparoscopic',t:'Gallbladder and appendix',d:'Keyhole surgery for gallstones and appendicitis.',body:['30 100 140 87.5',[[84,148]],0,'<ellipse cx="84" cy="149" rx="7" ry="9" fill="#C8DD4F" stroke="#0A7A45" vector-effect="non-scaling-stroke" stroke-width="2" transform="rotate(-20 84 149)"/><circle cx="82" cy="151" r="1.8" fill="#0F3B35"/><circle cx="86" cy="147" r="1.4" fill="#0F3B35"/><circle cx="85" cy="153" r="1.2" fill="#0F3B35"/>']},
 {k:'vein',g:'Veins',t:'Varicose veins',d:'Swollen, twisted leg veins that ache, itch or cause swelling.',body:['10 290 180 112.5',[[80,370],[120,390]],0,'<path vector-effect="non-scaling-stroke" d="M80 322 c-5 8 5 12 0 20 s5 12 0 20 s5 12 0 20 s5 10 0 18" stroke="#0A7A45" stroke-width="3" fill="none"/><path vector-effect="non-scaling-stroke" d="M120 340 c5 8 -5 12 0 20 s-5 12 0 20 s-5 12 0 20" stroke="#0A7A45" stroke-width="3" fill="none"/>']},
 {k:'scope',g:'Gut',t:'Endoscopy and colonoscopy',d:'A camera test to look inside the food pipe, stomach or large bowel.',body:['30 72 140 87.5',[[112,138]],0,'<path vector-effect="non-scaling-stroke" d="M100 50 C100 70 101 96 104 116 C107 128 114 134 116 140" stroke="#17262E" stroke-width="2.2" fill="none"/><circle cx="116" cy="141" r="3.5" fill="#C8DD4F" stroke="#0A7A45" vector-effect="non-scaling-stroke" stroke-width="1.5"/>']},
 {k:'foot',g:'Diabetes',t:'Diabetic foot care',d:'Wounds, infections and ulcers on the feet of people with diabetes.',body:['10 370 180 112.5',[[74,450]],0,'<ellipse cx="74" cy="451" rx="5" ry="3" fill="#C48C78" stroke="#0A7A45" vector-effect="non-scaling-stroke" stroke-width="1.5"/>']}];

const SERVICE_PATH: Record<string, string> = { piles: "piles", fissure: "fissure", fistula: "fistula", pilonidal: "pilonidal-sinus", hernia: "hernia", gall: "gallstones", vein: "varicose-veins", scope: "endoscopy", foot: "diabetic-foot" };

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const art = (s: HomeService): string => {if(s.art)return `<svg viewBox="${s.art[0]}" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><rect x="0" y="0" width="600" height="600" fill="#164640"/><use href="#xsBase"/><use href="#${s.art[1]}"/></svg>`;
 const [vb, pts, back, ov] = s.body!;const bg=['#ECF2E8','#E3EEDB','#F1EBDD'][homeServices.indexOf(s)%3];
 return `<svg viewBox="${vb}" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><rect x="-50" y="-50" width="400" height="600" fill="${bg}"/><use href="#bodyG" fill="#fff" stroke="#17262E" stroke-width="1.6"/>${back?'<use href="#backMarks"/>':'<use href="#organs"/>'}${pts.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="14" fill="#C8DD4F" opacity=".45" filter="url(#blur8)"/>`).join('')}${ov||''}</svg>`};

export const servicesHtml = homeServices.map((s, j) => `<article class="card2 rv" id="svc-${s.k}" style="--d:${(j % 3) * 0.08}s" data-k="${s.k}"><div class="art">${art(s)}<span class="tag">${esc(s.g)}</span></div><div class="bd"><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p><div class="act"><a class="more" href="/${SERVICE_PATH[s.k]}">Read more<span class="sr-only"> about ${esc(s.t)}</span></a><a class="ask" href="${esc(whatsappUrl(s.t))}" target="_blank" rel="noopener"><svg><use href="#i-wa"/></svg>Ask about this</a></div></div></article>`).join("");

export const photosHtml = photos.map((p) => `<figure class="slide${p.tall ? " tall" : ""}"><div class="im"><img src="/img/${p.src}" width="${p.w}" height="${p.h}" alt="${esc(p.text)}" loading="lazy"></div><figcaption><small>${esc(p.title)}</small>${esc(p.text)}</figcaption></figure>`).join("");
export const photoDotsHtml = photos.map(() => "<i></i>").join("");

/* Clinic hours, from site-config */
const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const PINS: Record<string, { x: number; y: number }> = { bhandup: { x: 250, y: 150 }, mulund: { x: 300, y: 70 }, ghatkopar: { x: 170, y: 340 } };
const hour = (s: string) => Number(s.slice(0, 2));

export const clinicHours = site.clinics.map((c) => ({
  n: c.area as string,
  full: c.name as string,
  a: `${c.address} (${c.landmark})`,
  dir: c.directionsUrl as string,
  h: Object.fromEntries(c.hoursSpec.days.map((d) => [DAY_NAMES.indexOf(d), [[hour(c.hoursSpec.opens), hour(c.hoursSpec.closes)]]])) as Record<number, number[][]>,
  ...PINS[c.id],
}));

export const fmt = (h: number) => `${h % 12 || 12} ${h >= 12 ? "pm" : "am"}`;
export const locsHtml = (cur: number) => clinicHours.map((x, j) => `<button type="button" data-j="${j}" aria-pressed="${j === cur}">${esc(x.n)}</button>`).join("");
export const weekHtml = (cur: number, today = -1) =>
  [1, 2, 3, 4, 5, 6, 0].map((d) => {
    const s = clinicHours[cur].h[d] ?? [];
    return `<div class="day${d === today ? " today" : ""}"><span class="d">${DAY_NAMES[d].slice(0, 3)}</span><span class="tr">${s.map(([a, b]) => `<i style="left:${((a - 8) / 14) * 100}%;width:${((b - a) / 14) * 100}%"></i>`).join("")}</span><span class="tm">${s.length ? s.map(([a, b]) => `${fmt(a)} to ${fmt(b)}`).join(", ") : "Closed"}</span></div>`;
  }).join("");
export const visitHtml = clinicHours.map((c) => `<div class="vc rv"><h3>${esc(c.n)}</h3><p>${esc(c.full)}<br>${esc(c.a)}</p><a href="${esc(c.dir)}" target="_blank" rel="noopener">Get directions</a></div>`).join("");
export const pinsHtml = clinicHours.map((c) => `<g transform="translate(${c.x} ${c.y})"><circle r="26" fill="#0A7A45" opacity=".15"/><path d="M0 8c-10-12-14-17-14-24a14 14 0 0 1 28 0c0 7-4 12-14 24z" fill="#0A7A45"/><circle cy="-16" r="5" fill="#fff"/><text x="20" y="-12" font-family="Manrope" font-weight="700" font-size="15" fill="#17262E">${esc(c.n)}</text></g>`).join("");
