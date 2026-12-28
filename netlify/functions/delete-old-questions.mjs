import { getStore } from '@netlify/blobs';
import { expiredKeys } from '../lib/questions.mjs';

// Netlify runs scheduled functions only for the live site, so this one also cleans up after previews.
export default async () => {
  for (const name of ['questions', 'question-places', 'questions-preview', 'question-places-preview']) {
    const store = getStore(name);
    const { blobs } = await store.list();
    const expired = expiredKeys(blobs.map((blob) => blob.key));
    for (const key of expired) await store.delete(key);
    console.log(`${name}: ${expired.length} of ${blobs.length} deleted`);
  }
};

export const config = { schedule: '@daily' };
