/* Structured data for search engines. Review with the client before launch. */
export default function JsonLd({ graph }: { graph: object }) {
  const json = JSON.stringify(graph).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
