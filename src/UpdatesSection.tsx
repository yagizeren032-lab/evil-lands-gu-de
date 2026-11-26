import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Search, X } from 'lucide-react';
import {
  Lang,
  UI_COPY,
  UPDATE_CHRONICLES,
  UpdateCategory,
} from '../data/evilLandsData';

interface UpdatesSectionProps {
  lang: Lang;
}

const CATEGORIES: UpdateCategory[] = ['all', 'gear', 'runes', 'events', 'world'];

export function UpdatesSection({ lang }: UpdatesSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<UpdateCategory>('all');
  const [query, setQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string>(UPDATE_CHRONICLES[0].id);

  const filteredUpdates = useMemo(() => {
    const q = query.trim().toLowerCase();
    return UPDATE_CHRONICLES.filter((entry) => {
      const matchesCat = selectedCategory === 'all' || entry.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;

      const haystack = [
        entry.version,
        entry.title[lang],
        entry.summary[lang],
        entry.era[lang],
        ...entry.whatImproved[lang],
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [lang, query, selectedCategory]);

  const handleReset = () => {
    setSelectedCategory('all');
    setQuery('');
  };

  return (
    <section id="updates" className="border-b border-[#26262C] bg-[#0B0B0D] py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-wider text-[#D4A853]">
            {UI_COPY.updatesSection.eyebrow[lang]}
          </p>
          <h2 className="font-display headline-balance mt-2 text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#F4F1EA]">
            {UI_COPY.updatesSection.title[lang]}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#A9A398]">
            {UI_COPY.updatesSection.description[lang]}
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label={lang === 'tr' ? 'Güncelleme Kategorileri' : 'Patch Categories'}
            className="flex flex-wrap items-center gap-1 rounded-lg border border-[#26262C] bg-[#141418] p-1"
          >
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] ${
                    active
                      ? 'bg-[#D4A853] text-[#0B0B0D]'
                      : 'text-[#A9A398] hover:text-[#F4F1EA] hover:bg-[#1C1C22]'
                  }`}
                >
                  {UI_COPY.updatesSection.filters[cat][lang]}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9E998E]"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={UI_COPY.updatesSection.searchPlaceholder[lang]}
              aria-label={UI_COPY.updatesSection.searchPlaceholder[lang]}
              className="min-h-[42px] w-full rounded-lg border border-[#26262C] bg-[#141418] pl-10 pr-9 py-2 text-sm text-[#F4F1EA] placeholder:text-[#7E7970] focus:border-[#D4A853] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={lang === 'tr' ? 'Aramayı temizle' : 'Clear search'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[#9E998E] hover:text-[#F4F1EA] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {filteredUpdates.length === 0 ? (
          <div className="mt-8 rounded-lg border border-[#26262C] bg-[#141418] p-10 text-center">
            <p className="text-sm text-[#A9A398]">{UI_COPY.updatesSection.emptyState[lang]}</p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-4 min-h-[40px] rounded-md border border-[#D4A853]/60 px-4 py-2 text-xs font-semibold text-[#D4A853] hover:bg-[#D4A853]/10 transition-colors cursor-pointer"
            >
              {UI_COPY.updatesSection.resetFilter[lang]}
            </button>
          </div>
        ) : (
          <div className="mt-8 divide-y divide-[#26262C] rounded-xl border border-[#26262C] bg-[#141418]">
            {filteredUpdates.map((entry) => {
              const isOpen = expandedId === entry.id;
              return (
                <article key={entry.id} className="p-6 sm:p-7">
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div className="max-w-3xl">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#9E998E]">
                        <span className="font-mono-tabular font-semibold text-[#D4A853]">
                          {entry.index}. {entry.version}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{entry.era[lang]}</span>
                        <span aria-hidden="true">·</span>
                        <span>{entry.categoryLabel[lang]}</span>
                      </div>

                      <h3 className="font-display mt-2 text-lg sm:text-xl font-semibold text-[#F4F1EA]">
                        {entry.title[lang]}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-[#BDB7AC]">
                        {entry.summary[lang]}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? '' : entry.id)}
                      aria-expanded={isOpen}
                      className="inline-flex min-h-[40px] items-center gap-2 self-start rounded-md border border-[#2E2E36] bg-[#1A1A20] px-4 py-2 text-xs font-medium text-[#F4F1EA] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#D4A853]/60 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853]"
                    >
                      <span>
                        {isOpen
                          ? lang === 'tr'
                            ? 'Detayı Gizle'
                            : 'Hide Details'
                          : lang === 'tr'
                          ? 'Gelişmeleri Gör'
                          : 'Inspect Changes'}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="h-3.5 w-3.5 text-[#D4A853]" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5 text-[#D4A853]" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  {isOpen && (
                    <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#26262C] pt-6 lg:grid-cols-12">
                      <div className="lg:col-span-7">
                        <p className="text-xs font-semibold tracking-wide text-[#D4A853]">
                          {lang === 'tr' ? 'Öne Çıkan Gelişmeler' : 'Key Improvements'}
                        </p>
                        <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#D8D3C8]">
                          {entry.whatImproved[lang].map((point, idx) => (
                            <li key={idx} className="flex items-start gap-2.5">
                              <span className="font-mono-tabular mt-0.5 text-xs text-[#D4A853]">
                                0{idx + 1}.
                              </span>
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="lg:col-span-5 grid grid-cols-1 gap-4">
                        <div className="border-b border-[#26262C] pb-3">
                          <p className="text-xs font-medium text-[#9E998E]">
                            {UI_COPY.updatesSection.beforeLabel[lang]} · {entry.beforeAfter.label[lang]}
                          </p>
                          <p className="mt-1 text-sm text-[#A9A398]">
                            {entry.beforeAfter.before[lang]}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-[#D4A853]">
                            {UI_COPY.updatesSection.afterLabel[lang]} · {entry.beforeAfter.label[lang]}
                          </p>
                          <p className="mt-1 text-sm font-medium text-[#F4F1EA]">
                            {entry.beforeAfter.after[lang]}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
