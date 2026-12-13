import { Link } from "react-router-dom";
import FAQSection from "../components/FAQSection";
import ServiceSchema from "../components/ServiceSchema";
import pages from "../data/practicePages.json";

// One template for the practice pages that are driven by data rather than
// hand-built (src/data/practicePages.json). Same layout and voice as the
// personal injury page: hero, cards that link to the articles, how it works,
// fees, FAQ, call to action.
const ICONS = {
  scale: "M12 3v18M5 7h14M5 7l-3 7a4 4 0 006 0L5 7zM19 7l-3 7a4 4 0 006 0l-3-7",
  doc: "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6M16 13H8M16 17H8",
  shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  home: "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9zM9 22V12h6v10",
  map: "M1 6v16l7-4 8 4 7-4V2l-7 4-8-4-7 4zM8 2v16M16 6v16",
  key: "M21 2l-2 2m-7.61 7.61a5.5 5.5 0 11-7.778 7.778 5.5 5.5 0 017.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4",
};

const icon = (k) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
    <path d={ICONS[k] || ICONS.doc} />
  </svg>
);

export default function PracticePage({ pageKey }) {
  const p = pages[pageKey];

  return (
    <section className="min-h-screen bg-black pt-28 pb-16 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Hero */}
        <div className="text-center mb-20">
          <h1 className="font-serif text-[clamp(2.2rem,5vw,4rem)] font-light text-white mb-4 leading-tight">
            {p.h1_plain}{" "}
            <span className="text-gradient-gold font-semibold">{p.h1_gold}</span>
          </h1>
          <p className="text-white/80 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed mb-6" style={{ textWrap: "pretty" }}>
            {p.intro}
          </p>
          <p className="text-white/50 text-sm max-w-2xl mx-auto leading-relaxed" style={{ textWrap: "pretty" }}>
            {p.intro_small}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 mt-10">
            <Link
              to="/contact"
              className="px-8 py-4 bg-gold text-navy text-sm font-bold tracking-wide hover:bg-gold-light transition-colors"
            >
              Free Consultation
            </Link>
            <a
              href="tel:5094264415"
              className="glass-strong px-8 py-4 text-white/70 text-sm font-medium tracking-wide hover:text-white hover:bg-white/10 transition-all"
            >
              Call (509) 426-4415
            </a>
          </div>
        </div>

        {/* Cards */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <span className="text-[11px] font-semibold tracking-[4px] uppercase text-gold mb-4 block">
              Matters I Handle
            </span>
            <h2 className="font-serif text-[clamp(1.8rem,3vw,2.5rem)] font-light text-white">
              {p.cards_h2_plain}{" "}
              <span className="text-gradient-gold font-semibold">{p.cards_h2_gold}</span>
            </h2>
            <div className="w-16 h-px bg-gold/40 mx-auto mt-6" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px">
            {p.cards.map((s) => (
              <div key={s.title} className="bg-black p-8 hover:bg-white/[0.03] transition-all duration-500 group relative">
                <div className="absolute inset-x-0 top-0 h-px bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                <div className="w-14 h-14 bg-gold/10 text-gold flex items-center justify-center mb-5 group-hover:bg-gold/20 transition-colors">
                  {icon(s.icon)}
                </div>
                <h3 className="font-serif text-xl font-semibold text-white mb-3">{s.title}</h3>
                <p className="text-sm leading-relaxed text-white/50 group-hover:text-white/70 transition-colors" style={{ textWrap: "pretty" }}>
                  {s.desc}
                </p>
                {s.href && (
                  <Link to={s.href} className="inline-block mt-4 text-[12px] font-semibold tracking-wide text-gold hover:text-gold-light transition-colors">
                    Read the article
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* How it works */}
        <div className="mb-20 py-12 border-t border-b border-white/5">
          <div className="max-w-4xl mx-auto">
            <span className="text-[11px] font-semibold tracking-[4px] uppercase text-gold mb-6 block text-center">
              How It Works
            </span>
            <div className="grid md:grid-cols-2 gap-10">
              {p.steps.map((s, i) => (
                <div key={s.title} className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-gold/15 text-gold flex items-center justify-center flex-shrink-0 font-serif">
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="font-serif text-lg text-white mb-2">{s.title}</h3>
                    <p className="text-white/60 text-[15px] leading-relaxed" style={{ textWrap: "pretty" }}>{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-12 p-6 glass-strong">
              <div className="text-[10px] font-semibold tracking-[3px] uppercase text-gold/70 mb-2">Fees</div>
              <p className="text-white/80 text-sm leading-relaxed" style={{ textWrap: "pretty" }}>{p.fees}</p>
            </div>
          </div>
        </div>

        <FAQSection items={p.faq} />
        <ServiceSchema name={p.service_name} serviceType={p.service_name} path={p.path} description={p.meta.description} />

        {/* CTA */}
        <div className="text-center py-12">
          <h2 className="font-serif text-[clamp(1.6rem,3vw,2.2rem)] font-light text-white mb-4">
            {p.cta_h2_plain}{" "}
            <span className="text-gradient-gold font-semibold">{p.cta_h2_gold}</span>
          </h2>
          <p className="text-white/50 text-sm max-w-lg mx-auto mb-8" style={{ textWrap: "pretty" }}>
            {p.cta_text}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="px-8 py-4 bg-gold text-navy text-sm font-bold tracking-wide hover:bg-gold-light transition-colors"
            >
              Schedule Consultation
            </Link>
            <a
              href="tel:5094264415"
              className="glass-strong px-8 py-4 text-white/70 text-sm font-medium tracking-wide hover:text-white hover:bg-white/10 transition-all"
            >
              Call (509) 426-4415
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
