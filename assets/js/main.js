const themeToggle = document.querySelector('[data-theme-toggle]');
const themeIcon = document.querySelector('[data-theme-icon]');
const root = document.documentElement;
const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)');

function getStoredTheme() {
  try {
    return window.localStorage.getItem('finding-calm-theme');
  } catch (error) {
    return null;
  }
}

function setStoredTheme(theme) {
  try {
    window.localStorage.setItem('finding-calm-theme', theme);
  } catch (error) {
    // Ignore storage-restricted contexts.
  }
}

const savedTheme = getStoredTheme();

function getPreferredTheme() {
  if (savedTheme === 'dark' || savedTheme === 'light') return savedTheme;
  return systemPrefersDark.matches ? 'dark' : 'light';
}

function applyTheme(theme, persist = true) {
  const isDark = theme === 'dark';
  root.classList.toggle('dark', isDark);
  root.classList.toggle('light', !isDark);

  if (themeToggle) {
    themeToggle.setAttribute('aria-pressed', String(isDark));
    themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  }

  if (themeIcon) {
    themeIcon.textContent = isDark ? 'light_mode' : 'dark_mode';
  }

  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  if (themeColorMeta) {
    themeColorMeta.setAttribute('content', isDark ? '#121314' : '#faf9f6');
  }

  if (persist) {
    setStoredTheme(theme);
  }
}

applyTheme(getPreferredTheme(), false);

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const nextTheme = root.classList.contains('dark') ? 'light' : 'dark';
    applyTheme(nextTheme, true);
  });
}

if (typeof systemPrefersDark.addEventListener === 'function') {
  systemPrefersDark.addEventListener('change', (event) => {
    if (getStoredTheme()) return;
    applyTheme(event.matches ? 'dark' : 'light', false);
  });
}

const audioCards = Array.from(document.querySelectorAll('[data-audio-card]'));
const audioStatus = document.querySelector('[data-audio-status]');
const AudioContextClass = window.AudioContext || window.webkitAudioContext;
const LOOP_CROSSFADE_SECONDS = 0.12;
const LOOP_EDGE_FADE_SECONDS = 0.01;
const audioBufferCache = new Map();

let audioContext = null;
let masterGain = null;
let activePlayback = null;
let activeCard = null;
let activeFallbackAudio = null;
let pendingCard = null;
let audioRequestToken = 0;
let minuteTimer = null;

// Anonymous counting: no cookies and no visitor ID. Each event is sent at most once per page view.
// The page view id lives only in this variable. It is gone when the page is closed or reloaded.
// See /legal/privacy for the explanation and netlify/lib/events.mjs for everything that is stored.
const NO_COUNT_KEY = 'finding-calm-no-count';
const pageParams = new URLSearchParams(window.location.search);
const sentEvents = new Set();
const pageViewId = Array.from(crypto.getRandomValues(new Uint8Array(8)), (byte) => byte.toString(16).padStart(2, '0')).join('');

// ?nocount=1 and ?nocount=0 set the choice once, when the page opens.
const countingParam = pageParams.get('nocount');
try {
  if (countingParam === '1') window.localStorage.setItem(NO_COUNT_KEY, '1');
  if (countingParam === '0') window.localStorage.removeItem(NO_COUNT_KEY);
} catch (error) {
  // Without storage, ?nocount=1 still works for this page view.
}

// Read before every event, so that switching counting off also reaches tabs that are already open.
function isCountingOff() {
  try {
    const stored = window.localStorage.getItem(NO_COUNT_KEY);
    if (stored === '1') return true;
  } catch (error) {
    // Fall through to the address.
  }
  return countingParam === '1';
}

function getSource() {
  const from = pageParams.get('from');
  if (from) return from;

  try {
    const { hostname } = new URL(document.referrer);
    return hostname === window.location.hostname ? 'direct' : hostname;
  } catch (error) {
    return 'direct';
  }
}

const visitSource = getSource();

function count(event, label) {
  const id = `${event}/${label}`;
  if (sentEvents.has(id) || isCountingOff()) return;
  sentEvents.add(id);

  fetch('/api/event', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ event, label, source: visitSource, view: pageViewId }),
    keepalive: true,
  }).catch(() => {
    // Counting must never get in the way of the page.
  });
}

