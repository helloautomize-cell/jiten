import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata, seoTitle } from "@/lib/seo/meta";
import JsonLd from "@/components/JsonLd";
import { answerArticleGraph } from "@/lib/seo/schema";
import { answerBySlug, answerPath, answerArticles } from "@/content/seo/answers";
import { extractAnswerFaqs, answerReferences, readAnswerMarkdown } from "@/lib/answer-content";
import AnswerArticlePage from "@/components/pages/AnswerArticlePage";
import PageScript from "@/components/PageScript";
import "@/styles/treatment-base.css";
import "@/styles/pages/answers.css";

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return answerArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const article = answerBySlug(slug);
  if (!article) return {};
  return pageMetadata({
    path: answerPath(article.slug),
    title: seoTitle(article.title),
    description: article.description,
    type: "article",
  });
}

export default async function Page({ params }: { params: Params }) {
  const { slug } = await params;
  const article = answerBySlug(slug);
  if (!article) notFound();

  const markdown = readAnswerMarkdown(article.slug);
  const faqs = extractAnswerFaqs(markdown);
  const references = answerReferences(markdown);

  return (
    <>
      <AnswerArticlePage article={article} markdown={markdown} />
      <JsonLd graph={answerArticleGraph({
        path: answerPath(article.slug),
        title: article.h1,
        description: article.description,
        publishedAt: article.publishedAt,
        updatedAt: article.updatedAt,
        reviewedOn: article.reviewedOn,
        faqs,
        references,
        about: article.schemaAbout,
        aboutType: article.schemaAboutType,
      })} />
      <PageScript page="AnswerArticlePage" />
    </>
  );
}
