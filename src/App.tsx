/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { EconomyChestsSection } from './components/EconomyChestsSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MapsSection } from './components/MapsSection';
import { MythicGearSection } from './components/MythicGearSection';
import { SystemsSection } from './components/SystemsSection';
import { UpdatesSection } from './components/UpdatesSection';
import { Lang, UI_COPY } from './data/evilLandsData';

export default function App() {
  const [lang, setLang] = useState<Lang>('tr');

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'tr' ? 'en' : 'tr'));
  };

  return (
    <div className="min-h-screen bg-[#0B0B0D] text-[#F4F1EA]">
      <Header lang={lang} onToggleLang={handleToggleLang} />

      <main>
        <HeroSection lang={lang} />
        <UpdatesSection lang={lang} />
        <MythicGearSection lang={lang} />
        <EconomyChestsSection lang={lang} />
        <SystemsSection lang={lang} />
        <MapsSection lang={lang} />
      </main>

      <footer className="border-t border-[#26262C] bg-[#0B0B0D] py-10">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-sm font-semibold text-[#F4F1EA]">
              {UI_COPY.brand}
            </p>
            <p className="mt-1 text-xs text-[#9E998E]">{UI_COPY.footer.note[lang]}</p>
          </div>

          <div className="flex items-center gap-6 text-xs text-[#A9A398]">
            <button
              type="button"
              onClick={handleToggleLang}
              className="hover:text-[#F4F1EA] transition-colors cursor-pointer"
            >
              {lang === 'tr' ? 'English (EN)' : 'Türkçe (TR)'}
            </button>
            <a
              href="#top"
              className="hover:text-[#F4F1EA] transition-colors whitespace-nowrap shrink-0"
            >
              {UI_COPY.footer.backToTop[lang]}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
