import fs from "node:fs";
import path from "node:path";
import type { PageFaq } from "@/content/seo/faqs";

export function readAnswerMarkdown(slug: string): string {
  return fs.readFileSync(path.join(process.cwd(), "content", "answers", `${slug}.md`), "utf8");
}

export function plainMarkdown(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

export function answerWordCount(markdown: string): number {
  return plainMarkdown(markdown.replace(/[#>|`]/g, " ")).split(/\s+/).filter(Boolean).length;
}

export function answerReadingTime(markdown: string): number {
  return Math.max(4, Math.ceil(answerWordCount(markdown) / 210));
}

export function extractAnswerFaqs(markdown: string): PageFaq[] {
  const lines = markdown.split(/\r?\n/);
  const faqs: PageFaq[] = [];
  let inFaqs = false;
  let question = "";
  let answer: string[] = [];

  const flush = () => {
    if (question && answer.length) {
      faqs.push({ q: question, a: plainMarkdown(answer.join(" ")), confirmed: true });
    }
    question = "";
    answer = [];
  };

  for (const line of lines) {
    const trimmed = line.trim();
    if (/^##\s+Frequently Asked Questions\s*$/i.test(trimmed)) {
      inFaqs = true;
      continue;
    }
    if (!inFaqs) continue;
    if (/^##\s+/.test(trimmed)) {
      flush();
      break;
    }
    if (/^###\s+/.test(trimmed)) {
      flush();
      question = trimmed.replace(/^###\s+/, "").trim();
      continue;
    }
    if (question && trimmed) answer.push(trimmed);
  }
  flush();
  return faqs;
}

export function answerReferences(markdown: string): string[] {
  const lines = markdown.split(/\r?\n/);
  const start = lines.findIndex((line) => line.trim() === "## References");
  if (start < 0) return [];
  const references: string[] = [];
  for (const line of lines.slice(start + 1)) {
    const trimmed = line.trim();
    if (/^##\s+/.test(trimmed) || /^\*This page/.test(trimmed)) break;
    if (/^\d+\.\s+/.test(trimmed)) references.push(plainMarkdown(trimmed.replace(/^\d+\.\s+/, "")));
  }
  return references;
}
