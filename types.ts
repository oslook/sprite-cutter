export type Language = 'en' | 'zh' | 'zh-Hant' | 'ja' | 'ko' | 'es';

export type OutputFormat = 'png' | 'jpg';

export interface SliceConfig {
  rows: number;
  cols: number;
  format: OutputFormat;
  trimX: number;
  trimY: number;
}

export interface SlicedImage {
  id: number;
  url: string;
  blob: Blob;
  fileName: string;
}

/**
 * Animation settings. Deliberately separate from SliceConfig: that one is a
 * dependency of the debounced re-slice effect, so folding fps in here would
 * re-cut every cell on each keystroke in the frame rate field.
 */
export interface GifConfig {
  fps: number;
  loop: boolean;
}

/** A single question/answer pair rendered into the FAQ section. */
export interface FaqItem {
  q: string;
  a: string;
}

/** One card in the "use cases" section. */
export interface UseCaseItem {
  title: string;
  desc: string;
}

/** One numbered step, shared by the how-to section and the help modal. */
export interface StepItem {
  title: string;
  desc: string;
}

export interface Translations {
  /** Locale metadata, used for <html lang>, hreflang and meta tags. */
  htmlLang: string;
  /** This locale's own name, shown in the language picker. */
  languageName: string;
  metaTitle: string;
  metaDescription: string;

  title: string;
  subtitle: string;
  uploadTitle: string;
  uploadDesc: string;
  uploadHint: string;
  settings: string;
  rows: string;
  cols: string;
  format: string;
  trimSettings: string;
  trimX: string;
  trimY: string;
  slicePreview: string;
  downloadAll: string;
  /** Shorter forms for the mobile action bar, where two buttons share a row. */
  settingsShort: string;
  downloadAllShort: string;
  reset: string;
  replaceImage: string;
  startOver: string;
  dropToReplace: string;
  processing: string;
  noImage: string;
  generated: string;
  width: string;
  height: string;
  originalSize: string;
  sliceSize: string;
  avgSize: string;
  heroTitle: string;
  heroSubtitle: string;
  howToUse: string;
  gotIt: string;
  close: string;
  downloadSlice: string;

  /** Animated GIF export. */
  gifSection: string;
  fps: string;
  gifLoop: string;
  gifLoopForever: string;
  gifLoopOnce: string;
  gifPreview: string;
  play: string;
  pause: string;
  generateGif: string;
  encodingGif: string;
  downloadGif: string;
  gifReady: string;
  gifNeedsFrames: string;

  /** Landing page sections. */
  featuresTitle: string;
  customGrid: string;
  customGridDesc: string;
  smartTrimming: string;
  smartTrimmingDesc: string;
  instantZip: string;
  instantZipDesc: string;
  gifExport: string;
  gifExportDesc: string;

  howToTitle: string;
  howToSubtitle: string;
  steps: StepItem[];

  useCasesTitle: string;
  useCasesSubtitle: string;
  useCases: UseCaseItem[];

  privacyTitle: string;
  privacyBody: string;
  formatsTitle: string;
  formatsBody: string;

  faqTitle: string;
  faq: FaqItem[];

  footerNote: string;
  switchLanguage: string;
}