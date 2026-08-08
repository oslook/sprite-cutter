export type Language = 'en' | 'zh';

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

  /** Landing page sections. */
  featuresTitle: string;
  customGrid: string;
  customGridDesc: string;
  smartTrimming: string;
  smartTrimmingDesc: string;
  instantZip: string;
  instantZipDesc: string;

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