// Per-page Service structured data for a practice page. It names the service,
// the place it is offered and the firm that offers it, so a search or AI
// engine can tie "personal injury" (or probate, or real estate) to Spokane and
// to this office. The firm itself is the LegalService block in index.html,
// referenced here by its @id rather than repeated.
const COUNTIES = ["Spokane", "Yakima", "Benton", "Franklin", "Kittitas", "Klickitat"];

export default function ServiceSchema({ name, serviceType, path, description }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType,
    description,
    url: `https://www.justindleigh.com${path}`,
    provider: { "@id": "https://www.justindleigh.com/#business" },
    areaServed: [
      { "@type": "City", name: "Spokane, WA" },
      ...COUNTIES.map((c) => ({
        "@type": "AdministrativeArea",
        name: `${c} County, Washington`,
      })),
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
