document.documentElement.classList.remove('dark');

const audioCards = Array.from(document.querySelectorAll('[data-audio-card]'));
const audioStatus = document.querySelector('[data-audio-status]');
let activeAudio = null;
let activeCard = null;

function setCardState(card, isActive, isPlaying) {
  const icon = card.querySelector('[data-audio-icon]');
  const state = card.querySelector('[data-audio-state]');

  card.classList.toggle('is-active', isActive);
  card.setAttribute('aria-pressed', String(isPlaying));
  if (icon) icon.textContent = isPlaying ? 'pause' : card.dataset.icon || 'play_arrow';
  if (state) state.textContent = isPlaying ? 'Playing in loop' : isActive ? 'Ready to replay' : 'Tap anywhere to preview';
}

function stopCurrentAudio() {
  if (!activeAudio || !activeCard) return;
  activeAudio.pause();
  activeAudio.currentTime = 0;
  setCardState(activeCard, false, false);
  activeAudio = null;
  activeCard = null;
}

async function toggleCard(card) {
  const audio = card.querySelector('audio');
  if (!audio) return;

  if (activeAudio === audio) {
    stopCurrentAudio();
    if (audioStatus) audioStatus.textContent = `${card.dataset.title} stopped.`;
    return;
  }

  stopCurrentAudio();

  try {
    await audio.play();
    activeAudio = audio;
    activeCard = card;
    setCardState(card, true, true);
    if (audioStatus) audioStatus.textContent = `${card.dataset.title} is now playing in a loop.`;
  } catch (error) {
    setCardState(card, false, false);
    if (audioStatus) audioStatus.textContent = `Couldn't play ${card.dataset.title}.`;
    console.error('Audio playback failed', error);
  }
}

audioCards.forEach((card) => {
  const button = card.querySelector('[data-audio-toggle]');
  const audio = card.querySelector('audio');

  if (!audio) return;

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

window.addEventListener('beforeunload', () => {
  stopCurrentAudio();
});
