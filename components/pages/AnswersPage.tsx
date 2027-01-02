import type { CSSProperties } from "react";
import { answerArticles, answerPath, formatAnswerDate } from "@/content/seo/answers";

export default function AnswersPage() {
  return (
    <>
      <section className="th answers-hero" id="th">
        <div className="wrap">
          <nav className="crumb" aria-label="Breadcrumb"><a href="/">Home</a>{" / Answers"}</nav>
          <div className="mast"><span>Answer pages</span><span>Written for patients, reviewed by a surgeon</span><span>Updated January 2027</span></div>
          <h1 className="ans-title"><span className="ln2"><i>{"Answers about piles,"}</i></span>{" "}<span className="ln2"><i>{"hernia and "}<em>surgery</em></i></span></h1>
          <div className="gsub">
            <p className="lead">Straight answers to the questions patients ask about piles, fissure, fistula, pilonidal sinus, hernia, laparoscopic surgery, endoscopy, varicose veins, breast and thyroid conditions, and oral lesions: cost, symptoms, laser, recovery and home care. Each page is written in plain language and reviewed by Dr. Chowdhry.</p>
            <label className="gsearch"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M16.5 16.5L21 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg><input id="aq" type="search" placeholder="Search the answers" aria-label="Search the answers" /></label>
          </div>
        </div>
      </section>

      <section className="band answers-list" style={{ paddingTop: "38px" } as CSSProperties}>
        <div className="wrap">
          <div className="sh">
            <div><span className="eye">Patient questions</span><h2>{"Answers to common "}<em>questions</em></h2></div>
            <p>Start with the question closest to your own. The pages cross-link where one answer depends on another.</p>
          </div>
          <div className="ansgrid" id="ansgrid">
            {answerArticles.map((article, index) => (
              <a className="anscard rv" style={{ "--d": `${(index % 3) * 0.06}s` } as CSSProperties} href={answerPath(article.slug)} key={article.slug} data-title={`${article.h1} ${article.cardText}`.toLowerCase()}>
                <span className="ansicon"><svg><use href={`#${article.icon}`} /></svg></span>
                <small>{article.category} · {formatAnswerDate(article.publishedAt)}</small>
                <h3>{article.h1}</h3>
                <p>{article.cardText}</p>
                <span className="ansread">Read the answer<svg><use href="#i-arrow" /></svg></span>
              </a>
            ))}
          </div>
          <p className="gnone" id="anone" hidden>No answers match that search yet.</p>
        </div>
      </section>

      <section className="band alt">
        <div className="wrap ansnote rv">
          <span className="eye">How to use these pages</span>
          <h2>{"Useful before a consultation. Not a replacement for "}<em>one</em>.</h2>
          <p className="lead">These answers explain the usual patterns and choices. They cannot grade piles or exclude another cause of bleeding without an examination. If your symptoms do not fit the usual pattern, book a consultation rather than treating yourself for months.</p>
        </div>
      </section>

      <section className="dark cta" id="cta">
        <svg className="bg" viewBox="0 0 1200 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" fill="none" stroke="#C8DD4F" strokeWidth="1"><circle cx="600" cy="250" r="160" opacity=".25" /><circle cx="600" cy="250" r="260" opacity=".16" /><circle cx="600" cy="250" r="380" opacity=".1" /><circle cx="600" cy="250" r="520" opacity=".06" /></svg>
        <div style={{ position: "relative" } as CSSProperties}>
          <span className="eye rv" style={{ justifyContent: "center" } as CSSProperties}>Still unsure?</span>
          <h2 className="rv">{"Ask the question "}<em>directly</em>.</h2>
          <p className="lead rv" style={{ "--d": ".1s" } as CSSProperties}>Message the clinic on WhatsApp or book a consultation. Please do not share detailed medical information in the chat.</p>
          <div className="hrow rv" style={{ "--d": ".2s", justifyContent: "center" } as CSSProperties}><a className="btn bl wa" data-t="a question after reading an answer page" href="#cta"><svg><use href="#i-wa" /></svg>Ask on WhatsApp</a><a className="btn b3" href="/book"><svg><use href="#i-arrow" /></svg>Book a consultation</a></div>
        </div>
      </section>
    </>
  );
}
