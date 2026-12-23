/** Blob stores are shared by all deploys of a site, so previews get their own one. */
export function storeName(context) {
  return context.deploy?.context === 'production' ? 'events' : 'events-preview';
}
