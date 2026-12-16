(function () {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  const brandLink = document.querySelector('.company-name');

  function activateTab(tabName) {
    // Update button ARIA states
    tabButtons.forEach((btn) => {
      const isSelected = btn.getAttribute('data-tab') === tabName;
      btn.setAttribute('aria-selected', isSelected ? 'true' : 'false');
    });

    // Toggle matching content panel
    tabPanels.forEach((panel) => {
      const isMatch = panel.id === `panel-${tabName}`;
      panel.classList.toggle('active', isMatch);
      panel.hidden = !isMatch;
    });
  }

  // Tab click listeners
  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activateTab(btn.getAttribute('data-tab'));
    });
  });

  // Reset to home tab when clicking company name
  if (brandLink) {
    brandLink.addEventListener('click', (e) => {
      e.preventDefault();
      activateTab('home');
    });
  }
})()

const audio = document.getElementById('bg-audio');
const lwPlay = document.getElementById('lw-play');
const lwPause = document.getElementById('lw-pause');
const lwStop = document.getElementById('lw-stop');
const lwStatus = document.getElementById('lw-status');
const lwTime = document.getElementById('lw-time');
const lwProgress = document.getElementById('lw-progress');

function formatTime(secs) {
  if (isNaN(secs)) return '0:00';
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

function attemptAutoplay() {
  audio.play().then(() => {
    lwStatus.textContent = 'Playing Stereo';
  }).catch(() => {
    lwStatus.textContent = 'Click page to play';
    const unlockAudio = () => {
      audio.play().then(() => {
        lwStatus.textContent = 'Playing Stereo';
      }).catch(() => {});
      document.removeEventListener('click', unlockAudio);
    };
    document.addEventListener('click', unlockAudio);
  });
}

attemptAutoplay();

lwPlay.addEventListener('click', (e) => {
  e.stopPropagation();
  audio.play();
  lwStatus.textContent = 'Playing Stereo';
});

lwPause.addEventListener('click', (e) => {
  e.stopPropagation();
  audio.pause();
  lwStatus.textContent = 'Paused';
});

lwStop.addEventListener('click', (e) => {
  e.stopPropagation();
  audio.pause();
  audio.currentTime = 0;
  lwProgress.style.width = '0%';
  lwTime.textContent = '0:00';
  lwStatus.textContent = 'Stopped';
});

audio.addEventListener('timeupdate', () => {
  lwTime.textContent = formatTime(audio.currentTime);
  if (audio.duration) {
    const pct = (audio.currentTime / audio.duration) * 100;
    lwProgress.style.width = `${pct}%`;
  }
});

audio.addEventListener('ended', () => {
  lwStatus.textContent = 'Finished';
  lwProgress.style.width = '0%';
});
