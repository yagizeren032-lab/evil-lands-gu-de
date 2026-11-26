import { useState } from 'react';
import { GAME_SYSTEMS, GEAR_TIERS, Lang, UI_COPY } from '../data/evilLandsData';

interface SystemsSectionProps {
  lang: Lang;
}

export function SystemsSection({ lang }: SystemsSectionProps) {
  const [selectedTierId, setSelectedTierId] = useState<string>('mythical');

  const activeTier = GEAR_TIERS.find((t) => t.id === selectedTierId) || GEAR_TIERS[4];

  return (
    <section id="systems" className="border-b border-[#26262C] bg-[#0B0B0D] py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-wider text-[#D4A853]">
            {UI_COPY.systemsSection.eyebrow[lang]}
          </p>
          <h2 className="font-display headline-balance mt-2 text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#F4F1EA]">
            {UI_COPY.systemsSection.title[lang]}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#A9A398]">
            {UI_COPY.systemsSection.description[lang]}
          </p>
        </div>

        <div className="mt-10 rounded-xl border border-[#26262C] bg-[#141418] p-6 sm:p-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="font-display text-lg sm:text-xl font-semibold text-[#F4F1EA]">
                {UI_COPY.systemsSection.ladderTitle[lang]}
              </h3>
              <p className="mt-1 text-xs text-[#9E998E]">
                {UI_COPY.systemsSection.ladderSubtitle[lang]}
              </p>
            </div>
            <span className="font-mono-tabular text-xs font-medium text-[#D4A853]">
              Common → Rare → Epic → Legendary R10 → Mythical
            </span>
          </div>

          <div
            role="tablist"
            aria-label={UI_COPY.systemsSection.ladderTitle[lang]}
            className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-5"
          >
            {GEAR_TIERS.map((tier, index) => {
              const isSelected = tier.id === selectedTierId;
              return (
                <button
                  key={tier.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedTierId(tier.id)}
                  className={`min-h-[56px] rounded-lg border p-3 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] ${
                    isSelected
                      ? 'border-[#D4A853] bg-[#1D1A14]'
                      : 'border-[#26262C] bg-[#0F0F13] hover:border-[#3A3A44]'
                  }`}
                >
                  <span className="font-mono-tabular block text-[11px] text-[#9E998E]">
                    0{index + 1} · {tier.cpMultiplier}
                  </span>
                  <span className="mt-0.5 block text-xs font-semibold text-[#F4F1EA] truncate">
                    {tier.tier[lang]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#26262C] pt-6 sm:grid-cols-3">
            <div>
              <p className="text-xs text-[#9E998E]">
                {lang === 'tr' ? 'Yükseltme Tavanı' : 'Upgrade Ceiling'}
              </p>
              <p className="font-mono-tabular mt-1 text-lg font-semibold text-[#F4F1EA]">
                {activeTier.rankCap}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#9E998E]">
                {lang === 'tr' ? 'Birincil Elde Etme Yolu' : 'Primary Acquisition Source'}
              </p>
              <p className="mt-1 text-sm font-medium text-[#D4A853]">
                {activeTier.source[lang]}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#9E998E]">
                {lang === 'tr' ? 'Sistem Rolü' : 'System Mechanics'}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#D8D3C8]">
                {activeTier.unlockNote[lang]}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {GAME_SYSTEMS.map((sys) => (
            <article
              key={sys.id}
              className="flex flex-col justify-between rounded-xl border border-[#26262C] bg-[#141418] p-6 sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#9E998E]">
                  <span className="font-mono-tabular font-semibold text-[#D4A853]">
                    {sys.index}. {sys.capMetric[lang]}
                  </span>
                </div>

                <h3 className="font-display mt-2 text-xl font-semibold text-[#F4F1EA]">
                  {sys.title[lang]}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#A9A398]">{sys.subtitle[lang]}</p>

                <p className="mt-4 text-sm leading-relaxed text-[#D8D3C8]">
                  {sys.summary[lang]}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-[#26262C] pt-4 text-sm leading-relaxed text-[#BDB7AC]">
                  {sys.mechanics[lang].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="font-mono-tabular mt-0.5 text-xs text-[#D4A853]">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
