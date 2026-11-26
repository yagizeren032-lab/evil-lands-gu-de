import { useMemo, useState } from 'react';
import { ArrowLeftRight, Eye, Search, Shield, X } from 'lucide-react';
import {
  CLASS_ARCHETYPES,
  HeroClass,
  ItemElement,
  ItemSlot,
  Lang,
  MYTHIC_ITEMS,
  MythicItem,
  UI_COPY,
} from '../data/evilLandsData';

interface MythicGearSectionProps {
  lang: Lang;
}

const CLASS_FILTERS: Array<'All' | HeroClass> = [
  'All',
  'Warrior',
  'Assassin',
  'Mage',
  'All Classes',
];
const SLOT_FILTERS: Array<'All' | ItemSlot> = [
  'All',
  'Weapon',
  'Armor',
  'Helm',
  'Boots',
  'Accessory',
];
const ELEMENT_FILTERS: Array<'All' | ItemElement> = [
  'All',
  'Fire',
  'Ice',
  'Electric',
  'Bleeding',
  'Poison / Vampire',
];

export function MythicGearSection({ lang }: MythicGearSectionProps) {
  const [selectedClass, setSelectedClass] = useState<'All' | HeroClass>('All');
  const [selectedSlot, setSelectedSlot] = useState<'All' | ItemSlot>('All');
  const [selectedElement, setSelectedElement] = useState<'All' | ItemElement>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [inspectedItem, setInspectedItem] = useState<MythicItem | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [showCompareModal, setShowCompareModal] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MYTHIC_ITEMS.filter((item) => {
      const classOk =
        selectedClass === 'All' ||
        item.heroClass === selectedClass ||
        (selectedClass !== 'All Classes' && item.heroClass === 'All Classes');
      const slotOk = selectedSlot === 'All' || item.slot === selectedSlot;
      const elementOk = selectedElement === 'All' || item.element === selectedElement;
      if (!classOk || !slotOk || !elementOk) return false;
      if (!q) return true;
      const hay = [
        item.baseLegendaryName,
        item.mythicalTitle[lang],
        item.heroClass,
        item.element,
        item.description[lang],
        item.keyStats[lang],
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [lang, searchQuery, selectedClass, selectedElement, selectedSlot]);

  const compareItems = useMemo(
    () => MYTHIC_ITEMS.filter((item) => compareIds.includes(item.id)),
    [compareIds],
  );

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 2) {
        return [prev[1], id];
      }
      return [...prev, id];
    });
  };

  const resetFilters = () => {
    setSelectedClass('All');
    setSelectedSlot('All');
    setSelectedElement('All');
    setSearchQuery('');
  };

  return (
    <section id="mythic-gear" className="border-b border-[#26262C] bg-[#0F0F13] py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-wider text-[#D4A853]">
            {UI_COPY.mythicSection.eyebrow[lang]}
          </p>
          <h2 className="font-display headline-balance mt-2 text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#F4F1EA]">
            {UI_COPY.mythicSection.title[lang]}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#A9A398]">
            {UI_COPY.mythicSection.description[lang]}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CLASS_ARCHETYPES.map((arch) => {
            const hasFailed = failedImages[arch.heroClass];
            return (
              <button
                key={arch.heroClass}
                type="button"
                onClick={() => setSelectedClass(arch.heroClass)}
                className={`group flex flex-col overflow-hidden rounded-xl border text-left transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] ${
                  selectedClass === arch.heroClass
                    ? 'border-[#D4A853] bg-[#181612]'
                    : 'border-[#26262C] bg-[#141418] hover:border-[#3A3A44]'
                }`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#26262C] bg-[#0B0B0D]">
                  {!hasFailed ? (
                    <img
                      src={arch.image}
                      alt={`${arch.heroClass} Mythical Gear`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [arch.heroClass]: true }))
                      }
                      className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-[#141418]">
                      <Shield className="h-10 w-10 text-[#D4A853]/70 mb-2" aria-hidden="true" />
                      <span className="font-display text-sm text-[#D8D3C8]">{arch.heroClass}</span>
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-lg font-semibold text-[#F4F1EA]">
                      {arch.heroClass}
                    </span>
                    <span className="text-xs text-[#D4A853]">{arch.role[lang]}</span>
                  </div>
                  <p className="mt-2 font-mono-tabular text-[11px] text-[#9E998E]">
                    {arch.signatureItems}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#BDB7AC]">
                    {arch.mythicFocus[lang]}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-10 space-y-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label={lang === 'tr' ? 'Sınıf Filtresi' : 'Class Filter'}
              className="flex flex-wrap items-center gap-1 rounded-lg border border-[#26262C] bg-[#141418] p-1"
            >
              {CLASS_FILTERS.map((cls) => {
                const active = selectedClass === cls;
                return (
                  <button
                    key={cls}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedClass(cls)}
                    className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] ${
                      active
                        ? 'bg-[#D4A853] text-[#0B0B0D]'
                        : 'text-[#A9A398] hover:text-[#F4F1EA] hover:bg-[#1C1C22]'
                    }`}
                  >
                    {cls === 'All'
                      ? UI_COPY.mythicSection.allClasses[lang]
                      : cls === 'All Classes'
                      ? lang === 'tr'
                        ? 'Ortak Sınıf'
                        : 'Shared Class'
                      : cls}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9E998E]"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  lang === 'tr'
                    ? 'Eşya adı ara (örn. Cataclysm, Ice Finger)...'
                    : 'Search real items (e.g. Cataclysm, Ice Finger)...'
                }
                aria-label={lang === 'tr' ? 'Eşya ara' : 'Search items'}
                className="min-h-[40px] w-full rounded-lg border border-[#26262C] bg-[#141418] pl-10 pr-8 py-2 text-xs text-[#F4F1EA] placeholder:text-[#7E7970] focus:border-[#D4A853] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={lang === 'tr' ? 'Temizle' : 'Clear'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#9E998E] hover:text-[#F4F1EA] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <div
                role="tablist"
                aria-label={lang === 'tr' ? 'Yuva Filtresi' : 'Slot Filter'}
                className="flex flex-wrap items-center gap-1 rounded-lg border border-[#26262C] bg-[#141418] p-1"
              >
                {SLOT_FILTERS.map((slot) => {
                  const active = selectedSlot === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedSlot(slot)}
                      className={`min-h-[36px] rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                        active
                          ? 'bg-[#26262E] text-[#F4F1EA]'
                          : 'text-[#A9A398] hover:text-[#F4F1EA] hover:bg-[#1C1C22]'
                      }`}
                    >
                      {slot === 'All'
                        ? UI_COPY.mythicSection.allSlots[lang]
                        : UI_COPY.mythicSection.slotLabels[slot][lang]}
                    </button>
                  );
                })}
              </div>

              <div
                role="tablist"
                aria-label={lang === 'tr' ? 'Element Filtresi' : 'Element Filter'}
                className="flex flex-wrap items-center gap-1 rounded-lg border border-[#26262C] bg-[#141418] p-1"
              >
                {ELEMENT_FILTERS.map((elem) => {
                  const active = selectedElement === elem;
                  return (
                    <button
                      key={elem}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedElement(elem)}
                      className={`min-h-[36px] rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                        active
                          ? 'bg-[#26262E] text-[#D4A853]'
                          : 'text-[#A9A398] hover:text-[#F4F1EA] hover:bg-[#1C1C22]'
                      }`}
                    >
                      {elem === 'All'
                        ? UI_COPY.mythicSection.allElements[lang]
                        : UI_COPY.mythicSection.elementLabels[elem][lang]}
                    </button>
                  );
                })}
              </div>
            </div>

            {compareItems.length > 0 && (
              <div className="flex items-center gap-3 rounded-lg border border-[#D4A853]/40 bg-[#141418] px-4 py-2">
                <span className="font-mono-tabular text-xs text-[#D8D3C8]">
                  {UI_COPY.mythicSection.compareTrayTitle[lang]}: {compareItems.length}/2
                </span>
                <button
                  type="button"
                  disabled={compareItems.length < 2}
                  onClick={() => setShowCompareModal(true)}
                  className="min-h-[34px] rounded bg-[#D4A853] px-3 py-1 text-xs font-semibold text-[#0B0B0D] whitespace-nowrap shrink-0 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  {UI_COPY.mythicSection.compareNow[lang]}
                </button>
                <button
                  type="button"
                  onClick={() => setCompareIds([])}
                  className="min-h-[34px] text-xs text-[#9E998E] hover:text-[#F4F1EA] cursor-pointer"
                >
                  {UI_COPY.mythicSection.clearCompare[lang]}
                </button>
              </div>
            )}
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="mt-8 rounded-xl border border-[#26262C] bg-[#141418] p-10 text-center">
            <p className="text-sm text-[#A9A398]">
              {lang === 'tr'
                ? 'Seçili filtrelere uygun gerçek oyun içi eşya bulunamadı.'
                : 'No real in-game items match the selected filters.'}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 min-h-[40px] rounded-md border border-[#D4A853]/60 px-4 py-2 text-xs font-semibold text-[#D4A853] hover:bg-[#D4A853]/10 cursor-pointer"
            >
              {UI_COPY.updatesSection.resetFilter[lang]}
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {filteredItems.map((item) => {
              const isCompared = compareIds.includes(item.id);
              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-xl border border-[#26262C] bg-[#141418] p-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#9E998E]">
                      <span className="font-semibold text-[#D4A853]">{item.heroClass}</span>
                      <span aria-hidden="true">·</span>
                      <span>{UI_COPY.mythicSection.slotLabels[item.slot][lang]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{UI_COPY.mythicSection.elementLabels[item.element][lang]}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular">{item.evolutionStage}</span>
                    </div>

                    <h3 className="font-display mt-2 text-lg font-semibold text-[#F4F1EA]">
                      {item.mythicalTitle[lang]}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#A9A398]">
                      {item.description[lang]}
                    </p>

                    <dl className="mt-4 space-y-2 border-t border-[#26262C] pt-4 text-xs">
                      <div>
                        <dt className="text-[#9E998E]">
                          {lang === 'tr' ? 'Temel Legendary Eşya' : 'Base Legendary Item'}
                        </dt>
                        <dd className="mt-0.5 font-medium text-[#F4F1EA]">
                          {item.baseLegendaryName}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#9E998E]">
                          {lang === 'tr' ? 'Öne Çıkan Stat & Etki' : 'Key Stats & Scaling'}
                        </dt>
                        <dd className="mt-0.5 text-[#D8D3C8]">{item.keyStats[lang]}</dd>
                      </div>
                      <div>
                        <dt className="text-[#9E998E]">
                          {UI_COPY.mythicSection.dropSourceLabel[lang]}
                        </dt>
                        <dd className="mt-0.5 text-[#BDB7AC]">{item.dropSource[lang]}</dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-6 flex items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setInspectedItem(item)}
                      className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-md bg-[#D4A853] px-4 py-2 text-xs font-semibold text-[#0B0B0D] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E2BA6B] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F1EA]"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{UI_COPY.mythicSection.inspectBtn[lang]}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleCompare(item.id)}
                      className={`inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-md border px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] ${
                        isCompared
                          ? 'border-[#D4A853] bg-[#D4A853]/15 text-[#D4A853]'
                          : 'border-[#2E2E36] bg-[#1A1A20] text-[#D8D3C8] hover:border-[#D4A853]/60'
                      }`}
                    >
                      <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {isCompared
                          ? UI_COPY.mythicSection.compareRemove[lang]
                          : UI_COPY.mythicSection.compareAdd[lang]}
                      </span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {inspectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="inspect-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setInspectedItem(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[#2E2E36] bg-[#141418] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#26262C] pb-4">
              <div>
                <p className="text-xs text-[#D4A853]">
                  {inspectedItem.heroClass} · {UI_COPY.mythicSection.slotLabels[inspectedItem.slot][lang]} ·{' '}
                  {UI_COPY.mythicSection.elementLabels[inspectedItem.element][lang]}
                </p>
                <h3
                  id="inspect-modal-title"
                  className="font-display mt-1 text-xl sm:text-2xl font-semibold text-[#F4F1EA]"
                >
                  {inspectedItem.mythicalTitle[lang]}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setInspectedItem(null)}
                aria-label={UI_COPY.mythicSection.closeBtn[lang]}
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-md border border-[#2E2E36] text-[#A9A398] hover:text-[#F4F1EA] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#D8D3C8]">
              {inspectedItem.description[lang]}
            </p>

            <div className="mt-5 space-y-4 border-t border-[#26262C] pt-5 text-sm">
              <div>
                <p className="text-xs font-semibold text-[#D4A853]">
                  {UI_COPY.mythicSection.evolutionLabel[lang]}
                </p>
                <p className="mt-1 font-mono-tabular text-xs text-[#F4F1EA]">
                  {inspectedItem.baseLegendaryName} ({inspectedItem.evolutionStage})
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#D4A853]">
                  {lang === 'tr' ? 'Stat ve Ölçekleme' : 'Stats & Scaling'}
                </p>
                <p className="mt-1 text-[#D8D3C8]">{inspectedItem.keyStats[lang]}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#D4A853]">
                  {UI_COPY.mythicSection.runewordLabel[lang]}
                </p>
                <p className="mt-1 text-[#D8D3C8]">{inspectedItem.recommendedRuneword[lang]}</p>
                <p className="mt-1 text-xs text-[#A9A398]">{inspectedItem.skillSynergy[lang]}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#D4A853]">
                  {UI_COPY.mythicSection.dropSourceLabel[lang]}
                </p>
                <p className="mt-1 text-[#D8D3C8]">{inspectedItem.dropSource[lang]}</p>
              </div>
            </div>

            <div className="mt-7 flex justify-end">
              <button
                type="button"
                onClick={() => setInspectedItem(null)}
                className="min-h-[40px] rounded-md bg-[#D4A853] px-5 py-2 text-xs font-semibold text-[#0B0B0D] cursor-pointer"
              >
                {UI_COPY.mythicSection.closeBtn[lang]}
              </button>
            </div>
          </div>
        </div>
      )}

      {showCompareModal && compareItems.length === 2 && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="compare-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setShowCompareModal(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-[#2E2E36] bg-[#141418] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#26262C] pb-4">
              <h3 id="compare-modal-title" className="font-display text-xl font-semibold text-[#F4F1EA]">
                {UI_COPY.mythicSection.compareNow[lang]}
              </h3>
              <button
                type="button"
                onClick={() => setShowCompareModal(false)}
                aria-label={UI_COPY.mythicSection.closeBtn[lang]}
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-md border border-[#2E2E36] text-[#A9A398] hover:text-[#F4F1EA] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#26262C] text-xs text-[#9E998E]">
                    <th className="py-3 pr-4 font-medium">{lang === 'tr' ? 'Özellik' : 'Attribute'}</th>
                    {compareItems.map((item) => (
                      <th key={item.id} className="py-3 px-4 font-display text-sm font-semibold text-[#F4F1EA]">
                        {item.baseLegendaryName}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#26262C]">
                  <tr>
                    <td className="py-3 pr-4 text-xs text-[#9E998E]">{lang === 'tr' ? 'Sınıf & Yuva' : 'Class & Slot'}</td>
                    {compareItems.map((item) => (
                      <td key={item.id} className="py-3 px-4 text-[#D8D3C8]">
                        {item.heroClass} · {UI_COPY.mythicSection.slotLabels[item.slot][lang]}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-xs text-[#9E998E]">{lang === 'tr' ? 'Element' : 'Element'}</td>
                    {compareItems.map((item) => (
                      <td key={item.id} className="py-3 px-4 font-medium text-[#D4A853]">
                        {UI_COPY.mythicSection.elementLabels[item.element][lang]}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-xs text-[#9E998E]">{lang === 'tr' ? 'Ana Statlar' : 'Key Stats'}</td>
                    {compareItems.map((item) => (
                      <td key={item.id} className="py-3 px-4 text-xs text-[#F4F1EA]">
                        {item.keyStats[lang]}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-xs text-[#9E998E]">{UI_COPY.mythicSection.runewordLabel[lang]}</td>
                    {compareItems.map((item) => (
                      <td key={item.id} className="py-3 px-4 text-xs text-[#D8D3C8]">
                        {item.recommendedRuneword[lang]}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-xs text-[#9E998E]">{UI_COPY.mythicSection.dropSourceLabel[lang]}</td>
                    {compareItems.map((item) => (
                      <td key={item.id} className="py-3 px-4 text-xs text-[#A9A398]">
                        {item.dropSource[lang]}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
