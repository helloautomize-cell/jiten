import type { CSSProperties } from "react";
import { faqGroups, faqCount } from "@/content/seo/faq-hub";

/* The patient questions hub. Answers are the confirmed, visible answers from each treatment and visit page. */
export default function FaqPage() {
  return (
    <>
    <section className="th fh" id="th"><div className="wrap">
        <nav className="crumb" aria-label="Breadcrumb"><a href="/">Home</a>{" / Questions"}</nav>
        <span className="eye">Patient questions</span>
        <h1><span className="ln2"><i>{"Patient questions,"}</i></span>{" "}<span className="ln2"><i>{"answered by a "}<em>surgeon</em></i></span></h1>
        <p className="lead">{"Real questions patients ask Dr. Chowdhry, answered in simple words. Every answer is medically reviewed and matches the treatment pages. "}{faqCount}{" questions across "}{faqGroups.length}{" topics."}</p>
        <label className="fsearch"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M16.5 16.5L21 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg><input id="fq-q" type="search" placeholder="Search the questions, like blood or laser or parking" aria-label="Search the questions" /></label>
</div></section>
    <div className="fchipbar"><div className="wrap"><nav className="fchips" aria-label="Jump to a topic">{faqGroups.map((g) => (
        <a key={g.id} href={`#${g.id}`}>{g.chip}<small>{g.faqs.length}</small></a>
    ))}</nav></div></div>
    <section className="band"><div className="wrap">
        {faqGroups.map((g, gi) => (
        <section className="fgroup rv" id={g.id} key={g.id} style={{ "--d": "0s" } as CSSProperties}>
          <div className="fgh">
            <div><span className="eye">{g.chip}</span><h2>{g.title}</h2><p className="fgi">{g.intro}</p></div>
            <a className="fsrc" href={g.sourcePath}>{g.sourceLabel}<svg><use href="#i-arrow" /></svg></a>
          </div>
          <div className="fq">
            {g.faqs.map((f) => (
            <details key={f.q} open={gi === 0 && f === g.faqs[0]}><summary>{f.q}<i /></summary><p>{f.a}</p></details>
            ))}
          </div>
        </section>
        ))}
        <p className="fnone" id="fnone" hidden>No questions match that search. Try a simpler word, or ask on WhatsApp.</p>
</div></section>
    <section className="band alt"><div className="wrap">
        <div className="fwarn rv"><b>When not to wait for an answer online.</b>{" Go to an emergency department or call 108 or 112 straight away for heavy bleeding that does not stop, severe or worsening tummy pain, or a high fever with shaking chills. Do the same for a painful hard purple lump at the back passage, or a wound on a diabetic foot that turns black or smells foul."}</div>
        <div className="fnote rv"><b>About these answers.</b>{" They are general information, not personal medical advice, and they cannot replace an examination. Each answer is reviewed by Dr. Chowdhry and kept in step with the treatment pages. If your situation feels different, ask in the consultation, not in the chat."}<a href="/editorial-policy">How this content is reviewed<svg><use href="#i-arrow" /></svg></a></div>
</div></section>
    <section className="dark cta" id="cta">
      <svg className="bg" viewBox="0 0 1200 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" fill="none" stroke="#C8DD4F" strokeWidth="1"><circle cx="600" cy="250" r="160" opacity=".25" /><circle cx="600" cy="250" r="260" opacity=".16" /><circle cx="600" cy="250" r="380" opacity=".1" /><circle cx="600" cy="250" r="520" opacity=".06" /></svg>
      <div style={{ position: "relative" } as CSSProperties}>
        <span className="eye rv" style={{ justifyContent: "center" } as CSSProperties}>Your question not here?</span>
        <h2 className="rv">{"Ask it "}<em>directly</em>.</h2>
        <p className="lead rv" style={{ "--d": ".1s" } as CSSProperties}>Message the clinic on WhatsApp or book a consultation. Please do not share detailed medical information in the chat.</p>
        <div className="hrow rv" style={{ "--d": ".2s", justifyContent: "center" } as CSSProperties}><a className="btn bl wa" data-t="a question that is not answered on the website" href="#cta"><svg><use href="#i-wa" /></svg>Ask on WhatsApp</a><a className="btn b3" href="/book"><svg><use href="#i-arrow" /></svg>Book a consultation</a></div>
</div>
</section>
    </>
  );
}
