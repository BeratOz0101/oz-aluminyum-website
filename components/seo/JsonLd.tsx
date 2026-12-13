import { structuredData } from "@/lib/seo";

export function JsonLd() {
  const json = JSON.stringify(structuredData()).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
