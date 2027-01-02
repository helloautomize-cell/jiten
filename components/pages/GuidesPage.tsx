import type { CSSProperties } from "react";
import { site } from "@/lib/site-config";
import { answerArticles, answerPath, formatAnswerDate, type AnswerArticle } from "@/content/seo/answers";

const topics = [
  { key: "proc", label: "Proctology", icon: "t-piles" },
  { key: "abd", label: "Hernia and abdomen", icon: "t-hernia" },
  { key: "vein", label: "Veins and legs", icon: "t-vein" },
  { key: "surg", label: "Keyhole surgery and tests", icon: "t-scope" },
  { key: "other", label: "Breast, thyroid and mouth", icon: "i-team" },
];
const CATEGORY_TOPIC: Record<string, string> = {
  Piles: "proc", Fissure: "proc", "Fissure and fistula": "proc", Fistula: "proc", "Pilonidal sinus": "proc",
  Hernia: "abd", "Digestive care": "abd",
  "Varicose veins": "vein",
  "Laparoscopic surgery": "surg", "Scarless surgery": "surg", Endoscopy: "surg",
};
const guideTopic = (a: AnswerArticle) => topics.find((x) => x.key === (CATEGORY_TOPIC[a.category] ?? "other"))!;
const WIDE = [0, 6];

/* Converted from the approved HTML preview. Edit the markup here; styles live in /styles. */
export default function GuidesPage() {
  return (
    <>
    <section className="th gh" id="th"><div className="wrap">
        <nav className="crumb" aria-label="Breadcrumb"><a href="/">Home</a>{" / Guides"}</nav>
        <div className="mast"><span>Patient guides</span><span>Written for patients, reviewed by a surgeon</span><span>Updated January 2027</span></div>
        <h1 className="gtitle"><span className="ln2"><i>{"Patient guides on"}</i></span>{" "}<span className="ln2"><i>{"surgery and "}<em>recovery</em></i></span></h1>
        <div className="gsub"><p className="lead">Read about the conditions Dr. Chowdhry treats, in simple words. Every page is checked against current medical guidance.</p>
          <label className="gsearch"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M16.5 16.5L21 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg><input id="gq" type="search" placeholder="Search the guides" aria-label="Search the guides" /></label></div>
</div></section>
    <div className="gbar"><div className="wrap"><div className="gchips" role="group" aria-label="Filter by topic"><button type="button" className="on" data-t="all">All topics</button>{topics.map((x) => <button type="button" data-t={x.key} key={x.key}><svg><use href={`#${x.icon}`} /></svg>{x.label}</button>)}</div></div></div>
    <section className="band" style={{ paddingTop: "36px" } as CSSProperties}><div className="wrap"><h2 className="sr-only">All guides</h2>
        <div className="gg" id="gg">{answerArticles.map((a, i) => {
          const topic = guideTopic(a);
          return (
            <a className={`gc rv${WIDE.includes(i % 10) ? " wide" : ""}`} style={{ "--d": `${(i % 3) * 0.06}s` } as CSSProperties} data-t={topic.key} href={answerPath(a.slug)} key={a.slug}>
              <div className="gcm"><div className="gph"><span className="tic"><svg><use href={`#${topic.icon}`} /></svg></span></div></div>
              <div className="gcb"><small>{topic.label}</small><h3>{a.title}</h3><span className="gmeta">{formatAnswerDate(a.publishedAt)}</span></div>
            </a>
          );
        })}</div>
        <p className="gnone" id="gnone" hidden>No guides match that search yet.</p>
</div></section>
    <section className="band alt"><div className="wrap">
        <div className="rv" style={{ maxWidth: "760px", marginBottom: "30px" } as CSSProperties}><span className="eye">Start here</span><h2>{"Good guides to read "}<em>first</em></h2></div>
        <div className="rlg2"><a className="rl rv" href="/answers/piles-surgery-needed" style={{ "--d": "0.00s" } as CSSProperties}><div className="rls"><span style={{ "--k": "0" } as CSSProperties} /><span style={{ "--k": "1" } as CSSProperties} /><span style={{ "--k": "2" } as CSSProperties} /><span style={{ "--k": "3" } as CSSProperties} /></div><span className="tic"><svg><use href="#t-piles" /></svg></span><small>Piles</small><h3>Before piles or fissure surgery</h3></a><a className="rl rv" href="/diabetic-foot" style={{ "--d": "0.06s" } as CSSProperties}><div className="rls"><span style={{ "--k": "0" } as CSSProperties} /><span style={{ "--k": "1" } as CSSProperties} /><span style={{ "--k": "2" } as CSSProperties} /></div><span className="tic"><svg><use href="#t-foot" /></svg></span><small>Diabetes and feet</small><h3>If you have diabetes</h3></a><a className="rl rv" href="/answers/laparoscopic-vs-open-surgery" style={{ "--d": "0.12s" } as CSSProperties}><div className="rls"><span style={{ "--k": "0" } as CSSProperties} /><span style={{ "--k": "1" } as CSSProperties} /><span style={{ "--k": "2" } as CSSProperties} /></div><span className="tic"><svg><use href="#t-scope" /></svg></span><small>Keyhole surgery</small><h3>Before keyhole surgery</h3></a></div>
</div></section>
    <section className="band"><div className="wrap gask rv"><div><span className="eye">Suggest a guide</span><h2>{"Have a question we have not "}<em>answered</em>?</h2><p className="lead">Send it on WhatsApp. Common questions become future guides. Please do not include personal medical details.</p></div><a className="btn b1 wa" data-t="an idea for a patient guide" href="#cta"><svg><use href="#i-wa" /></svg>Suggest a topic</a></div></section>
    <section className="dark cta" id="cta">
      <svg className="bg" viewBox="0 0 1200 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" fill="none" stroke="#C8DD4F" strokeWidth="1"><circle cx="600" cy="250" r="160" opacity=".25" /><circle cx="600" cy="250" r="260" opacity=".16" /><circle cx="600" cy="250" r="380" opacity=".1" /><circle cx="600" cy="250" r="520" opacity=".06" /></svg>
      <div style={{ position: "relative" } as CSSProperties}>
        <span className="eye rv" style={{ justifyContent: "center" } as CSSProperties}>Ready when you are</span>
        <h2 className="rv">{"Talk to the "}<em>surgeon</em></h2>
        <p className="lead rv" style={{ "--d": ".1s" } as CSSProperties}>Message the clinic on WhatsApp. Please do not share detailed medical information in the chat.</p>
        <div className="hrow rv" style={{ "--d": ".2s" } as CSSProperties}><a className="btn bl wa" data-t="a question after reading a guide" href="#cta"><svg><use href="#i-wa" /></svg>Book on WhatsApp</a><a className="btn b3" href={site.tel}><svg><use href="#i-call" /></svg>Call the clinic</a></div>
</div>
</section>
    <section className="gstrip"><div className="wrap"><p>Guides are for general information and do not replace a consultation.</p><a href="/first-visit">What happens at a first visit</a></div></section>
    </>
  );
}
