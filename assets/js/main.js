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
let audioRequestToken = 0;

const analyticsConfig = window.FINDING_CALM_ANALYTICS || {
  provider: 'none',
  enabled: false,
};

function trackEvent(name, payload = {}) {
  const detail = {
    name,
    ...payload,
    ts: new Date().toISOString(),
  };

  window.dispatchEvent(new CustomEvent('findingcalm:track', { detail }));

  if (!analyticsConfig.enabled) return;

  if (analyticsConfig.provider === 'plausible' && typeof window.plausible === 'function') {
    window.plausible(name, { props: payload });
    return;
  }

  if (analyticsConfig.provider === 'umami' && typeof window.umami?.track === 'function') {
    window.umami.track(name, payload);
    return;
  }

  if (analyticsConfig.provider === 'custom' && typeof analyticsConfig.handler === 'function') {
    analyticsConfig.handler({ name, payload });
  }
}

function setCardState(card, isActive, isPlaying) {
  const icon = card.querySelector('[data-audio-icon]');
  const state = card.querySelector('[data-audio-state]');

  card.classList.toggle('is-active', isActive);
  card.setAttribute('aria-pressed', String(isPlaying));
  if (icon) icon.textContent = isPlaying ? 'pause' : card.dataset.icon || 'play_arrow';
  if (state) state.textContent = isPlaying ? 'Playing with seamless loop' : isActive ? 'Ready to replay' : 'Tap anywhere to preview';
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
    audioContext = new AudioContextClass();
    masterGain = audioContext.createGain();
    masterGain.gain.value = 1;
    masterGain.connect(audioContext.destination);
  }

  return audioContext;
}

async function loadAudioBuffer(src) {
  if (!audioBufferCache.has(src)) {
    audioBufferCache.set(src, (async () => {
      const response = await fetch(src);
      if (!response.ok) throw new Error(`Request failed with ${response.status}`);
      const arrayBuffer = await response.arrayBuffer();
      const context = ensureAudioContext();
      if (!context) throw new Error('Web Audio is not available in this browser.');
      return context.decodeAudioData(arrayBuffer.slice(0));
    })());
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
  if (activePlayback) {
    clearScheduledPlayback(activePlayback);
    activePlayback = null;
  }

  if (activeFallbackAudio) {
    activeFallbackAudio.pause();
    activeFallbackAudio.currentTime = 0;
    activeFallbackAudio = null;
  }

  if (activeCard) {
    setCardState(activeCard, false, false);
    activeCard = null;
  }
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

async function startSeamlessLoop(card) {
  const context = ensureAudioContext();
  if (!context) return false;

  await context.resume();

  const src = getAudioSource(card);
  if (!src) throw new Error('Missing audio source.');

  const buffer = await loadAudioBuffer(src);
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
  return true;
}

async function startFallbackLoop(card) {
  const audio = getCardAudio(card);
  if (!audio) throw new Error('Missing audio element.');

  audio.currentTime = 0;
  audio.loop = true;
  await audio.play();
  activeFallbackAudio = audio;
}

async function toggleCard(card) {
  const requestToken = ++audioRequestToken;

  if (activeCard === card) {
    stopCurrentAudio();
    if (audioStatus) audioStatus.textContent = `${card.dataset.title} stopped.`;
    trackEvent('audio_stop', { sample: card.dataset.title || 'unknown' });
    return;
  }

  stopCurrentAudio();

  try {
    const startedWithWebAudio = await startSeamlessLoop(card);
    if (requestToken !== audioRequestToken) {
      stopCurrentAudio();
      return;
    }

    if (!startedWithWebAudio) {
      await startFallbackLoop(card);
      if (requestToken !== audioRequestToken) {
        stopCurrentAudio();
        return;
      }
    }

    activeCard = card;
    setCardState(card, true, true);
    trackEvent('audio_play', {
      sample: card.dataset.title || 'unknown',
      playbackMode: startedWithWebAudio ? 'seamless_loop' : 'standard_loop',
    });

    if (audioStatus) {
      audioStatus.textContent = startedWithWebAudio
        ? `${card.dataset.title} is now playing with a seamless crossfaded loop.`
        : `${card.dataset.title} is now playing in a standard loop.`;
    }
  } catch (error) {
    if (requestToken === audioRequestToken) {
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

document.querySelectorAll('[data-track]').forEach((element) => {
  element.addEventListener('click', () => {
    trackEvent(element.dataset.track, {
      category: element.dataset.trackCategory || 'general',
      label: element.dataset.trackLabel || element.textContent.trim(),
      href: element.getAttribute('href') || '',
    });
  });
});

window.addEventListener('beforeunload', () => {
  stopCurrentAudio();
});
