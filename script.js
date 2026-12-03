(() => {
  const WHATSAPP_NUMBER = '59175396179';
  const EVENT_DATE = new Date('2026-12-19T20:00:00-04:00');

  const overlay = document.getElementById('envelope-overlay');
  const openBtn = document.getElementById('open-invitation-btn');
  const music = document.getElementById('bg-music');
  const musicToggle = document.getElementById('music-toggle');

  let isPlaying = false;

  function fadeInAudio(audioEl, targetVolume = 0.65, durationMs = 1200) {
    audioEl.volume = 0;
    const steps = 24;
    const stepTime = durationMs / steps;
    const increment = targetVolume / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep += 1;
      audioEl.volume = Math.min(targetVolume, currentStep * increment);
      if (currentStep >= steps) {
        clearInterval(timer);
      }
    }, stepTime);
  }

  function updateMusicButton(playing) {
    isPlaying = playing;
    musicToggle.classList.toggle('playing', playing);
    musicToggle.querySelector('.music-label').textContent = playing ? 'Sonando' : 'Pausada';
  }

  function startMusic() {
    if (!music) return;
    musicToggle.classList.remove('hidden');
    music
      .play()
      .then(() => {
        fadeInAudio(music);
        updateMusicButton(true);
      })
      .catch(() => {
        updateMusicButton(false);
      });
  }

  openBtn?.addEventListener('click', () => {
    overlay.classList.add('is-hidden');
    startMusic();
  });

  musicToggle?.addEventListener('click', () => {
    if (!music) return;
    if (isPlaying) {
      music.pause();
      updateMusicButton(false);
    } else {
      music
        .play()
        .then(() => updateMusicButton(true))
        .catch(() => updateMusicButton(false));
    }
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
  // Formulario de confirmación por WhatsApp
  // =========================================================
  const rsvpForm = document.getElementById('rsvp-form');
  const attendanceSelect = document.getElementById('attendance');
  const guestsCountGroup = document.getElementById('guests-count-group');
  const guestsCountSelect = document.getElementById('guests-count');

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
  });

  // =========================================================
  // Animación al hacer scroll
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
      { threshold: 0.14 }
    );
    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  // =========================================================
  // Partículas doradas sutiles
  // =========================================================
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = document.getElementById('gold-particles');

  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles = Array.from({ length: 28 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1 + Math.random() * 2.2,
      vy: 0.18 + Math.random() * 0.35,
      vx: (Math.random() - 0.5) * 0.2,
      alpha: 0.2 + Math.random() * 0.45
    }));

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    function animate() {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.y -= p.vy;
        p.x += p.vx;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200, 162, 78, ${p.alpha})`;
        ctx.fill();
      }
      requestAnimationFrame(animate);
    }

    animate();
  }
})();
