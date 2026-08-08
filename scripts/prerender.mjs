/**
 * Prerenders one static HTML document per locale.
 *
 * Run after `vite build` (client) and `vite build --ssr`. The client build
 * leaves `dist/index.html` with an `<!--app-html-->` placeholder and the
 * hashed asset tags already injected; we render the app for each locale,
 * rewrite the head, and write the result to its own directory.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const distDir = path.join(root, 'dist');

const { render } = await import(
  path.join(root, 'dist-ssr', 'entry-server.js')
);
const { TEXTS, LANGUAGES, DEFAULT_LANGUAGE, localePath } = await import(
  path.join(root, 'dist-ssr', 'i18n.js')
);

/**
 * Canonical origin for canonical/hreflang/sitemap URLs. Set SITE_URL in the
 * environment (or a .env file) — these tags are worse than useless when they
 * point at the wrong host, so we fail the build rather than guess.
 */
const SITE_URL = (() => {
  const raw = process.env.SITE_URL?.trim();
  if (!raw) {
    console.error(
      '\nSITE_URL is not set.\n' +
        'Set it to the origin this site is deployed under, e.g.\n' +
        '  SITE_URL=https://example.com npm run build\n' +
        'or add SITE_URL=https://example.com to a .env file.\n',
    );
    process.exit(1);
  }
  let parsed;
  try {
    parsed = new URL(raw);
  } catch {
    console.error(`\nSITE_URL is not a valid URL: ${raw}\n`);
    process.exit(1);
  }
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    console.error(`\nSITE_URL must be http(s): ${raw}\n`);
    process.exit(1);
  }
  // Normalise to an origin with no trailing slash; localePath supplies it.
  return parsed.origin;
})();

const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');

const SEO_BLOCK = /<!--seo-start-->[\s\S]*?<!--seo-end-->/;
if (!SEO_BLOCK.test(template)) {
  console.error(
    '\nCould not find the <!--seo-start--> / <!--seo-end--> markers in ' +
      'dist/index.html. They must survive the client build for per-locale ' +
      'meta tags to be injected.\n',
  );
  process.exit(1);
}

const escapeAttr = (value) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const alternates = [
  ...LANGUAGES.map(
    (lang) =>
      `  <link rel="alternate" hreflang="${TEXTS[lang].htmlLang}" href="${SITE_URL}${localePath(lang)}" />`,
  ),
  `  <link rel="alternate" hreflang="x-default" href="${SITE_URL}${localePath(DEFAULT_LANGUAGE)}" />`,
].join('\n');

for (const lang of LANGUAGES) {
  const texts = TEXTS[lang];
  const url = `${SITE_URL}${localePath(lang)}`;
  const title = escapeAttr(texts.metaTitle);
  const description = escapeAttr(texts.metaDescription);

  const head = [
    `  <title>${title}</title>`,
    `  <meta name="description" content="${description}" />`,
    `  <link rel="canonical" href="${url}" />`,
    alternates,
    `  <meta property="og:type" content="website" />`,
    `  <meta property="og:title" content="${title}" />`,
    `  <meta property="og:description" content="${description}" />`,
    `  <meta property="og:url" content="${url}" />`,
    `  <meta property="og:locale" content="${texts.htmlLang.replace('-', '_')}" />`,
    `  <meta name="twitter:card" content="summary_large_image" />`,
    `  ${buildFaqSchema(texts, url)}`,
  ].join('\n');

  const html = template
    .replace(SEO_BLOCK, head)
    .replace(/<html lang="[^"]*">/, `<html lang="${texts.htmlLang}">`)
    .replace('<!--app-html-->', render(lang));

  const outDir =
    lang === DEFAULT_LANGUAGE ? distDir : path.join(distDir, lang);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html);
  console.log(`prerendered ${localePath(lang)}`);
}

writeSitemap();
writeRobots();
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });

function buildFaqSchema(texts, url) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: texts.htmlLang,
    url,
    mainEntity: texts.faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
  return `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`;
}

function writeSitemap() {
  const today = new Date().toISOString().slice(0, 10);
  const urls = LANGUAGES.map((lang) => {
    const links = LANGUAGES.map(
      (alt) =>
        `      <xhtml:link rel="alternate" hreflang="${TEXTS[alt].htmlLang}" href="${SITE_URL}${localePath(alt)}" />`,
    ).join('\n');
    return `  <url>\n    <loc>${SITE_URL}${localePath(lang)}</loc>\n    <lastmod>${today}</lastmod>\n${links}\n  </url>`;
  }).join('\n');

  fs.writeFileSync(
    path.join(distDir, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`,
  );
}

function writeRobots() {
  fs.writeFileSync(
    path.join(distDir, 'robots.txt'),
    `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
  );
}