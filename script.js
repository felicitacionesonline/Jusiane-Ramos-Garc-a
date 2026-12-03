(() => {
  const WHATSAPP_NUMBER = '59175396179';
  const EVENT_DATE = new Date('2026-12-19T20:00:00-04:00');

  // =========================================================
  // Portada dividida y reproductor de música
  // =========================================================
  const overlay = document.getElementById('envelope-overlay');
  const openBtn = document.getElementById('open-invitation-btn');
  const music = document.getElementById('bg-music');
  const musicToggle = document.getElementById('music-toggle');
  const musicRestart = document.getElementById('music-restart');
  const musicMute = document.getElementById('music-mute');
  const iconPlay = document.getElementById('icon-play');
  const iconPause = document.getElementById('icon-pause');
  const musicCaption = document.getElementById('music-caption');
  const progressBar = document.getElementById('player-progress-bar');

  let isPlaying = false;

  function setMusicState(playing) {
    isPlaying = playing;
    iconPlay?.classList.toggle('hidden', playing);
    iconPause?.classList.toggle('hidden', !playing);
    if (musicCaption) {
      musicCaption.textContent = playing ? 'Reproduciendo mi canción favorita' : 'Dale Play a mi canción favorita';
    }
  }

  openBtn?.addEventListener('click', () => {
    overlay?.classList.add('is-hidden');
    if (music) {
      music.volume = 0.7;
      music
        .play()
        .then(() => setMusicState(true))
        .catch(() => setMusicState(false));
    }
  });

  musicToggle?.addEventListener('click', () => {
    if (!music) return;
    if (isPlaying) {
      music.pause();
      setMusicState(false);
    } else {
      music.volume = 0.7;
      music
        .play()
        .then(() => setMusicState(true))
        .catch(() => setMusicState(false));
    }
  });

  musicRestart?.addEventListener('click', () => {
    if (!music) return;
    music.currentTime = 0;
    music
      .play()
      .then(() => setMusicState(true))
      .catch(() => {});
  });

  musicMute?.addEventListener('click', () => {
    if (!music) return;
    music.muted = !music.muted;
    musicMute.style.opacity = music.muted ? '0.45' : '1';
  });

  music?.addEventListener('timeupdate', () => {
    if (!music.duration || !progressBar) return;
    const pct = Math.min(100, (music.currentTime / music.duration) * 100);
    progressBar.style.width = `${pct}%`;
  });

  // =========================================================
  // Cuenta regresiva
  // =========================================================
  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMinutes = document.getElementById('cd-minutes');
  const cdSeconds = document.getElementById('cd-seconds');
  const cdStatus = document.getElementById('countdown-status');

  function pad(value) {
    return String(value).padStart(2, '0');
  }

  function updateCountdown() {
    const now = new Date();
    const diff = EVENT_DATE.getTime() - now.getTime();

    if (diff <= 0) {
      cdDays.textContent = '00';
      cdHours.textContent = '00';
      cdMinutes.textContent = '00';
      cdSeconds.textContent = '00';
      cdStatus.textContent = '¡Hoy es el gran día! Te esperamos a las 20:00 hrs.';
      return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    cdDays.textContent = pad(days);
    cdHours.textContent = pad(hours);
    cdMinutes.textContent = pad(minutes);
    cdSeconds.textContent = pad(seconds);
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // =========================================================
  // Modal y confirmación por WhatsApp
  // =========================================================
  const rsvpModal = document.getElementById('rsvp-modal');
  const openRsvpBtn = document.getElementById('open-rsvp-btn');
  const closeRsvpBtn = document.getElementById('close-rsvp-btn');
  const rsvpForm = document.getElementById('rsvp-form');
  const attendanceSelect = document.getElementById('attendance');
  const guestsCountGroup = document.getElementById('guests-count-group');
  const guestsCountSelect = document.getElementById('guests-count');

  openRsvpBtn?.addEventListener('click', () => {
    rsvpModal?.classList.remove('hidden');
  });

  closeRsvpBtn?.addEventListener('click', () => {
    rsvpModal?.classList.add('hidden');
  });

  rsvpModal?.addEventListener('click', (event) => {
    if (event.target === rsvpModal) {
      rsvpModal.classList.add('hidden');
    }
  });

  attendanceSelect?.addEventListener('change', () => {
    const attending = attendanceSelect.value === 'sí';
    guestsCountGroup.style.display = attending ? 'flex' : 'none';
    guestsCountSelect.disabled = !attending;
  });

  rsvpForm?.addEventListener('submit', (event) => {
    event.preventDefault();

    const guestName = document.getElementById('guest-name').value.trim();
    const attendance = attendanceSelect.value;
    const guestsCount = guestsCountSelect.value;
    const guestMessage = document.getElementById('guest-message').value.trim();

    if (!guestName) return;

    const lines = [
      '¡Hola! Confirmación para la graduación de *Jusiane Ramos García* (19 de diciembre, 20:00 hrs):',
      '',
      `• *Nombre:* ${guestName}`,
      attendance === 'sí'
        ? `• *Asistencia:* ¡Sí, confirmo mi asistencia! (${guestsCount === '1' ? '1 persona' : `${guestsCount} personas`})`
        : '• *Asistencia:* Lamentablemente no podré asistir, ¡muchas felicidades!'
    ];

    if (guestMessage) {
      lines.push(`• *Mensaje:* ${guestMessage}`);
    }

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    rsvpModal?.classList.add('hidden');
  });

  // =========================================================
  // Animación de aparición al hacer scroll
  // =========================================================
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }
})();
