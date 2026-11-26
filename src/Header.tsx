import { Globe } from 'lucide-react';
import { Lang, UI_COPY } from '../data/evilLandsData';

interface HeaderProps {
  lang: Lang;
  onToggleLang: () => void;
}

export function Header({ lang, onToggleLang }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#26262C] bg-[#0B0B0D]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
        <a
          href="#top"
          className="font-display text-lg font-semibold tracking-wide text-[#F4F1EA] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] rounded-sm"
        >
          {UI_COPY.brand}
        </a>

        <nav
          aria-label={lang === 'tr' ? 'Ana Gezinme' : 'Primary Navigation'}
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#A9A398]"
        >
          <a
            href="#updates"
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#F4F1EA] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] rounded-sm"
          >
            {UI_COPY.nav.updates[lang]}
          </a>
          <a
            href="#mythic-gear"
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#F4F1EA] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] rounded-sm"
          >
            {UI_COPY.nav.mythics[lang]}
          </a>
          <a
            href="#economy"
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#F4F1EA] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] rounded-sm"
          >
            {UI_COPY.nav.economy[lang]}
          </a>
          <a
            href="#systems"
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#F4F1EA] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] rounded-sm"
          >
            {UI_COPY.nav.systems[lang]}
          </a>
          <a
            href="#maps"
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#F4F1EA] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] rounded-sm"
          >
            {UI_COPY.nav.maps[lang]}
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={lang === 'tr' ? 'Switch language to English' : 'Dili Türkçeye çevir'}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-[#D4A853]/50 bg-[#141418] px-4 py-2 text-xs font-semibold tracking-wide text-[#F4F1EA] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#D4A853] hover:bg-[#1C1C22] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] cursor-pointer"
          >
            <Globe className="h-3.5 w-3.5 text-[#D4A853]" aria-hidden="true" />
            <span>{lang === 'tr' ? 'TR / EN' : 'EN / TR'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
