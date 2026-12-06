/** Structured data for search engines. `<` and the line-separator characters are escaped so page text can never close the script tag. */
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c").replace(/[\u2028\u2029]/g, (c) => (c === "\u2028" ? "\\u2028" : "\\u2029"));
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
