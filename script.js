const header = document.querySelector('[data-elevate]');
const modal = document.querySelector('[data-film-modal]');
const openFilmButtons = document.querySelectorAll('[data-open-film]');
const closeFilmButton = document.querySelector('[data-close-film]');
const reveals = document.querySelectorAll('.reveal');
const agentVideo = document.querySelector('[data-agent-video]');
const videoToggleButton = document.querySelector('[data-video-toggle]');
const videoMuteButton = document.querySelector('[data-video-mute]');

function updateHeader() {
  header.classList.toggle('scrolled', window.scrollY > 16);
}

const revealThreshold = 0.08;

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.intersectionRatio >= revealThreshold) {
      entry.target.classList.add('visible');
    } else if (!entry.isIntersecting) {
      entry.target.classList.remove('visible');
    }
  });
}, { threshold: [0, revealThreshold], rootMargin: '0px 0px 160px 0px' });

reveals.forEach((element) => observer.observe(element));
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

openFilmButtons.forEach((button) => {
  button.addEventListener('click', () => modal.showModal());
});

function syncAgentVideoControls() {
  if (!agentVideo) return;
  const card = agentVideo.closest('.phone-card');
  const isPlaying = !agentVideo.paused;
  card.classList.toggle('video-playing', isPlaying);
  videoToggleButton.textContent = isPlaying ? 'Ⅱ' : '▶';
  videoToggleButton.setAttribute('aria-label', isPlaying ? 'Pause agent preview' : 'Play agent preview');
  videoMuteButton.textContent = agentVideo.muted ? '⌁' : '●';
  videoMuteButton.setAttribute('aria-label', agentVideo.muted ? 'Unmute agent preview' : 'Mute agent preview');
}

if (agentVideo && videoToggleButton && videoMuteButton) {
  const toggleAgentVideoPlayback = async () => {
    if (agentVideo.paused) {
      try {
        await agentVideo.play();
      } catch (error) {
        agentVideo.controls = true;
      }
    } else {
      agentVideo.pause();
    }
    syncAgentVideoControls();
  };

  videoToggleButton.addEventListener('click', toggleAgentVideoPlayback);
  agentVideo.addEventListener('click', toggleAgentVideoPlayback);

  videoMuteButton.addEventListener('click', () => {
    agentVideo.muted = !agentVideo.muted;
    syncAgentVideoControls();
  });

  agentVideo.addEventListener('play', syncAgentVideoControls);
  agentVideo.addEventListener('pause', syncAgentVideoControls);
  syncAgentVideoControls();
}

closeFilmButton.addEventListener('click', () => modal.close());
modal.addEventListener('click', (event) => {
  if (event.target === modal) modal.close();
});

document.querySelector('.audit-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const button = event.currentTarget.querySelector('button');
  button.textContent = 'Audit request prepared';
  button.disabled = true;
});
