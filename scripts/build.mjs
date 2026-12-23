// Builds dist/, the only folder that is published. Run with `npm run build`.
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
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

const contact = operatorContact();
for (const name of readdirSync(DIST, { recursive: true })) {
  if (!/\.(html|txt)$/.test(name)) continue;
  const file = join(DIST, name);
  const text = readFileSync(file, 'utf8').replaceAll(SOURCE_URL, SITE_URL).replaceAll('<!-- OPERATOR_CONTACT -->', contact);
  writeFileSync(file, text);
}

writeFileSync(
  join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${PAGES.map((page) => `  <url><loc>${SITE_URL}${page}</loc></url>`).join('\n')}\n</urlset>\n`,
);

execFileSync(
  process.execPath,
  [join(ROOT, 'node_modules/tailwindcss/lib/cli.js'), '-c', 'tailwind.config.js', '-i', 'tailwind.input.css', '-o', 'dist/assets/css/tailwind.css', '--minify'],
  { cwd: ROOT, stdio: 'inherit' },
);

console.log(`Built dist/ for ${SITE_URL}`);