function setCardState(card, isActive, isPlaying, options = {}) {
  const icon = card.querySelector('[data-audio-icon]');
  const state = card.querySelector('[data-audio-state]');
  const isStarting = Boolean(options.isStarting);

  card.classList.toggle('is-active', isActive);
  card.classList.toggle('is-loading', isStarting);
  card.setAttribute('aria-pressed', String(isPlaying));
  card.setAttribute('aria-busy', String(isStarting));

  if (icon) {
    icon.textContent = isStarting ? 'hourglass_top' : isPlaying ? 'pause' : card.dataset.icon || 'play_arrow';
  }

  if (state) {
    state.textContent = isStarting
      ? 'Starting…'
      : isPlaying
        ? 'Playing. Tap to stop'
        : 'Tap to play';
  }
}

function getCardAudio(card) {
  return card.querySelector('audio');
}

function getAudioSource(card) {
  const audio = getCardAudio(card);
  return audio?.currentSrc || audio?.src || '';
}

function ensureAudioContext() {
  if (!AudioContextClass) return null;

  if (!audioContext) {
    // Without this, iPhones stay silent while the ring switch is off.
    if (navigator.audioSession) navigator.audioSession.type = 'playback';
    audioContext = new AudioContextClass();
    masterGain = audioContext.createGain();
    masterGain.gain.value = 1;
    masterGain.connect(audioContext.destination);
  }

  return audioContext;
}

async function loadAudioBuffer(src) {
  if (!audioBufferCache.has(src)) {
    const bufferPromise = (async () => {
      const response = await fetch(src);
      if (!response.ok) throw new Error(`Request failed with ${response.status}`);
      const arrayBuffer = await response.arrayBuffer();
      const context = ensureAudioContext();
      if (!context) throw new Error('Web Audio is not available in this browser.');
      return context.decodeAudioData(arrayBuffer.slice(0));
    })().catch((error) => {
      if (audioBufferCache.get(src) === bufferPromise) {
        audioBufferCache.delete(src);
      }

      throw error;
    });

    audioBufferCache.set(src, bufferPromise);
  }

  return audioBufferCache.get(src);
}

function clearScheduledPlayback(playback) {
  if (!playback) return;

  playback.cancelled = true;

  if (playback.timerId) {
    window.clearTimeout(playback.timerId);
    playback.timerId = null;
  }

  playback.nodes.forEach(({ source, gain }) => {
    try {
      gain.gain.cancelScheduledValues(0);
      gain.gain.value = 0;
      source.stop();
    } catch (error) {
      // Ignore sources that already ended.
    }

    source.disconnect();
    gain.disconnect();
  });

  playback.nodes.clear();
}

function stopCurrentAudio() {
  window.clearTimeout(minuteTimer);

  if (activePlayback) {
    clearScheduledPlayback(activePlayback);
    activePlayback = null;
  }

  if (activeFallbackAudio) {
    activeFallbackAudio.pause();
    activeFallbackAudio.currentTime = 0;
    activeFallbackAudio = null;
  }

  if (pendingCard) getCardAudio(pendingCard)?.pause();

  const cardsToReset = new Set([activeCard, pendingCard].filter(Boolean));
  cardsToReset.forEach((card) => setCardState(card, false, false));
  activeCard = null;
  pendingCard = null;
}

function scheduleLoopSource(playback, startTime) {
  const { context, buffer, overlapSeconds, nodes } = playback;
  const source = context.createBufferSource();
  const gain = context.createGain();
  const duration = buffer.duration;
  const edgeFade = Math.min(LOOP_EDGE_FADE_SECONDS, duration / 4);
  const overlap = Math.min(overlapSeconds, Math.max(duration / 3, edgeFade * 2));
  const fadeStart = startTime + Math.max(duration - overlap, edgeFade);
  const endTime = startTime + duration;

  source.buffer = buffer;
  source.connect(gain);
  gain.connect(masterGain);

  gain.gain.setValueAtTime(0, startTime);
  gain.gain.linearRampToValueAtTime(1, startTime + edgeFade);
  gain.gain.setValueAtTime(1, fadeStart);
  gain.gain.linearRampToValueAtTime(0, endTime);

  source.start(startTime);
  source.stop(endTime + 0.05);

  const nodeEntry = { source, gain };
  nodes.add(nodeEntry);
  source.addEventListener('ended', () => {
    nodes.delete(nodeEntry);
    source.disconnect();
    gain.disconnect();
  }, { once: true });
}

function planNextLoop(playback) {
  if (playback.cancelled) return;

  scheduleLoopSource(playback, playback.nextStartTime);
  playback.nextStartTime += playback.buffer.duration - playback.overlapSeconds;

  const waitMs = Math.max((playback.nextStartTime - playback.context.currentTime - 0.25) * 1000, 25);
  playback.timerId = window.setTimeout(() => planNextLoop(playback), waitMs);
}

