import type { ReactNode } from "react";

type Block =
  | { type: "heading"; level: number; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; ordered: boolean; items: string[] }
  | { type: "table"; header: string[]; rows: string[][] };

function splitRow(line: string): string[] {
  return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());
}

function isTableLine(line: string): boolean {
  return line.trim().startsWith("|") && line.trim().endsWith("|");
}

function isTableDivider(line: string): boolean {
  return /^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?$/.test(line.trim());
}

function parseBlocks(source: string): Block[] {
  const lines = source.split(/\r?\n/);
  const blocks: Block[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) {
      i++;
      continue;
    }

    const heading = line.match(/^(#{1,6})\s+(.+)$/);
    if (heading) {
      blocks.push({ type: "heading", level: heading[1].length, text: heading[2].trim() });
      i++;
      continue;
    }

    if (isTableLine(line) && i + 1 < lines.length && isTableDivider(lines[i + 1])) {
      const header = splitRow(line);
      const rows: string[][] = [];
      i += 2;
      while (i < lines.length && isTableLine(lines[i])) {
        rows.push(splitRow(lines[i]));
        i++;
      }
      blocks.push({ type: "table", header, rows });
      continue;
    }

    if (/^-\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^-\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^-\s+/, ""));
        i++;
      }
      blocks.push({ type: "list", ordered: false, items });
      continue;
    }

    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i++;
      }
      blocks.push({ type: "list", ordered: true, items });
      continue;
    }

    const paragraph: string[] = [line];
    i++;
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{1,6})\s+/.test(lines[i].trim()) &&
      !/^-\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim()) &&
      !isTableLine(lines[i].trim())
    ) {
      paragraph.push(lines[i].trim());
      i++;
    }
    blocks.push({ type: "paragraph", text: paragraph.join(" ") });
  }

  return blocks;
}

function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function renderPlainWithItalic(text: string, keyPrefix: string): ReactNode[] {
  return text.split(/(\*[^*]+\*)/g).filter(Boolean).map((part, index) => {
    if (part.startsWith("*") && part.endsWith("*")) {
      return <em key={`${keyPrefix}-i-${index}`}>{part.slice(1, -1)}</em>;
    }
    return <span key={`${keyPrefix}-t-${index}`}>{part}</span>;
  });
}

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const linkPattern = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let index = 0;

  while ((match = linkPattern.exec(text))) {
    if (match.index > last) {
      nodes.push(...renderPlainWithItalic(text.slice(last, match.index), `${keyPrefix}-p${index}`));
    }
    nodes.push(
      <a key={`${keyPrefix}-a-${index}`} href={match[2]}>
        {renderPlainWithItalic(match[1], `${keyPrefix}-a${index}-label`)}
      </a>,
    );
    last = match.index + match[0].length;
    index++;
  }
  if (last < text.length) nodes.push(...renderPlainWithItalic(text.slice(last), `${keyPrefix}-end`));
  return nodes;
}

function FaqItems({ blocks, start }: { blocks: Block[]; start: number }) {
  const items: { question: string; answer: string }[] = [];
  let i = start;
  while (i < blocks.length) {
    const block = blocks[i];
    if (block.type === "heading" && block.level === 2) break;
    if (block.type === "heading" && block.level === 3) {
      const question = block.text;
      const answerParts: string[] = [];
      i++;
      while (i < blocks.length) {
        const answerBlock = blocks[i];
        if (answerBlock.type === "heading" && (answerBlock.level === 2 || answerBlock.level === 3)) break;
        if (answerBlock.type === "paragraph") answerParts.push(answerBlock.text);
        i++;
      }
      if (answerParts.length) items.push({ question, answer: answerParts.join(" ") });
      continue;
    }
    i++;
  }

  return (
    <div className="fq">
      {items.map((item, itemIndex) => (
        <details key={item.question} open={itemIndex === 0}>
          <summary><h3 className="fqh">{item.question}</h3><i /></summary>
          <p>{renderInline(item.answer, `faq-${itemIndex}`)}</p>
        </details>
      ))}
    </div>
  );
}

export default function Markdown({ source }: { source: string }) {
  const blocks = parseBlocks(source);
  const output: ReactNode[] = [];
  let skippedTitle = false;

  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i];
    if (block.type === "heading" && block.level === 1 && !skippedTitle) {
      skippedTitle = true;
      continue;
    }

    if (block.type === "heading") {
      const id = slugify(block.text);
      if (block.level === 2) output.push(<h2 key={`h-${i}`} id={id}>{renderInline(block.text, `h-${i}`)}</h2>);
      else if (block.level === 3) output.push(<h3 key={`h-${i}`} id={id}>{renderInline(block.text, `h-${i}`)}</h3>);
      else output.push(<h4 key={`h-${i}`} id={id}>{renderInline(block.text, `h-${i}`)}</h4>);

      if (block.level === 2 && /^frequently asked questions$/i.test(block.text)) {
        output.push(<FaqItems key={`faqs-${i}`} blocks={blocks} start={i + 1} />);
        while (i + 1 < blocks.length) {
          const next = blocks[i + 1];
          if (next.type === "heading" && next.level === 2) break;
          i++;
        }
      }
      continue;
    }

    if (block.type === "paragraph") {
      output.push(<p key={`p-${i}`}>{renderInline(block.text, `p-${i}`)}</p>);
      continue;
    }

    if (block.type === "list") {
      const items = block.items.map((item, itemIndex) => <li key={itemIndex}>{renderInline(item, `li-${i}-${itemIndex}`)}</li>);
      output.push(block.ordered ? <ol key={`ol-${i}`}>{items}</ol> : <ul key={`ul-${i}`}>{items}</ul>);
      continue;
    }

    output.push(
      <div className="table-wrap" key={`tw-${i}`}>
        <table>
          <thead>
            <tr>{block.header.map((cell, cellIndex) => <th key={cellIndex}>{renderInline(cell, `th-${i}-${cellIndex}`)}</th>)}</tr>
          </thead>
          <tbody>
            {block.rows.map((row, rowIndex) => (
              <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={cellIndex}>{renderInline(cell, `td-${i}-${rowIndex}-${cellIndex}`)}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>,
    );
  }

  return <>{output}</>;
}
