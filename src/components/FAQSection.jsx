// A plain question-and-answer block plus its FAQPage structured data.
//
// AI answer engines (ChatGPT search, Bing Copilot, Google AI Overviews) lift
// short, self-contained answers, and FAQPage markup tells them which text is
// the question and which is the answer. The JSON-LD is rendered into the page
// itself so the prerender step (prerender.mjs) writes it into the static HTML.
export default function FAQSection({ items, heading = "Common Questions" }) {
  if (!items || items.length === 0) return null;

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="mb-20">
      <div className="text-center mb-12">
        <span className="text-[11px] font-semibold tracking-[4px] uppercase text-gold mb-4 block">
          FAQ
        </span>
        <h2 className="font-serif text-[clamp(1.8rem,3vw,2.5rem)] font-light text-white">
          {heading}
        </h2>
        <div className="w-16 h-px bg-gold/40 mx-auto mt-6" />
      </div>

      <div className="max-w-3xl mx-auto divide-y divide-white/10 border-t border-b border-white/10">
        {items.map((f) => (
          <details key={f.q} className="group py-6">
            <summary className="cursor-pointer list-none flex items-start justify-between gap-6">
              <h3 className="font-serif text-lg text-white leading-snug" style={{ textWrap: "balance" }}>
                {f.q}
              </h3>
              <span className="text-gold text-xl leading-none mt-1 transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-4 text-white/65 text-[15px] leading-relaxed" style={{ textWrap: "pretty" }}>
              {f.a}
            </p>
          </details>
        ))}
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </div>
  );
}
