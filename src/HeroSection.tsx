import { useState } from 'react';
import { ArrowDownRight, Shield } from 'lucide-react';
import { HERO_BANNER_IMAGE, Lang, UI_COPY } from '../data/evilLandsData';

interface HeroSectionProps {
  lang: Lang;
}

export function HeroSection({ lang }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="border-b border-[#26262C] bg-[#0B0B0D]">
      <div className="mx-auto max-w-[1200px] px-6 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="relative overflow-hidden rounded-xl border border-[#26262C] bg-[#141418]">
          <div className="relative min-h-[460px] lg:min-h-[540px] w-full flex items-end">
            {!imgError ? (
              <img
                src={HERO_BANNER_IMAGE}
                alt={
                  lang === 'tr'
                    ? 'Evil Lands karanlık fantezi kalesi ve kadim topraklar manzarası'
                    : 'Evil Lands dark fantasy obsidian fortress and ancient realms vista'
                }
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#1A1815] via-[#121216] to-[#0B0B0D] text-[#9E998E]">
                <Shield className="h-12 w-12 text-[#D4A853]/60 mb-3" aria-hidden="true" />
                <span className="font-display text-sm tracking-wide">Evil Lands Compendium</span>
              </div>
            )}

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/75 to-[#0B0B0D]/25"
            />

            <div className="relative z-10 w-full p-6 sm:p-10 lg:p-12">
              <p className="text-xs font-medium tracking-wider text-[#D4A853] mb-3">
                {UI_COPY.hero.kicker[lang]}
              </p>

              <h1
                className="font-display headline-balance max-w-4xl font-semibold tracking-tight text-[#F4F1EA]"
                style={{ fontSize: 'clamp(2.15rem, 4vw, 3.5rem)', lineHeight: 1.12 }}
              >
                {UI_COPY.hero.title[lang]}
              </h1>

              <p className="mt-4 max-w-2xl text-[15px] sm:text-base leading-relaxed text-[#D8D3C8]">
                {UI_COPY.hero.subtitle[lang]}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href="#mythic-gear"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#D4A853] px-5 py-2.5 text-sm font-semibold text-[#0B0B0D] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E2BA6B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F1EA]"
                >
                  <span>{UI_COPY.hero.primaryCta[lang]}</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#economy"
                  className="inline-flex min-h-[44px] items-center rounded-md border border-[#3A3A44] bg-[#141418]/90 px-5 py-2.5 text-sm font-medium text-[#F4F1EA] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#D4A853]/70 hover:bg-[#1B1B21] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853]"
                >
                  {UI_COPY.hero.secondaryCta[lang]}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {UI_COPY.kpis.map((kpi) => (
            <div
              key={kpi.value}
              className="rounded-lg border border-[#26262C] bg-[#141418] p-5"
            >
              <p className="text-xs font-medium text-[#9E998E]">{kpi.label[lang]}</p>
              <p className="font-mono-tabular mt-1.5 text-2xl font-semibold tracking-tight text-[#F4F1EA]">
                {kpi.value}
              </p>
              <p className="mt-1 text-xs text-[#A9A398]">{kpi.note[lang]}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
