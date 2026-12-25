// Decides whether the newsletter form may be on the page. It must not go live before the imprint is complete
// and a mailing service is set up, so production leaves it out until all three settings exist in Netlify.
const REQUIRED = ['NEWSLETTER_USERNAME', 'IMPRINT_ADDRESS', 'IMPRINT_EMAIL'];
const BLOCK = /[ \t]*<!-- NEWSLETTER:START -->\n?([\s\S]*?)[ \t]*<!-- NEWSLETTER:END -->\n?/g;

/** `live` posts to Buttondown, `preview` shows the form but sends nothing, `off` removes it. */
export function newsletterMode(env) {
  if (env.CONTEXT !== 'production') return { mode: 'preview', missing: [] };
  const missing = REQUIRED.filter((name) => !env[name]?.trim());
  if (missing.length) return { mode: 'off', missing };

  const username = env.NEWSLETTER_USERNAME.trim();
  if (!/^[\w-]+$/.test(username)) throw new Error('NEWSLETTER_USERNAME must be only the Buttondown user name, not a link or an email address.');
  return { mode: 'live', missing: [], username };
}

export function applyNewsletter(html, { mode, username }) {
  if (mode === 'off') return html.replace(BLOCK, '');
  const action = mode === 'live' ? `https://buttondown.com/api/emails/embed-subscribe/${username}` : '#newsletter';
  return html.replace(BLOCK, '$1').replaceAll('{{NEWSLETTER_ACTION}}', action).replaceAll('{{NEWSLETTER_MODE}}', mode);
}
