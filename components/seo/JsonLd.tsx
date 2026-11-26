interface JsonLdProps {
  id: string;
  data: unknown;
}

/**
 * Server-rendered JSON-LD. Rendered inline (not via next/script) so the
 * structured data is present in the initial HTML for search and AI crawlers.
 */
export default function JsonLd({ id, data }: JsonLdProps) {
  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  );
}
