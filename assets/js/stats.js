const container = document.querySelector('[data-stats]');
const status = document.querySelector('[data-stats-status]');

const GROUPS = [
  ['Why people came', (stats) => stats.events.reason],
  ['Sounds played', (stats) => stats.events['audio-play']],
  ['Sounds played for a minute or more', (stats) => stats.events['audio-minute']],
  ['Links opened', (stats) => stats.events['outbound-click']],
  ['Sections reached', (stats) => stats.events.section],
  ['Where they came from', (stats) => stats.source],
  ['Language', (stats) => stats.language],
  ['Country', (stats) => stats.country],
  ['Device', (stats) => stats.device],
];

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function addGroup(title, entries, views) {
  container.append(element('h2', title));
  if (!entries.length) {
    container.append(element('p', 'Nothing yet.'));
    return;
  }

  const max = Math.max(...entries.map(([, value]) => value));
  entries.forEach(([label, value]) => {
    const row = element('div', undefined, 'stats-row');
    const bar = element('div', undefined, 'stats-bar');
    bar.style.width = `${(value / max) * 100}%`;
    row.append(element('span', label), element('strong', `${value} of ${views}`), bar);
    container.append(row);
  });
}

try {
  const response = await fetch('/api/stats');
  if (!response.ok) throw new Error(`Status ${response.status}`);
  const stats = await response.json();

  status.textContent = `${stats.views} page views in total. Updated ${new Date(stats.generatedAt).toLocaleString()}.`;
  addGroup('Page views per day', Object.entries(stats.days).sort().reverse().slice(0, 30), stats.views);
  GROUPS.forEach(([title, pick]) => {
    addGroup(title, Object.entries(pick(stats) || {}).sort((a, b) => b[1] - a[1]), stats.views);
  });
} catch (error) {
  status.textContent = 'The numbers could not be loaded. Please try again in a minute.';
  console.error(error);
}
