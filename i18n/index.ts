import { Language, Translations } from '../types';
import en from './en';
import zh from './zh';
import zhHant from './zh-Hant';
import ja from './ja';
import ko from './ko';
import es from './es';

export const DEFAULT_LANGUAGE: Language = 'en';

export const LANGUAGES: Language[] = ['en', 'zh', 'zh-Hant', 'ja', 'ko', 'es'];

export const TEXTS: Record<Language, Translations> = {
  en,
  zh,
  'zh-Hant': zhHant,
  ja,
  ko,
  es,
};

/**
 * Path prefix for a locale. English is served from the root so existing
 * links keep working; every other locale gets its own subdirectory.
 */
export const localePath = (lang: Language): string =>
  lang === DEFAULT_LANGUAGE ? '/' : `/${lang}/`;

/** Derives the locale from a pathname such as `/zh/` or `/`. */
export const languageFromPath = (pathname: string): Language => {
  const segment = pathname.split('/').filter(Boolean)[0];
  return LANGUAGES.includes(segment as Language)
    ? (segment as Language)
    : DEFAULT_LANGUAGE;
};

export { en, zh, zhHant, ja, ko, es };