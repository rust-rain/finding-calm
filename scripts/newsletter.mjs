// Decides whether the page shows the newsletter form or only asks whether parents would want the newsletter.
// The form collects email addresses, so it must not go live before the imprint is complete and a mailing service
// is set up. Until all three settings exist in Netlify, the page shows the anonymous question instead.
const REQUIRED = ['NEWSLETTER_USERNAME', 'IMPRINT_ADDRESS', 'IMPRINT_EMAIL'];
const block = (name) => new RegExp(`[ \\t]*<!-- ${name}:START -->\\r?\\n?([\\s\\S]*?)[ \\t]*<!-- ${name}:END -->\\r?\\n?`, 'g');
const FORM = block('NEWSLETTER');
const WISH = block('NEWSLETTER-WISH');

/** `live` posts to Buttondown, `preview` shows the form but sends nothing, `off` shows the anonymous question. */
export function newsletterMode(env) {
  const missing = REQUIRED.filter((name) => !env[name]?.trim());
  if (missing.length) return { mode: 'off', missing };

  const username = env.NEWSLETTER_USERNAME.trim();
  if (!/^[\w-]+$/.test(username)) throw new Error('NEWSLETTER_USERNAME must be only the Buttondown user name, not a link or an email address.');
  return { mode: env.CONTEXT === 'production' ? 'live' : 'preview', missing: [], username };
}

export function applyNewsletter(html, { mode, username }) {
  if (mode === 'off') return html.replace(FORM, '').replace(WISH, '$1');
  const action = mode === 'live' ? `https://buttondown.com/api/emails/embed-subscribe/${username}` : '#newsletter';
  return html.replace(WISH, '').replace(FORM, '$1').replaceAll('{{NEWSLETTER_ACTION}}', action).replaceAll('{{NEWSLETTER_MODE}}', mode);
}
