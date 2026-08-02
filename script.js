/* ============================================================
   National Girlfriend Day — Script
   Vanilla JS. No dependencies.
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------------
     0. Ambient particle background (canvas)
     --------------------------------------------------------- */
  (function particles() {
    const canvas = document.getElementById('particles');
    const ctx = canvas.getContext('2d');
    let w, h, dots = [];
    const COUNT = 46;

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    for (let i = 0; i < COUNT; i++) {
      dots.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.6 + 0.4,
        vy: Math.random() * 0.18 + 0.04,
        vx: (Math.random() - 0.5) * 0.08,
        hue: Math.random() > 0.5 ? '108,99,255' : '255,107,154',
        alpha: Math.random() * 0.5 + 0.15
      });
    }

    function tick() {
      ctx.clearRect(0, 0, w, h);
      dots.forEach(d => {
        d.y -= d.vy;
        d.x += d.vx;
        if (d.y < -10) { d.y = h + 10; d.x = Math.random() * w; }
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${d.hue},${d.alpha})`;
        ctx.shadowBlur = 6;
        ctx.shadowColor = `rgba(${d.hue},0.8)`;
        ctx.fill();
      });
      requestAnimationFrame(tick);
    }
    tick();
  })();

  /* ---------------------------------------------------------
     1. Typewriter intro sequence
     --------------------------------------------------------- */
  (function typewriter() {
    const el = document.getElementById('typewriter');
    const openBtn = document.getElementById('open-surprise');
    const lines = [
      'Happy National Girlfriend Day, Yanyan my wifeyyy.',
      "Murag uyab di raba HAHAHAHA",
      "But I wanted to make something just for you."
    ];

    let lineIndex = 0;

    function typeLine(text, cb) {
      el.textContent = '';
      const cursor = document.createElement('span');
      cursor.className = 'cursor';
      cursor.textContent = '\u00A0';
      let i = 0;

      function step() {
        if (i <= text.length) {
          el.textContent = text.slice(0, i);
          el.appendChild(cursor);
          i++;
          setTimeout(step, 38);
        } else {
          setTimeout(cb, 900);
        }
      }
      step();
    }

    function next() {
      if (lineIndex < lines.length) {
        typeLine(lines[lineIndex], () => {
          lineIndex++;
          next();
        });
      } else {
        openBtn.hidden = false;
        requestAnimationFrame(() => openBtn.classList.add('is-visible'));
      }
    }

    setTimeout(next, 500);
  })();

  /* ---------------------------------------------------------
     2. Transition from opening -> main content
     --------------------------------------------------------- */
  (function openSurprise() {
    const openBtn = document.getElementById('open-surprise');
    const opening = document.getElementById('opening');
    const veil = document.getElementById('transition-veil');
    const main = document.getElementById('main-content');

    openBtn.addEventListener('click', () => {
      veil.classList.add('active');

      setTimeout(() => {
        opening.hidden = true;
        main.hidden = false;

        const hero = document.querySelector('.hero-section');
        if (hero) {
          hero.scrollIntoView({ behavior: 'auto', block: 'start' });
        } else {
          window.scrollTo(0, 0);
        }

        // start music softly if user hasn't muted intent (still requires toggle to actually play,
        // browsers block autoplay with sound — handled by music toggle)
        requestAnimationFrame(() => {
          veil.classList.remove('active');
          veil.classList.add('fading-out');
          initRevealObserver();
        });
      }, 650);
    });
  })();

  /* ---------------------------------------------------------
     3. Scroll reveal system for .reveal-child elements
     --------------------------------------------------------- */
  function initRevealObserver() {
    const groups = document.querySelectorAll('.reveal-parent');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const children = entry.target.querySelectorAll('.reveal-child');
          children.forEach((child, i) => {
            child.style.transitionDelay = `${i * 0.12}s`;
            child.classList.add('is-visible');
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.25 });

    groups.forEach(g => observer.observe(g));

    // Hero section is already in view at load — reveal immediately
    const hero = document.querySelector('.hero-section');
    if (hero) {
      const rect = hero.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        hero.querySelectorAll('.reveal-child').forEach((child, i) => {
          child.style.transitionDelay = `${i * 0.12}s`;
          child.classList.add('is-visible');
        });
        observer.unobserve(hero);
      }
    }
  }

  /* ---------------------------------------------------------
     4. Video card behavior
     --------------------------------------------------------- */
  (function videoCard() {
    const video = document.getElementById('main-video');
    const poster = document.getElementById('video-poster');
    const playBtn = document.getElementById('play-video');
    const missing = document.getElementById('video-missing');
    const letterSection = document.getElementById('letter-section');

    // Check whether the video source actually resolves
    video.addEventListener('error', showMissing, true);
    video.querySelector('source').addEventListener('error', showMissing);

    function showMissing() {
      poster.hidden = true;
      missing.hidden = false;
    }

    // If metadata never loads within a short window, assume missing
    let resolved = false;
    const frame = document.getElementById('video-frame');
    video.addEventListener('loadedmetadata', () => {
      resolved = true;
      // Match the frame's shape to the video's real dimensions so
      // landscape (or any ratio) video is never cropped or stretched.
      if (video.videoWidth && video.videoHeight) {
        frame.style.aspectRatio = `${video.videoWidth} / ${video.videoHeight}`;
      }
    });
    setTimeout(() => {
      if (!resolved && video.readyState === 0) showMissing();
    }, 1800);

    playBtn.addEventListener('click', () => {
      poster.classList.add('hidden-poster');
      video.setAttribute('controls', 'true');
      video.play().catch(() => {
        // playback blocked or file missing
        showMissing();
      });
    });

    video.addEventListener('ended', () => {
      if (letterSection) {
        letterSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  })();

  /* ---------------------------------------------------------
     5. Random compliment generator
     --------------------------------------------------------- */
  (function compliments() {
    const compliments = [
      "Kyuttt mo smile",
      "I always enjoy talking with you",
      "You make me feel comfortable.",
      "You're pretty, inside and out sheesh",
      "Malita konti ra HAHAHA.",
      "Mura'g linta, clingy kaayo WAHAHAHA",
      "Love the way u smile sheesh",
      "Hangol og kiss",
      "Hangol og hugs",
      "Tabian murag among silingan",
      "Selosa yiieeks HAHAHAHA",
      "Lablab niyas Jolo",
      "Hot af yiieeks",
      "Duha kabuok buko buko WAHAHAHAHAHA",
      "Taas self confidence",
      "Genius murag si Einstein yiieeks",
      "Mura'g artista, gwapa kaayo",
      "Mura'g chocolate, very sweet",
      "Caring konti lang HAHAHAHA",
      "Murag di mahutdan energy",
      "Rap God murag si Eminem",
      "Your smile is one of my fav things",
      "Dancer murag si Michael Jackson yiieeks",
    ];

    const btn = document.getElementById('compliment-btn');
    const text = document.getElementById('compliment-text');
    let lastIndex = -1;

    btn.addEventListener('click', () => {
      let idx;
      do { idx = Math.floor(Math.random() * compliments.length); }
      while (idx === lastIndex && compliments.length > 1);
      lastIndex = idx;

      text.classList.add('swap');
      setTimeout(() => {
        text.textContent = compliments[idx];
        text.classList.remove('swap');
      }, 220);
    });
  })();

  /* ---------------------------------------------------------
     6. Floating hearts (ambient + tap to pop)
     --------------------------------------------------------- */
  (function floatingHearts() {
    const layer = document.getElementById('floating-hearts');
    const glyphs = ['❤', '💗', '💕'];

    function spawnHeart() {
      const heart = document.createElement('span');
      heart.className = 'floating-heart';
      heart.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
      const startX = Math.random() * window.innerWidth;
      heart.style.left = `${startX}px`;
      heart.style.setProperty('--drift', `${(Math.random() - 0.5) * 120}px`);
      const duration = 9 + Math.random() * 6;
      heart.style.animationDuration = `${duration}s`;
      heart.style.fontSize = `${14 + Math.random() * 14}px`;

      heart.addEventListener('click', () => popHeart(heart));

      layer.appendChild(heart);
      setTimeout(() => heart.remove(), duration * 1000 + 500);
    }

    function popHeart(heart) {
      const rect = heart.getBoundingClientRect();
      heart.classList.add('heart-pop');

      for (let i = 0; i < 6; i++) {
        const s = document.createElement('span');
        s.className = 'sparkle';
        const angle = (Math.PI * 2 * i) / 6;
        const dist = 24 + Math.random() * 16;
        s.style.setProperty('--sx', `${Math.cos(angle) * dist}px`);
        s.style.setProperty('--sy', `${Math.sin(angle) * dist}px`);
        s.style.left = `${rect.left + rect.width / 2}px`;
        s.style.top = `${rect.top + rect.height / 2}px`;
        layer.appendChild(s);
        setTimeout(() => s.remove(), 650);
      }

      setTimeout(() => heart.remove(), 480);
    }

    setInterval(spawnHeart, 1400);
    for (let i = 0; i < 3; i++) setTimeout(spawnHeart, i * 500);
  })();

  /* ---------------------------------------------------------
     7. "One Last Thing..." surprise reveal
     --------------------------------------------------------- */
  (function surprise() {
    const btn = document.getElementById('surprise-btn');
    const card = document.getElementById('surprise-card');
    const section = document.getElementById('surprise-section');

    btn.addEventListener('click', () => {
      section.classList.add('darkened');
      card.hidden = false;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => card.classList.add('is-visible'));
      });
      btn.style.opacity = '0.5';
      btn.disabled = true;
    });
  })();

  /* ---------------------------------------------------------
     8. Ending confetti burst (triggered when ending in view)
     --------------------------------------------------------- */
  (function confetti() {
    const canvas = document.getElementById('confetti');
    const ctx = canvas.getContext('2d');
    let w, h;
    let particlesArr = [];
    let running = false;

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    const colors = ['#6C63FF', '#FF6B9A', '#FFFFFF'];

    function burst() {
      if (running) return;
      running = true;
      particlesArr = [];
      for (let i = 0; i < 90; i++) {
        particlesArr.push({
          x: w / 2 + (Math.random() - 0.5) * 60,
          y: h * 0.35,
          vx: (Math.random() - 0.5) * 8,
          vy: Math.random() * -8 - 2,
          size: Math.random() * 6 + 3,
          color: colors[Math.floor(Math.random() * colors.length)],
          rotation: Math.random() * 360,
          vr: (Math.random() - 0.5) * 10,
          gravity: 0.15,
          life: 0
        });
      }
      requestAnimationFrame(loop);
    }

    function loop() {
      ctx.clearRect(0, 0, w, h);
      let alive = false;
      particlesArr.forEach(p => {
        p.vy += p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vr;
        p.life++;
        if (p.y < h + 20 && p.life < 260) alive = true;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, 1 - p.life / 260);
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        ctx.restore();
      });

      if (alive) {
        requestAnimationFrame(loop);
      } else {
        ctx.clearRect(0, 0, w, h);
        running = false;
      }
    }

    const ending = document.getElementById('ending-section');
    if (ending) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            burst();
            obs.disconnect();
          }
        });
      }, { threshold: 0.5 });
      obs.observe(ending);
    }
  })();

  /* ---------------------------------------------------------
     9. Background music toggle
     --------------------------------------------------------- */
  (function music() {
    const btn = document.getElementById('music-toggle');
    const audio = document.getElementById('bg-music');
    audio.volume = 0.35;

    btn.addEventListener('click', () => {
      if (audio.paused) {
        audio.play().then(() => {
          btn.classList.add('playing');
        }).catch(() => {
          // music.mp3 likely missing — fail silently, keep UI honest
          btn.classList.remove('playing');
        });
      } else {
        audio.pause();
        btn.classList.remove('playing');
      }
    });
  })();

});