function isCurrentAudioRequest(requestToken) {
  return requestToken === audioRequestToken;
}

async function startSeamlessLoop(card, requestToken) {
  const context = ensureAudioContext();
  if (!context) return { started: false, stale: false };

  await context.resume();
  if (!isCurrentAudioRequest(requestToken)) return { started: false, stale: true };

  const src = getAudioSource(card);
  if (!src) throw new Error('Missing audio source.');

  const buffer = await loadAudioBuffer(src);
  if (!isCurrentAudioRequest(requestToken)) return { started: false, stale: true };

  const overlapSeconds = Math.min(LOOP_CROSSFADE_SECONDS, Math.max(buffer.duration / 8, LOOP_EDGE_FADE_SECONDS * 2));
  const playback = {
    context,
    buffer,
    overlapSeconds,
    nextStartTime: context.currentTime + 0.02,
    timerId: null,
    cancelled: false,
    nodes: new Set(),
  };

  activePlayback = playback;
  planNextLoop(playback);
  return { started: true, stale: false };
}

async function startFallbackLoop(card, requestToken) {
  const audio = getCardAudio(card);
  if (!audio) throw new Error('Missing audio element.');
  if (!isCurrentAudioRequest(requestToken)) return { stale: true };

  audio.currentTime = 0;
  audio.loop = true;
  await audio.play();

  if (!isCurrentAudioRequest(requestToken)) {
    audio.pause();
    audio.currentTime = 0;
    return { stale: true };
  }

  activeFallbackAudio = audio;
  return { stale: false };
}

async function toggleCard(card) {
  const requestToken = ++audioRequestToken;
  const isStoppingActiveCard = activeCard === card;
  const isCancellingPendingCard = pendingCard === card;

  if (isStoppingActiveCard || isCancellingPendingCard) {
    stopCurrentAudio();
    if (audioStatus) {
      audioStatus.textContent = isCancellingPendingCard
        ? `${card.dataset.title} preview cancelled.`
        : `${card.dataset.title} stopped.`;
    }

    return;
  }

  stopCurrentAudio();
  pendingCard = card;
  setCardState(card, true, false, { isStarting: true });
  if (audioStatus) audioStatus.textContent = `Starting ${card.dataset.title}…`;

  try {
    const seamlessResult = await startSeamlessLoop(card, requestToken);
    if (seamlessResult.stale) return;

    if (!seamlessResult.started) {
      const fallbackResult = await startFallbackLoop(card, requestToken);
      if (fallbackResult.stale) return;
    }

    if (!isCurrentAudioRequest(requestToken)) return;

    activeCard = card;
    pendingCard = null;
    setCardState(card, true, true);
    count('audio-play', card.dataset.sample);
    minuteTimer = window.setTimeout(() => count('audio-minute', card.dataset.sample), 60_000);

    if (audioStatus) {
      audioStatus.textContent = `${card.dataset.title} is playing.`;
    }
  } catch (error) {
    if (isCurrentAudioRequest(requestToken)) {
      stopCurrentAudio();
      if (audioStatus) audioStatus.textContent = `Couldn't play ${card.dataset.title}.`;
    }
    console.error('Audio playback failed', error);
  }
}

audioCards.forEach((card) => {
  const button = card.querySelector('[data-audio-toggle]');
  const audio = getCardAudio(card);

  if (!audio) return;

  audio.loop = false;
  setCardState(card, false, false);

  if (button) {
    button.addEventListener('click', async (event) => {
      event.stopPropagation();
      await toggleCard(card);
    });
  }

  card.addEventListener('click', async () => {
    await toggleCard(card);
  });

  card.addEventListener('keydown', async (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      await toggleCard(card);
    }
  });
});

document.querySelectorAll('[data-track-link]').forEach((link) => {
  link.addEventListener('click', () => count('outbound-click', link.dataset.trackLink));
});

const reasons = document.querySelector('[data-reasons]');
if (reasons) {
  reasons.addEventListener('click', (event) => {
    const button = event.target.closest('[data-reason]');
    if (!button) return;
    count('reason', button.dataset.reason);
    reasons.querySelector('[data-reasons-status]').textContent = 'Thank you. That helps.';
    reasons.querySelector('[data-reasons-options]').remove();
  });
}

document.querySelectorAll('details[data-question]').forEach((question) => {
  question.addEventListener('toggle', () => {
    if (question.open) count('question', question.id);
  });
});

