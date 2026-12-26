const container = document.querySelector('[data-stats]');
const status = document.querySelector('[data-stats-status]');

const STEP_NAMES = {
  opened: 'Opened the page',
  stayed: 'Stayed for 30 seconds or more',
  'took-part': 'Took part: a sound, a question, a link or a tap',
  'wants-an-idea': 'Chose something we should make',
  'wants-email': 'Said they would want a monthly email',
  'would-pay': 'Said they would pay about €5 for it',
  'asked-for-email': 'Sent the newsletter form',
};

const GROUPS = [
  ['What we should make next', (stats) => stats.events.idea],
  ['Would they pay about €5 once?', (stats) => stats.events.price],
  ['Would they want a monthly email?', (stats) => stats.events['email-wish']],
  ['Questions opened', (stats) => stats.events.question],
  ['Why people came', (stats) => stats.events.reason],
  ['Time with the page open', (stats) => stats.events.time],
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

function addGroup(title, entries) {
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
    row.append(element('span', label), element('strong', String(value)), bar);
    container.append(row);
  });
}

function addJourney(title, steps, isDetailed) {
  container.append(element(isDetailed ? 'h2' : 'h3', title));
  const opened = steps[0].count;
  if (!opened) {
    container.append(element('p', 'Nothing yet.'));
    return;
  }

  steps.forEach(({ step, count, range }, index) => {
    const share = Math.round((count / opened) * 100);
    const row = element('div', undefined, 'stats-row');
    const bar = element('div', undefined, 'stats-bar');
    bar.style.width = `${share}%`;
    row.append(element('span', STEP_NAMES[step] || step), element('strong', index ? `${count} (${share}%)` : String(count)), bar);
    if (isDetailed && index) row.append(element('small', `True share probably between ${range[0]}% and ${range[1]}%`));
    container.append(row);
  });
}

try {
  const response = await fetch('/api/stats');
  if (!response.ok) throw new Error(`Status ${response.status}`);
  const stats = await response.json();

  status.textContent = `Page views in total: ${stats.views}. Updated ${new Date(stats.generatedAt).toLocaleString()}.`;
  addJourney('From looking to asking for more', stats.journey.all, true);
  if (stats.journey.all[0].count < 100) {
    container.append(element('p', 'Fewer than 100 page views so far: too few to decide anything. The ranges show how uncertain the shares are.'));
  }
  const sources = Object.entries(stats.journey.bySource);
  if (sources.length > 1) sources.forEach(([source, steps]) => addJourney(`Visitors from: ${source}`, steps, false));
  addGroup('Page views per day', Object.entries(stats.days).sort().reverse().slice(0, 30));
  GROUPS.forEach(([title, pick]) => {
    addGroup(title, Object.entries(pick(stats) || {}).sort((a, b) => b[1] - a[1]));
  });
} catch (error) {
  status.textContent = 'The numbers could not be loaded. Please try again in a minute.';
  console.error(error);
}
