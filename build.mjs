/* ═══════════════════════════════════════════════════════════
   CLEFS v4 — mini générateur de site statique (aucune dépendance)
   Assemble src/partials + src/pages → pages HTML à la racine.
   Usage : node build.mjs
   ═══════════════════════════════════════════════════════════ */
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

const SITE_URL = 'https://association-laclefs.fr'; // à ajuster au domaine final
const read = p => readFileSync(new URL(p, import.meta.url), 'utf8');

const ICONS = {
  arrow: '<path d="M5 12h14M13 5l7 7-7 7"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  checkc: '<circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/>',
  box: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
  truck: '<path d="M1 4h14v12H1zM15 9h4l4 4v3h-8"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',
  sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
  tool: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/>',
  leaf: '<path d="M11 20A7 7 0 0 1 4 13c0-6 6-10 16-10 0 10-4 17-9 17z"/><path d="M4 21c3-5 6-8 11-11"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  home: '<path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
  brief: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2M2 13h20"/>',
  key: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="m10.7 12.3 9.8-9.8M17 6l3 3M14.5 8.5l2 2"/>',
  building: '<path d="M3 21h18M5 21V5l7-3 7 3v16M9 9h1M14 9h1M9 13h1M14 13h1M10 21v-4h4v4"/>',
  hand: '<path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.9-3.9a3 3 0 0 0-4.2 0l-.9.9a1 1 0 1 1-3-3l2.8-2.8a5.8 5.8 0 0 1 7.1-.9l.5.3a2 2 0 0 0 1.4.3L21 4"/><path d="m21 3 1 11h-2M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3M3 4h8"/>',
  recycle: '<path d="M7 19H4.8a1.8 1.8 0 0 1-1.6-2.7L7.2 9.5M11 19h8.2a1.8 1.8 0 0 0 1.6-2.7l-1.2-2.1M14 16l-3 3 3 3M8.3 13.6 7.2 9.5 3.1 10.6M9.3 5.7 10.4 3.8a1.8 1.8 0 0 1 3.1 0l4 7.1M13.4 10.4l4.1 1.1 1.1-4.1"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  tag: '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z"/><circle cx="7" cy="7" r="1.5"/>',
  send: '<path d="m22 2-11 11M22 2l-7 20-4-9-9-4z"/>',
  eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
  coin: '<circle cx="12" cy="12" r="10"/><path d="M15 9.4A3.5 3.5 0 0 0 12 8c-2 0-3 1-3 2.2 0 3 6 1.6 6 4.6 0 1.2-1 2.2-3 2.2a3.6 3.6 0 0 1-3-1.4M12 6v2M12 16v2"/>',
};
export const icon = (name, cls = '') =>
  `<svg${cls ? ` class="${cls}"` : ''} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] ?? ''}</svg>`;

const NAV = [
  ['index', 'Accueil', 'index.html'],
  ['services', 'Nos services', 'services.html'],
  ['association', "L'association", 'association.html'],
  ['engager', "S'engager", 'engager.html'],
  ['contact', 'Contact', 'contact.html'],
];

const partials = {
  head: read('./src/partials/head.html'),
  header: read('./src/partials/header.html'),
  footer: read('./src/partials/footer.html'),
};

const pagesDir = new URL('./src/pages/', import.meta.url);
const files = readdirSync(pagesDir).filter(f => f.endsWith('.html'));

for (const file of files) {
  let src = readFileSync(new URL(file, pagesDir), 'utf8');
  const m = src.match(/^<!--meta\s*([\s\S]*?)-->\s*/);
  const meta = m ? JSON.parse(m[1]) : {};
  src = m ? src.slice(m[0].length) : src;
  const slug = file.replace('.html', '');
  const path = slug === 'index' ? '' : file;

  const navLinks = (cls = '') => NAV.map(([key, label, href]) =>
    `<a href="${href}"${key === (meta.nav ?? slug) ? ' aria-current="page"' : ''}${cls}>${label}</a>`).join('\n      ');

  let html = `<!DOCTYPE html>\n<html lang="fr">\n${partials.head}\n<body>\n${partials.header}\n<main id="contenu">\n${src}\n</main>\n${partials.footer}\n</body>\n</html>\n`;
  html = html
    .replaceAll('{{navLinks}}', navLinks())
    .replaceAll('{{title}}', meta.title ?? 'CLEFS')
    .replaceAll('{{description}}', meta.description ?? '')
    .replaceAll('{{url}}', `${SITE_URL}/${path}`)
    .replaceAll('{{extraHead}}', meta.jsonld ? `<script type="application/ld+json">${JSON.stringify(meta.jsonld)}</script>` : '')
    .replaceAll('{{year}}', String(new Date().getFullYear()))
    .replace(/\{\{icon:(\w+)(?::([\w-]+))?\}\}/g, (_, n, c) => icon(n, c));

  writeFileSync(new URL(`./${file}`, import.meta.url), html);
  console.log('✓', file);
}

/* sitemap.xml + robots.txt */
const urls = files.filter(f => !f.startsWith('404'))
  .map(f => `  <url><loc>${SITE_URL}/${f === 'index.html' ? '' : f}</loc></url>`).join('\n');
writeFileSync(new URL('./sitemap.xml', import.meta.url),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
writeFileSync(new URL('./robots.txt', import.meta.url), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
console.log('✓ sitemap.xml, robots.txt');
