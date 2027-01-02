import type { CSSProperties } from "react";
import Markdown from "@/components/Markdown";
import { answerArticles, answerBySlug, answerPath, formatAnswerDate, relatedTreatment, type AnswerArticle } from "@/content/seo/answers";
import { answerReadingTime } from "@/lib/answer-content";
import { site } from "@/lib/site-config";

type Props = {
  article: AnswerArticle;
  markdown: string;
};

export default function AnswerArticlePage({ article, markdown }: Props) {
  const related = article.related
    ? article.related.flatMap((slug) => answerBySlug(slug) ?? [])
    : answerArticles.filter((item) => item.slug !== article.slug).slice(0, 3);
  const treatment = relatedTreatment(article);
  const readingTime = answerReadingTime(markdown);

  return (
    <>
      <section className="th article-hero" id="th">
        <div className="wrap">
          <nav className="crumb" aria-label="Breadcrumb"><a href="/">Home</a>{" / "}<a href="/answers">Answers</a>{" / "}{article.category}</nav>
          <div className="atg">
            <div>
              <span className="eye">{article.category} · Answer page</span>
              <h1>{article.h1}</h1>
              <p className="lead">{article.description}</p>
              <div className="ameta">
                <span><svg><use href="#i-cal" /></svg>Published <time dateTime={article.publishedAt}>{formatAnswerDate(article.publishedAt)}</time></span>
                <span><svg><use href="#i-path" /></svg>{readingTime} minute read</span>
              </div>
              <div className="rvw arvw"><span className="rmark"><svg><use href="#i-team" /></svg></span><span>{"Medically reviewed by "}<b>Dr. Jiten Chowdhry</b>, MS (General Surgery), MMC Reg. no. {site.doctor.regNo}{article.reviewedOn ? <>{" on "}<time dateTime={article.reviewedOn}>{formatAnswerDate(article.reviewedOn)}</time></> : null}</span></div>
            </div>
            <div className="aheroicon" aria-hidden="true">
              <span className="aring" />
              <svg><use href={`#${article.icon}`} /></svg>
              <small>Illustrative icon, not a medical image</small>
            </div>
          </div>
        </div>
      </section>

      <section className="band article-band">
        <div className="wrap">
          <article className="answer-body">
            <Markdown source={markdown} />
            {treatment ? <p className="reltreat"><b>Related treatment:</b>{" "}<a href={`/${treatment.slug}`}>{treatment.label}</a></p> : null}
          </article>
        </div>
      </section>

      <section className="band alt more-answers">
        <div className="wrap">
          <div className="sh">
            <div><span className="eye">Keep reading</span><h2>{"More "}<em>answers</em>.</h2></div>
            <p>{article.related ? "These questions" : "The piles questions"} overlap, so the next useful answer is often only one step away.</p>
          </div>
          <div className="ansgrid compact">
            {related.map((item, index) => (
              <a className="anscard rv" style={{ "--d": `${index * 0.06}s` } as CSSProperties} href={answerPath(item.slug)} key={item.slug}>
                <span className="ansicon"><svg><use href={`#${item.icon}`} /></svg></span>
                <small>{item.category} · {formatAnswerDate(item.publishedAt)}</small>
                <h3>{item.h1}</h3>
                <span className="ansread">Read the answer<svg><use href="#i-arrow" /></svg></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="dark cta" id="cta">
        <svg className="bg" viewBox="0 0 1200 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" fill="none" stroke="#C8DD4F" strokeWidth="1"><circle cx="600" cy="250" r="160" opacity=".25" /><circle cx="600" cy="250" r="260" opacity=".16" /><circle cx="600" cy="250" r="380" opacity=".1" /><circle cx="600" cy="250" r="520" opacity=".06" /></svg>
        <div style={{ position: "relative" } as CSSProperties}>
          <span className="eye rv" style={{ justifyContent: "center" } as CSSProperties}>Need personal advice?</span>
          <h2 className="rv">{"Your examination decides "}<em>your</em>{" answer."}</h2>
          <p className="lead rv" style={{ "--d": ".1s" } as CSSProperties}>Book a consultation with Dr. Chowdhry in Mulund, Bhandup or Ghatkopar.</p>
          <div className="hrow rv" style={{ "--d": ".2s", justifyContent: "center" } as CSSProperties}><a className="btn bl wa" data-t={article.title.toLowerCase()} href="#cta"><svg><use href="#i-wa" /></svg>Ask on WhatsApp</a><a className="btn b3" href="/book"><svg><use href="#i-arrow" /></svg>Book a consultation</a></div>
        </div>
      </section>
    </>
  );
}
