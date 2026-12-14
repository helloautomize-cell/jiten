import type { Metadata } from "next";
import { pageMetadata, seoTitle } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { collectionGraph } from "@/lib/seo/schema";
import { abs } from "@/lib/seo/url";
import { answerArticles, answerPath, answersHub } from "@/content/seo/answers";
import AnswersPage from "@/components/pages/AnswersPage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/answers.css";

export const metadata: Metadata = pageMetadata({
  path: answersHub.path,
  title: seoTitle(answersHub.title),
  description: answersHub.description,
});

export default function Page() {
  return (
    <>
      <AnswersPage />
      <JsonLd graph={collectionGraph({
        path: answersHub.path,
        name: "Answer pages | Dr. Jiten Chowdhry",
        description: answersHub.description,
        items: answerArticles.map((article) => ({ name: article.h1, url: abs(answerPath(article.slug)) })),
        crumb: "Answers",
      })} />
      <PageScript page="AnswersPage" />
    </>
  );
}
