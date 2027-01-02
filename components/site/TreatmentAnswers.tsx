import type { CSSProperties } from "react";
import { answerPath, answersForTreatment } from "@/content/seo/answers";

/* Answer pages that belong to a treatment. A new answer page appears here as soon as it is in the data. */
export default function TreatmentAnswers({ treatment }: { treatment: string }) {
  const items = answersForTreatment(treatment);
  if (!items.length) return null;
  return (
    <section className="band" id="answers" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="rv" style={{ marginBottom: "28px" }}><span className="eye">Patient answers</span><h2>Questions patients ask</h2></div>
        <div className="rel">
          {items.map((a, i) => (
            <a className="rv" style={{ "--d": `${(i % 3) * 0.06}s` } as CSSProperties} href={answerPath(a.slug)} key={a.slug}>
              <svg className="ri" aria-hidden="true"><use href={`#${a.icon}`} /></svg>
              <span><b>{a.title}</b></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
