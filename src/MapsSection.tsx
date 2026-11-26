import { useMemo, useState } from 'react';
import { Lang, REALM_MAPS, UI_COPY } from '../data/evilLandsData';

interface MapsSectionProps {
  lang: Lang;
}

type RealmTierFilter = 'all' | 'early' | 'mid' | 'endgame';

export function MapsSection({ lang }: MapsSectionProps) {
  const [tierFilter, setTierFilter] = useState<RealmTierFilter>('all');

  const visibleMaps = useMemo(() => {
    if (tierFilter === 'all') return REALM_MAPS;
    if (tierFilter === 'early') {
      return REALM_MAPS.filter((m) => ['01', '02', '03', '04'].includes(m.order));
    }
    if (tierFilter === 'mid') {
      return REALM_MAPS.filter((m) => ['05', '06', '07', '08', '09'].includes(m.order));
    }
    return REALM_MAPS.filter((m) => ['10', '11', '12', '13', 'PvP'].includes(m.order));
  }, [tierFilter]);

  const filterLabels: Record<RealmTierFilter, { tr: string; en: string }> = {
    all: { tr: 'Tüm Bölgeler (14)', en: 'All Realms (14)' },
    early: { tr: 'Başlangıç (01–04)', en: 'Early Game (01–04)' },
    mid: { tr: 'Orta Aşama (05–09)', en: 'Mid Game (05–09)' },
    endgame: { tr: 'Endgame & PvP (10–13)', en: 'Endgame & PvP (10–13)' },
  };

  return (
    <section id="maps" className="bg-[#0F0F13] py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-[#D4A853]">
              {UI_COPY.mapsSection.eyebrow[lang]}
            </p>
            <h2 className="font-display headline-balance mt-2 text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#F4F1EA]">
              {UI_COPY.mapsSection.title[lang]}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#A9A398]">
              {UI_COPY.mapsSection.description[lang]}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={lang === 'tr' ? 'Bölge Aşamaları' : 'Realm Brackets'}
            className="flex flex-wrap items-center gap-1 self-start rounded-lg border border-[#26262C] bg-[#141418] p-1"
          >
            {(['all', 'early', 'mid', 'endgame'] as RealmTierFilter[]).map((key) => {
              const active = tierFilter === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTierFilter(key)}
                  className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] ${
                    active
                      ? 'bg-[#D4A853] text-[#0B0B0D]'
                      : 'text-[#A9A398] hover:text-[#F4F1EA] hover:bg-[#1C1C22]'
                  }`}
                >
                  {filterLabels[key][lang]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-xl border border-[#26262C] bg-[#141418]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#26262C] bg-[#19191F] text-xs text-[#9E998E]">
                  <th className="py-3.5 px-5 font-medium">{UI_COPY.mapsSection.columns.order[lang]}</th>
                  <th className="py-3.5 px-5 font-medium">{UI_COPY.mapsSection.columns.name[lang]}</th>
                  <th className="py-3.5 px-5 font-medium">{UI_COPY.mapsSection.columns.cp[lang]}</th>
                  <th className="py-3.5 px-5 font-medium">{UI_COPY.mapsSection.columns.boss[lang]}</th>
                  <th className="py-3.5 px-5 font-medium">{UI_COPY.mapsSection.columns.drops[lang]}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#26262C]">
                {visibleMaps.map((realm) => (
                  <tr
                    key={realm.name}
                    className="transition-colors duration-150 hover:bg-[#1A1A21]"
                  >
                    <td className="font-mono-tabular py-4 px-5 text-xs font-semibold text-[#D4A853]">
                      {realm.order}
                    </td>
                    <td className="py-4 px-5">
                      <span className="font-medium text-[#F4F1EA]">{realm.name}</span>
                      <span className="mt-0.5 block text-xs text-[#9E998E]">
                        {realm.unlockRequirement[lang]}
                      </span>
                    </td>
                    <td className="font-mono-tabular py-4 px-5 text-xs text-[#D8D3C8]">
                      {realm.cpRange}
                    </td>
                    <td className="py-4 px-5 text-xs text-[#BDB7AC]">{realm.bossName}</td>
                    <td className="py-4 px-5 text-xs leading-relaxed text-[#D8D3C8]">
                      {realm.primaryDrops[lang]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
