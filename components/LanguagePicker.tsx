import React, { useEffect, useRef, useState } from 'react';
import { Languages, Check } from 'lucide-react';
import { Language, Translations } from '../types';
import { LANGUAGES, TEXTS, localePath } from '../i18n';

interface LanguagePickerProps {
  lang: Language;
  texts: Translations;
}

/**
 * Locale menu. The entries are real links so every locale stays crawlable and
 * shareable, which a client-side switcher would have cost us.
 */
const LanguagePicker: React.FC<LanguagePickerProps> = ({ lang, texts }) => {
  const [isOpen, setIsOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const onPointerDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setIsOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-label={texts.switchLanguage}
        className="inline-flex items-center gap-1.5 px-2.5 py-2 text-sm font-semibold text-gray-700 hover:text-indigo-700 hover:bg-indigo-50 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
      >
        <Languages size={18} />
        <span className="hidden sm:inline">{texts.languageName}</span>
      </button>

      {isOpen && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-44 bg-white rounded-xl shadow-lg border border-gray-200 py-1 z-50"
        >
          {LANGUAGES.map((code) => {
            const isCurrent = code === lang;
            return (
              <a
                key={code}
                role="menuitem"
                href={localePath(code)}
                hrefLang={TEXTS[code].htmlLang}
                lang={TEXTS[code].htmlLang}
                aria-current={isCurrent ? 'page' : undefined}
                className={`flex items-center justify-between gap-2 px-3.5 py-2 text-sm transition-colors ${
                  isCurrent
                    ? 'font-semibold text-indigo-700 bg-indigo-50'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                {TEXTS[code].languageName}
                {isCurrent && <Check size={15} aria-hidden="true" />}
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default LanguagePicker;