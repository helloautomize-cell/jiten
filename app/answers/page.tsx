import type { Metadata } from "next";
import { corePageMetadata } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { collectionGraph } from "@/lib/seo/schema";
import { abs } from "@/lib/seo/url";
import { answerArticles, answerPath, answersHub } from "@/content/seo/answers";
import AnswersPage from "@/components/pages/AnswersPage";
import { coreMeta, coreTitle } from "@/content/seo/core-meta";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/answers.css";

export const metadata: Metadata = corePageMetadata("/answers");

export default function Page() {
  return (
    <>
      <AnswersPage />
      <JsonLd graph={collectionGraph({
        path: answersHub.path,
        name: coreTitle("/answers"),
        description: coreMeta["/answers"].description,
        items: answerArticles.map((article) => ({ name: article.h1, url: abs(answerPath(article.slug)) })),
        crumb: "Answers",
      })} />
      <PageScript page="AnswersPage" />
    </>
  );
}
