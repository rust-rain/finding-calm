document.documentElement.classList.remove('dark');

const audioCards = Array.from(document.querySelectorAll('[data-audio-card]'));
const audioStatus = document.querySelector('[data-audio-status]');
let activeAudio = null;
let activeCard = null;

function setCardState(card, isActive, isPlaying) {
  const button = card.querySelector('[data-audio-toggle]');
  const icon = card.querySelector('[data-audio-icon]');
  const state = card.querySelector('[data-audio-state]');

  card.classList.toggle('is-active', isActive);
  button.setAttribute('aria-pressed', String(isPlaying));
  icon.textContent = isPlaying ? 'pause' : card.dataset.icon || 'play_arrow';
  state.textContent = isPlaying ? 'Playing now' : isActive ? 'Ready to replay' : 'Tap to preview';
}

function stopCurrentAudio() {
  if (!activeAudio || !activeCard) return;
  activeAudio.pause();
  activeAudio.currentTime = 0;
  setCardState(activeCard, false, false);
  activeAudio = null;
  activeCard = null;
}

audioCards.forEach((card) => {
  const button = card.querySelector('[data-audio-toggle]');
  const audio = card.querySelector('audio');

  if (!button || !audio) return;

  setCardState(card, false, false);

  button.addEventListener('click', async () => {
    if (activeAudio === audio) {
      stopCurrentAudio();
      if (audioStatus) audioStatus.textContent = `${card.dataset.title} paused.`;
      return;
    }

    stopCurrentAudio();

    try {
      await audio.play();
      activeAudio = audio;
      activeCard = card;
      setCardState(card, true, true);
      if (audioStatus) audioStatus.textContent = `${card.dataset.title} is now playing.`;
    } catch (error) {
      setCardState(card, false, false);
      if (audioStatus) audioStatus.textContent = `Couldn't play ${card.dataset.title}.`;
      console.error('Audio playback failed', error);
    }
  });

  audio.addEventListener('ended', () => {
    if (activeAudio === audio) {
      setCardState(card, true, false);
      if (audioStatus) audioStatus.textContent = `${card.dataset.title} preview ended.`;
      activeAudio = null;
      activeCard = null;
    }
  });
});
