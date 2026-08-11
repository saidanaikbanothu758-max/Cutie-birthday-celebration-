(function () {
  "use strict";

  function rand(min, max) { return Math.random() * (max - min) + min; }

  /* ----------------------------------------------------------
     1. AMBIENT BACKGROUND PARTICLES (stars, bokeh, hearts, petals)
  ---------------------------------------------------------- */
  const ambient = document.getElementById("ambient");
  const petalGlyphs = ["✿", "❀"];

  for (let i = 0; i < 6; i++) {
    const b = document.createElement("div");
    b.className = "bokeh";
    const size = rand(110, 240);
    b.style.width = size + "px";
    b.style.height = size + "px";
    b.style.top = rand(0, 100) + "%";
    b.style.left = rand(0, 100) + "%";
    b.style.background = i % 2 === 0 ? "rgba(255,179,209,.10)" : "rgba(201,182,240,.12)";
    b.style.animationDelay = rand(0, 6) + "s";
    ambient.appendChild(b);
  }
  for (let i = 0; i < 55; i++) {
    const s = document.createElement("div");
    s.className = "star";
    const size = rand(1, 2.6);
    s.style.width = size + "px";
    s.style.height = size + "px";
    s.style.top = rand(0, 100) + "%";
    s.style.left = rand(0, 100) + "%";
    s.style.animationDelay = rand(0, 4) + "s";
    s.style.animationDuration = rand(2.2, 4.6) + "s";
    ambient.appendChild(s);
  }
  for (let i = 0; i < 10; i++) {
    const h = document.createElement("span");
    h.className = "ambient-heart";
    h.textContent = "❤";
    h.style.left = rand(0, 100) + "%";
    h.style.fontSize = rand(10, 20) + "px";
    h.style.animationDuration = rand(12, 20) + "s";
    h.style.animationDelay = rand(0, 14) + "s";
    ambient.appendChild(h);
  }
  for (let i = 0; i < 10; i++) {
    const p = document.createElement("span");
    p.className = "petal";
    p.textContent = petalGlyphs[i % petalGlyphs.length];
    p.style.left = rand(0, 100) + "%";
    p.style.fontSize = rand(10, 16) + "px";
    p.style.color = i % 2 === 0 ? "#D4AF37" : "#E8B4BC";
    p.style.animationDuration = rand(11, 19) + "s";
    p.style.animationDelay = rand(0, 12) + "s";
    ambient.appendChild(p);
  }
  for (let i = 0; i < 16; i++) {
    const d = document.createElement("span");
    d.className = "dot";
    const size = rand(2, 4);
    d.style.width = size + "px";
    d.style.height = size + "px";
    d.style.top = rand(0, 100) + "%";
    d.style.left = rand(0, 100) + "%";
    d.style.animationDelay = rand(0, 4) + "s";
    ambient.appendChild(d);
  }

  /* ----------------------------------------------------------
     2. OPENING SCREEN PARTICLES
  ---------------------------------------------------------- */
  const openingParticles = document.getElementById("openingParticles");
  for (let i = 0; i < 24; i++) {
    const s = document.createElement("div");
    s.className = "star";
    const size = rand(1.5, 3);
    s.style.width = size + "px";
    s.style.height = size + "px";
    s.style.top = rand(0, 100) + "%";
    s.style.left = rand(0, 100) + "%";
    s.style.animationDelay = rand(0, 4) + "s";
    s.style.animationDuration = rand(2.2, 4.6) + "s";
    openingParticles.appendChild(s);
  }
  for (let i = 0; i < 6; i++) {
    const p = document.createElement("span");
    p.className = "petal";
    p.textContent = petalGlyphs[i % petalGlyphs.length];
    p.style.left = rand(0, 100) + "%";
    p.style.fontSize = rand(10, 16) + "px";
    p.style.color = "#D4AF37";
    p.style.animationDuration = rand(11, 18) + "s";
    p.style.animationDelay = rand(0, 10) + "s";
    openingParticles.appendChild(p);
  }

  /* ----------------------------------------------------------
     3. MUSIC CONTROL — single audio element, real user gesture
  ---------------------------------------------------------- */
  const music = document.getElementById("bgMusic");
  const musicBtn = document.getElementById("musicBtn");
  const musicLabel = document.getElementById("musicLabel");
  let musicPlaying = false;

  async function startMusic() {
    if (musicPlaying) return;
    music.volume = 0.42;
    try {
      await music.play();
      // only flip to "playing" state once playback has actually started
      musicPlaying = true;
      musicBtn.classList.add("playing");
      musicLabel.textContent = "Music Playing";
    } catch (err) {
      // autoplay blocked, or the file failed to load — fail gracefully,
      // leave the button as "Play Music" so the user can simply try again
      musicPlaying = false;
      musicBtn.classList.remove("playing");
      musicLabel.textContent = "Play Music";
    }
  }

  function toggleMusic() {
    if (musicPlaying) {
      music.pause();
      musicPlaying = false;
      musicBtn.classList.remove("playing");
      musicLabel.textContent = "Play Music";
    } else {
      startMusic();
    }
  }
  musicBtn.addEventListener("click", toggleMusic);

  /* ----------------------------------------------------------
     4. OPEN YOUR SURPRISE
  ---------------------------------------------------------- */
  const openingScreen = document.getElementById("openingScreen");
  const mainSite = document.getElementById("mainSite");
  const siteNav = document.getElementById("siteNav");

  document.getElementById("openSurpriseBtn").addEventListener("click", () => {
    startMusic();
    openingScreen.classList.add("hidden");
    setTimeout(() => {
      musicBtn.classList.add("show");
      burstHearts(14);
      burstConfetti(50);
    }, 300);
  });

  /* ----------------------------------------------------------
     5. NAVIGATION
  ---------------------------------------------------------- */
  window.addEventListener("scroll", () => {
    siteNav.classList.toggle("scrolled", window.scrollY > 40);
  });

  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    mobileMenu.classList.toggle("open");
  });

  document.querySelectorAll("[data-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.target);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      hamburger.classList.remove("open");
      mobileMenu.classList.remove("open");
    });
  });

  /* ----------------------------------------------------------
     6. SCROLL REVEAL
  ---------------------------------------------------------- */
  const revealEls = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add("in"), (i % 6) * 90);
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );
  revealEls.forEach((el) => io.observe(el));

  /* ----------------------------------------------------------
     7. CAKE ENTRANCE ANIMATION (bottom -> middle -> top -> candles -> plate)
  ---------------------------------------------------------- */
  const cakeStage = document.querySelector(".cake-stage");
  const tierBottom = document.getElementById("tierBottom");
  const tierMid = document.getElementById("tierMid");
  const tierTop = document.getElementById("tierTop");
  const candlesEl = document.getElementById("candles");
  const plateEl = document.getElementById("plate");

  const cakeIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          plateEl.classList.add("in");
          tierBottom.classList.add("in");
          tierMid.classList.add("in");
          tierTop.classList.add("in");
          candlesEl.classList.add("in");
          cakeIO.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );
  if (cakeStage) cakeIO.observe(cakeStage);

  /* ----------------------------------------------------------
     8. MAKE A WISH INTERACTION
  ---------------------------------------------------------- */
  const overlay = document.createElement("div");
  overlay.className = "dark-overlay";
  document.body.appendChild(overlay);
  const wishStars = document.createElement("div");
  wishStars.className = "wish-stars";
  document.body.appendChild(wishStars);

  const wishBtn = document.getElementById("wishBtn");
  const theCake = document.getElementById("theCake");
  const wishMsg = document.getElementById("wishMsg");
  let wishInProgress = false;

  function blowCandles() {
    theCake.querySelectorAll(".candle").forEach((c, i) => {
      setTimeout(() => c.classList.add("blown"), i * 120);
    });
  }
  function relightCandles() {
    theCake.querySelectorAll(".candle").forEach((c) => c.classList.remove("blown"));
  }
  function spawnWishStars() {
    wishStars.innerHTML = "";
    for (let i = 0; i < 22; i++) {
      const s = document.createElement("span");
      s.textContent = "✦";
      s.style.top = rand(5, 95) + "%";
      s.style.left = rand(5, 95) + "%";
      s.style.fontSize = rand(10, 20) + "px";
      s.style.animationDelay = rand(0, 1.2) + "s";
      wishStars.appendChild(s);
    }
  }

  wishBtn.addEventListener("click", () => {
    if (wishInProgress) return;
    wishInProgress = true;
    wishBtn.disabled = true;

    blowCandles();
    overlay.classList.add("show");
    spawnWishStars();
    wishMsg.textContent = "Make a wish, Cutie... ✨";

    setTimeout(() => {
      overlay.classList.remove("show");
      wishStars.innerHTML = "";
      burstConfetti(90);
      burstHearts(22);
      wishMsg.textContent = "May every little wish in your heart find its way to you. ❤️";

      setTimeout(() => {
        relightCandles();
        wishBtn.disabled = false;
        wishInProgress = false;
      }, 2400);
    }, 2000);
  });

  /* ----------------------------------------------------------
     9. CONFETTI / HEART BURST (vanilla JS, no dependencies)
  ---------------------------------------------------------- */
  const confettiColors = ["#D4AF37", "#E8B4BC", "#F5DCA8", "#D98FA0", "#FFFDF7", "#C9A227"];

  function burstConfetti(count) {
    for (let i = 0; i < count; i++) {
      const piece = document.createElement("div");
      piece.className = "confetti-piece";
      const size = rand(6, 11);
      piece.style.width = size + "px";
      piece.style.height = size * 0.4 + "px";
      piece.style.background = confettiColors[Math.floor(rand(0, confettiColors.length))];
      piece.style.left = rand(0, 100) + "vw";
      const duration = rand(2.6, 4.4);
      const rot = rand(180, 720);
      const drift = rand(-120, 120);
      piece.style.transition = `transform ${duration}s cubic-bezier(.2,.7,.4,1), opacity ${duration}s ease-out`;
      document.body.appendChild(piece);
      requestAnimationFrame(() => {
        piece.style.transform = `translate(${drift}px, ${window.innerHeight + 40}px) rotate(${rot}deg)`;
        piece.style.opacity = "0";
      });
      setTimeout(() => piece.remove(), duration * 1000 + 100);
    }
  }

  function burstHearts(count) {
    for (let i = 0; i < count; i++) {
      const h = document.createElement("div");
      h.className = "burst-heart";
      h.textContent = Math.random() > 0.5 ? "❤" : "💗";
      h.style.left = rand(10, 90) + "vw";
      h.style.top = "100vh";
      h.style.fontSize = rand(14, 28) + "px";
      h.style.opacity = "0.95";
      const duration = rand(3, 5);
      const drift = rand(-60, 60);
      h.style.transition = `transform ${duration}s ease-out, opacity ${duration}s ease-out`;
      document.body.appendChild(h);
      requestAnimationFrame(() => {
        h.style.transform = `translate(${drift}px, -110vh) rotate(${rand(-30, 30)}deg)`;
        h.style.opacity = "0";
      });
      setTimeout(() => h.remove(), duration * 1000 + 100);
    }
  }

  /* ----------------------------------------------------------
     10. FINALE AMBIENT PARTICLES
  ---------------------------------------------------------- */
  const finaleParticles = document.getElementById("finaleParticles");
  for (let i = 0; i < 8; i++) {
    const p = document.createElement("span");
    p.className = "petal";
    p.textContent = petalGlyphs[i % petalGlyphs.length];
    p.style.left = rand(0, 100) + "%";
    p.style.fontSize = rand(10, 16) + "px";
    p.style.color = i % 2 === 0 ? "#D4AF37" : "#E8B4BC";
    p.style.animationDuration = rand(13, 20) + "s";
    p.style.animationDelay = rand(0, 14) + "s";
    finaleParticles.appendChild(p);
  }
  for (let i = 0; i < 18; i++) {
    const s = document.createElement("span");
    s.className = "star";
    const size = rand(1.5, 3);
    s.style.width = size + "px";
    s.style.height = size + "px";
    s.style.top = rand(0, 100) + "%";
    s.style.left = rand(0, 100) + "%";
    s.style.animationDelay = rand(0, 4) + "s";
    s.style.animationDuration = rand(2.4, 4.8) + "s";
    finaleParticles.appendChild(s);
  }

  /* ----------------------------------------------------------
     11. SAFETY NET AGAINST HORIZONTAL SCROLL
  ---------------------------------------------------------- */
  document.documentElement.style.maxWidth = "100vw";
})();
