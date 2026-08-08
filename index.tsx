import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { TEXTS, languageFromPath } from './i18n';
import './styles.css';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Could not find root element to mount to');
}

const lang = languageFromPath(window.location.pathname);
const app = (
  <React.StrictMode>
    <App lang={lang} texts={TEXTS[lang]} />
  </React.StrictMode>
);

// The shell is prerendered at build time, so attach to it instead of throwing
// it away — falls back to a fresh render during dev.
if (rootElement.hasChildNodes()) {
  ReactDOM.hydrateRoot(rootElement, app);
} else {
  ReactDOM.createRoot(rootElement).render(app);
}