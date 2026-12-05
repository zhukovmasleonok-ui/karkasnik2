/**
 * Универсальный рендер JSON-LD (структурированные данные).
 * Невидимый слой SEO: поисковик читает, посетитель не видит.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
