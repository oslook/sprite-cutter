import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { TEXTS } from './i18n';
import { Language } from './types';

/** Renders the landing view for one locale into static markup. */
export const render = (lang: Language): string =>
  renderToString(
    <React.StrictMode>
      <App lang={lang} texts={TEXTS[lang]} />
    </React.StrictMode>,
  );