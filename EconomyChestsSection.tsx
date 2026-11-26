import { useState } from 'react';
import {
  CHEST_TYPES,
  CURRENCY_GUIDES,
  HERO_ATTRIBUTES,
  Lang,
  UI_COPY,
} from '../data/evilLandsData';

interface EconomyChestsSectionProps {
  lang: Lang;
}

export function EconomyChestsSection({ lang }: EconomyChestsSectionProps) {
  const [activeCurrency, setActiveCurrency] = useState<'gems' | 'gold'>('gems');

  const selectedCurrency =
    CURRENCY_GUIDES.find((c) => c.id === activeCurrency) || CURRENCY_GUIDES[0];

  return (
    <section id="economy" className="border-b border-[#26262C] bg-[#0B0B0D] py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-wider text-[#D4A853]">
            {UI_COPY.economySection.eyebrow[lang]}
          </p>
          <h2 className="font-display headline-balance mt-2 text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#F4F1EA]">
            {UI_COPY.economySection.title[lang]}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#A9A398]">
            {UI_COPY.economySection.description[lang]}
          </p>
        </div>

        <div className="mt-10">
          <h3 className="font-display text-xl font-semibold text-[#F4F1EA]">
            {UI_COPY.economySection.chestsTitle[lang]}
          </h3>

          <div className="mt-4 overflow-hidden rounded-xl border border-[#26262C] bg-[#141418]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#26262C] bg-[#19191F] text-xs text-[#9E998E]">
                    <th className="py-3.5 px-5 font-medium">
                      {lang === 'tr' ? 'Sandık Adı' : 'Chest Name'}
                    </th>
                    <th className="py-3.5 px-5 font-medium">
                      {lang === 'tr' ? 'Kazanma Yolu' : 'Acquisition'}
                    </th>
                    <th className="py-3.5 px-5 font-medium">
                      {lang === 'tr' ? 'Efsanevi Eşya' : 'Legendary Item'}
                    </th>
                    <th className="py-3.5 px-5 font-medium">
                      {lang === 'tr' ? 'Efsanevi Materyal' : 'Legendary Mat'}
                    </th>
                    <th className="py-3.5 px-5 font-medium">
                      {lang === 'tr' ? 'İçerik & Tavsiye' : 'Contents & Verdict'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#26262C]">
                  {CHEST_TYPES.map((chest) => (
                    <tr
                      key={chest.id}
                      className="transition-colors duration-150 hover:bg-[#1A1A21]"
                    >
                      <td className="py-4 px-5 align-top">
                        <span className="font-medium text-[#F4F1EA]">
                          {lang === 'tr' ? chest.trName : chest.name}
                        </span>
                        <span className="mt-0.5 block text-xs text-[#D4A853]">
                          {chest.tierLabel[lang]}
                        </span>
                      </td>
                      <td className="py-4 px-5 align-top text-xs leading-relaxed text-[#BDB7AC] max-w-[210px]">
                        {chest.acquisition[lang]}
                      </td>
                      <td className="font-mono-tabular py-4 px-5 align-top text-xs font-semibold text-[#F4F1EA]">
                        {chest.legendaryItemRate}
                      </td>
                      <td className="font-mono-tabular py-4 px-5 align-top text-xs font-semibold text-[#D4A853]">
                        {chest.legendaryMatRate}
                      </td>
                      <td className="py-4 px-5 align-top text-xs leading-relaxed text-[#D8D3C8] max-w-[300px]">
                        <p>{chest.contents[lang]}</p>
                        <p className="mt-1 text-[#9E998E]">{chest.verdict[lang]}</p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="mt-12 rounded-xl border border-[#26262C] bg-[#141418] p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-[#26262C] pb-5">
            <div>
              <h3 className="font-display text-xl font-semibold text-[#F4F1EA]">
                {UI_COPY.economySection.currenciesTitle[lang]}
              </h3>
              <p className="mt-1 text-xs text-[#9E998E]">
                {lang === 'tr'
                  ? 'Elmas (Gems) veya Altın (Gold) seçerek doğru harcama stratejisini inceleyin.'
                  : 'Switch between Gems (Diamonds) and Gold (Coins) to compare optimal spending rules.'}
              </p>
            </div>

            <div
              role="tablist"
              aria-label={UI_COPY.economySection.currenciesTitle[lang]}
              className="flex items-center gap-1 self-start rounded-lg border border-[#26262C] bg-[#0B0B0D] p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeCurrency === 'gems'}
                onClick={() => setActiveCurrency('gems')}
                className={`min-h-[38px] rounded-md px-4 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                  activeCurrency === 'gems'
                    ? 'bg-[#D4A853] text-[#0B0B0D]'
                    : 'text-[#A9A398] hover:text-[#F4F1EA]'
                }`}
              >
                {lang === 'tr' ? 'Elmas (Gems)' : 'Gems (Diamonds)'}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeCurrency === 'gold'}
                onClick={() => setActiveCurrency('gold')}
                className={`min-h-[38px] rounded-md px-4 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                  activeCurrency === 'gold'
                    ? 'bg-[#D4A853] text-[#0B0B0D]'
                    : 'text-[#A9A398] hover:text-[#F4F1EA]'
                }`}
              >
                {lang === 'tr' ? 'Altın / Para (Gold)' : 'Gold (Coins)'}
              </button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#D4A853]">
                {lang === 'tr' ? 'Nasıl Kazanılır?' : 'How to Earn'}
              </p>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#D8D3C8]">
                {selectedCurrency.howToEarn[lang].map((line, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="font-mono-tabular text-xs text-[#D4A853] mt-0.5">0{i + 1}.</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold tracking-wide text-[#6EE7B7]">
                {lang === 'tr' ? 'En Verimli Kullanım' : 'Best Uses'}
              </p>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#D8D3C8]">
                {selectedCurrency.bestUses[lang].map((line, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="font-mono-tabular text-xs text-[#6EE7B7] mt-0.5">+</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold tracking-wide text-[#FCA5A5]">
                {lang === 'tr' ? 'Yapılmaması Gerekenler' : 'Mistakes to Avoid'}
              </p>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#BDB7AC]">
                {selectedCurrency.avoidMistakes[lang].map((line, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="font-mono-tabular text-xs text-[#FCA5A5] mt-0.5">!</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10">
          <h3 className="font-display text-lg font-semibold text-[#F4F1EA]">
            {UI_COPY.economySection.attributesTitle[lang]}
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HERO_ATTRIBUTES.map((attr) => (
              <div
                key={attr.name}
                className="rounded-lg border border-[#26262C] bg-[#141418] p-5"
              >
                <p className="text-xs font-medium text-[#D4A853]">{attr.priority[lang]}</p>
                <h4 className="font-display mt-1 text-base font-semibold text-[#F4F1EA]">
                  {lang === 'tr' ? attr.trName : attr.name}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-[#A9A398]">{attr.effect[lang]}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
