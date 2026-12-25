// Builds dist/, the only folder that is published. Run with `npm run build`.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { applyNewsletter, newsletterMode } from './newsletter.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DIST = join(ROOT, 'dist');
const SOURCE_URL = 'https://precious-dango-692642.netlify.app';
// Netlify sets URL to the site's main address, so a renamed site or a new domain needs no code change.
const SITE_URL = (process.env.URL || SOURCE_URL).replace(/\/$/, '');
const PAGES = ['/', '/legal/disclosure', '/legal/imprint', '/legal/privacy'];

const escapeHtml = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** The address and email come from Netlify's settings, so they never enter this public repository. */
function operatorContact() {
  const address = process.env.IMPRINT_ADDRESS?.trim();
  const email = process.env.IMPRINT_EMAIL?.trim();
  const lines = [];
  if (address) lines.push(`<p><strong>Address:</strong><br />${escapeHtml(address).replace(/\s*[;\n]\s*/g, '<br />')}</p>`);
  if (email) lines.push(`<p><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>`);
  if (!address || !email) {
    lines.push('<p>Finding Calm has just started. The remaining contact details will be added here. Until then, the operator can be found on <a href="https://github.com/rust-rain">GitHub</a>.</p>');
  }
  return lines.join('\n        ');
}

rmSync(DIST, { recursive: true, force: true });
mkdirSync(DIST);
for (const name of ['index.html', '404.html', 'robots.txt', 'assets', 'legal', 'stats']) {
  cpSync(join(ROOT, name), join(DIST, name), { recursive: true });
}

execFileSync(
  process.execPath,
  [join(ROOT, 'node_modules/tailwindcss/lib/cli.js'), '-c', 'tailwind.config.js', '-i', 'tailwind.input.css', '-o', 'dist/assets/css/tailwind.css', '--minify'],
  { cwd: ROOT, stdio: 'inherit' },
);

/**
 * Adds a fingerprint of the content, so that a changed file is never served from an old browser cache.
 * Fonts are left out: the stylesheet asks for them without one, and a second address would load them twice.
 */
function addFingerprints(html) {
  return html.replace(/(?<=")([^"\s]*?)(assets\/(?!fonts\/)[^"?#\s]+)(?=")/g, (reference, prefix, path) => {
    const hash = createHash('sha256').update(readFileSync(join(DIST, path))).digest('hex').slice(0, 10);
    return `${prefix}${path}?v=${hash}`;
  });
}

const contact = operatorContact();
const newsletter = newsletterMode(process.env);
console.log(`Newsletter form: ${newsletter.mode}${newsletter.missing.length ? ` (missing: ${newsletter.missing.join(', ')})` : ''}`);
for (const name of readdirSync(DIST, { recursive: true })) {
  if (!/\.(html|txt)$/.test(name)) continue;
  const file = join(DIST, name);
  const text = readFileSync(file, 'utf8').replaceAll(SOURCE_URL, SITE_URL).replaceAll('<!-- OPERATOR_CONTACT -->', contact);
  writeFileSync(file, name.endsWith('.html') ? addFingerprints(applyNewsletter(text, newsletter)) : text);
}

writeFileSync(
  join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${PAGES.map((page) => `  <url><loc>${SITE_URL}${page}</loc></url>`).join('\n')}\n</urlset>\n`,
);

console.log(`Built dist/ for ${SITE_URL}`);