// A link such as /#q-hearing opens that answer, so a single answer can be shared.
function openLinkedQuestion() {
  const question = document.getElementById(window.location.hash.slice(1));
  if (question?.matches('details[data-question]')) question.open = true;
}
openLinkedQuestion();
window.addEventListener('hashchange', openLinkedQuestion);

// The question box. It is deliberately not counted, so that a question cannot be connected with a visit.
const ask = document.querySelector('[data-ask]');
if (ask) {
  const form = ask.querySelector('[data-ask-form]');
  const status = ask.querySelector('[data-ask-status]');
  const button = form.querySelector('button');
  ask.hidden = false;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    button.disabled = true;
    let message = 'This did not work, and your question was not sent. Please try again later.';
    let isSent = false;

    try {
      const response = await fetch('/api/question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: form.elements.question.value, website: form.elements.website.value }),
      });
      isSent = response.ok;
      if (response.status === 400) message = 'Please write your question in a few words, then send it again.';
      if (response.status === 429) message = 'That was a bit fast. Please wait a minute, then send it again.';
    } catch (error) {
      // Offline: the message above is right.
    }

    if (isSent) {
      message = 'Thank you, your question has arrived. We do not know who you are, so we cannot write back. Please look here again in a few weeks.';
      form.remove();
    }
    button.disabled = false;
    status.textContent = message;
    status.focus();
  });
}

const ideas = document.querySelector('[data-ideas]');
if (ideas) {
  const steps = { idea: ideas.querySelector('[data-idea-step]'), price: ideas.querySelector('[data-price-step]'), thanks: ideas.querySelector('[data-thanks-step]') };
  let chosenIdea = null;

  const showStep = (name) => {
    Object.entries(steps).forEach(([key, step]) => { step.hidden = key !== name; });
    steps[name].focus();
  };

  ideas.addEventListener('click', (event) => {
    const ideaButton = event.target.closest('[data-idea]');
    const priceButton = event.target.closest('[data-price]');

    if (ideaButton) {
      chosenIdea = ideaButton.dataset.idea;
      count('idea', chosenIdea);
      ideas.querySelector('[data-chosen-idea]').textContent = ideaButton.dataset.title || '';
      showStep(chosenIdea === 'none' ? 'thanks' : 'price');
    } else if (priceButton) {
      count('price', `${chosenIdea}-${priceButton.dataset.price}`);
      showStep('thanks');
    }
  });
}

const emailWish = document.querySelector('[data-email-wish]');
if (emailWish) {
  emailWish.addEventListener('click', (event) => {
    const button = event.target.closest('[data-wish]');
    if (!button) return;
    count('email-wish', button.dataset.wish);
    const status = emailWish.querySelector('[data-email-wish-status]');
    status.textContent = button.dataset.wish === 'yes'
      ? 'Thank you, we counted your yes. We do not know who you are, so we cannot write to you. If the email starts, you can sign up here.'
      : 'Thank you. That helps too.';
    status.focus();
    emailWish.querySelector('[data-email-wish-options]').remove();
  });
}

const newsletterForm = document.querySelector('[data-newsletter-form]');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (event) => {
    count('signup', 'sent');
    const isPreview = newsletterForm.dataset.newsletterForm === 'preview';
    if (isPreview) event.preventDefault();
    newsletterForm.querySelector('[data-newsletter-status]').textContent = isPreview
      ? 'This is a preview. Your address was not sent anywhere.'
      : 'Almost done: please finish in the new tab, then click the link in the email we send you.';
  });
}

if (audioCards.length) {
  count('view', 'home');

  // Only time with the page in front counts, so a forgotten tab does not look like interest.
  const timeLabels = { 30: '30s', 120: '2min', 300: '5min' };
  let visibleSeconds = 0;
  const visibleTimer = window.setInterval(() => {
    if (document.visibilityState !== 'visible') return;
    visibleSeconds += 1;
    if (timeLabels[visibleSeconds]) count('time', timeLabels[visibleSeconds]);
    if (visibleSeconds >= 300) window.clearInterval(visibleTimer);
  }, 1000);
}

if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
      count('section', entry.target.id);
      sectionObserver.unobserve(entry.target);
    });
  }, { rootMargin: '-50% 0px -50% 0px' });

  document.querySelectorAll('main section[id]').forEach((section) => sectionObserver.observe(section));
}

window.addEventListener('pagehide', () => {
  // A new token also cancels a sample that is still loading.
  audioRequestToken += 1;
  stopCurrentAudio();
});
