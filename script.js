/* ============================================================
   Sorry, Pari 🌸 — shared script
   Handles: loading screen, password gate, floating hearts/petals/
   sparkles, background music, nav highlighting, gift boxes,
   envelope + letter reveal, forgive page interactions.
   ============================================================ */

const SITE_PASSWORD = "2008";
const UNLOCK_KEY = "pari_site_unlocked";

/* ---------------- Loading screen ---------------- */
function initLoadingScreen() {
  const screen = document.getElementById("loading-screen");
  if (!screen) return;
  const fill = document.getElementById("loader-fill");
  let progress = 0;
  const timer = setInterval(() => {
    progress += Math.random() * 18 + 8;
    if (progress >= 100) {
      progress = 100;
      clearInterval(timer);
      setTimeout(() => screen.classList.add("hidden"), 350);
    }
    if (fill) fill.style.width = progress + "%";
  }, 220);
}

/* ---------------- Password gate ---------------- */
function initPasswordGate() {
  const gate = document.getElementById("password-gate");
  if (!gate) return;

  if (sessionStorage.getItem(UNLOCK_KEY) === "true") {
    gate.classList.add("hidden");
    return;
  }

  const input = document.getElementById("password-input");
  const btn = document.getElementById("password-submit");
  const error = document.getElementById("gate-error");
  const card = gate.querySelector(".gate-card");

  function tryUnlock() {
    if (input.value.trim() === SITE_PASSWORD) {
      sessionStorage.setItem(UNLOCK_KEY, "true");
      gate.classList.add("hidden");
    } else {
      error.textContent = "Hmm, that's not it. Try again, love \uD83D\uDC97";
      card.classList.remove("shake");
      void card.offsetWidth;
      card.classList.add("shake");
    }
  }

  btn && btn.addEventListener("click", tryUnlock);
  input && input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") tryUnlock();
  });
}

/* Guard: on inner pages, if not unlocked, send back to index */
function guardInnerPage() {
  const file = location.pathname.split("/").pop();
  const isIndex = !file || file === "index.html";
  if (isIndex) return;
  if (sessionStorage.getItem(UNLOCK_KEY) !== "true") {
    window.location.href = "index.html";
  }
}

/* ---------------- Floating hearts / petals / sparkles ---------------- */
function initFX() {
  const layer = document.getElementById("fx-layer");
  if (!layer) return;

  const hearts = ["💗", "💕", "💖", "💘"];
  const petals = ["🌸", "🌺", "🌷"];

  function spawnHeart() {
    const el = document.createElement("span");
    el.className = "fx-heart";
    el.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    const left = Math.random() * 100;
    const duration = 8 + Math.random() * 6;
    const drift = (Math.random() * 80 - 40) + "px";
    el.style.left = left + "vw";
    el.style.bottom = "-40px";
    el.style.fontSize = 14 + Math.random() * 16 + "px";
    el.style.setProperty("--drift", drift);
    el.style.animationDuration = duration + "s";
    layer.appendChild(el);
    setTimeout(() => el.remove(), duration * 1000 + 200);
  }

  function spawnPetal() {
    const el = document.createElement("span");
    el.className = "fx-petal";
    el.textContent = petals[Math.floor(Math.random() * petals.length)];
    const left = Math.random() * 100;
    const duration = 9 + Math.random() * 7;
    const drift = (Math.random() * 120 - 60) + "px";
    el.style.left = left + "vw";
    el.style.top = "-30px";
    el.style.fontSize = 14 + Math.random() * 14 + "px";
    el.style.setProperty("--drift", drift);
    el.style.animationDuration = duration + "s";
    layer.appendChild(el);
    setTimeout(() => el.remove(), duration * 1000 + 200);
  }

  function spawnSparkle() {
    const el = document.createElement("span");
    el.className = "fx-sparkle";
    el.textContent = "✨";
    el.style.left = Math.random() * 100 + "vw";
    el.style.top = Math.random() * 100 + "vh";
    el.style.animationDuration = 1.6 + Math.random() * 1.4 + "s";
    layer.appendChild(el);
    setTimeout(() => el.remove(), 3200);
  }

  setInterval(spawnHeart, 900);
  setInterval(spawnPetal, 1100);
  setInterval(spawnSparkle, 700);

  for (let i = 0; i < 6; i++) {
    setTimeout(spawnHeart, i * 300);
    setTimeout(spawnPetal, i * 400);
  }
}

/* ---------------- Background music ---------------- */
function initMusic() {
  const audio = document.getElementById("bg-music");
  const toggle = document.getElementById("music-toggle");
  if (!audio || !toggle) return;

  let playing = false;

  function updateIcon() {
    toggle.textContent = playing ? "🔊" : "🔈";
    toggle.classList.toggle("playing", playing);
  }

  toggle.addEventListener("click", () => {
    if (playing) {
      audio.pause();
      playing = false;
    } else {
      audio.play().catch(() => {
        toggle.title = "Add assets/audio/music.mp3 to enable music";
      });
      playing = true;
    }
    updateIcon();
  });

  updateIcon();
}

/* ---------------- Nav active state ---------------- */
function initNavActive() {
  const page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((a) => {
    if (a.getAttribute("href") === page) a.classList.add("active");
  });
}

/* ---------------- Gift boxes ---------------- */
function initGiftBoxes() {
  const boxes = document.querySelectorAll(".gift-box");
  const messages = [
    "You make my world softer \uD83D\uDC96",
    "Forever grateful for you \uD83C\uDF38",
    "You're my favorite person \uD83D\uDC95",
    "I'm sorry, and I mean it \uD83E\uDD7A",
    "My heart is (and was always) yours \uD83D\uDC9E",
  ];
  boxes.forEach((box) => {
    box.addEventListener("click", () => {
      if (box.classList.contains("opened")) return;
      box.classList.add("opened");
      box.textContent = "🎁💝";
      const msgEl = box.parentElement.querySelector(".gift-message");
      if (msgEl) {
        msgEl.textContent = messages[Math.floor(Math.random() * messages.length)];
      }
      burstHeartsAt(box);
    });
  });
}

function burstHeartsAt(el) {
  const rect = el.getBoundingClientRect();
  const layer = document.getElementById("fx-layer");
  if (!layer) return;
  for (let i = 0; i < 10; i++) {
    const heart = document.createElement("span");
    heart.className = "fx-heart";
    heart.textContent = "💗";
    heart.style.left = rect.left + rect.width / 2 + (Math.random() * 60 - 30) + "px";
    heart.style.top = rect.top + "px";
    heart.style.bottom = "auto";
    heart.style.position = "fixed";
    heart.style.setProperty("--drift", (Math.random() * 100 - 50) + "px");
    heart.style.animationDuration = "1.8s";
    layer.appendChild(heart);
    setTimeout(() => heart.remove(), 2000);
  }
}

/* ---------------- Envelope + letter ---------------- */
function initEnvelope() {
  const envelope = document.getElementById("envelope");
  const letterFull = document.getElementById("letter-full");
  if (!envelope) return;

  envelope.addEventListener("click", () => {
    if (envelope.classList.contains("open")) return;
    envelope.classList.add("open");
    setTimeout(() => {
      letterFull && letterFull.classList.add("show");
      letterFull && letterFull.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 700);
  });
}

/* ---------------- Gallery lightbox ---------------- */
function initGallery() {
  const items = document.querySelectorAll(".gallery-item");
  const lightbox = document.getElementById("lightbox");
  if (!items.length || !lightbox) return;

  const lbImg = document.getElementById("lightbox-img");
  const lbCaption = document.getElementById("lightbox-caption");
  const closeBtn = document.getElementById("lightbox-close");

  items.forEach((item) => {
    item.addEventListener("click", () => {
      const img = item.querySelector("img");
      const caption = item.dataset.caption || "";
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lbCaption.textContent = caption;
      lightbox.classList.add("active");
    });
  });

  function close() { lightbox.classList.remove("active"); }
  closeBtn && closeBtn.addEventListener("click", close);
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) close(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
}

/* ---------------- Forgive page ---------------- */
function initForgivePage() {
  const yesBtn = document.getElementById("btn-yes");
  const waitBtn = document.getElementById("btn-wait");
  const container = document.querySelector(".forgive-buttons");
  const result = document.getElementById("forgive-result");
  const counter = document.getElementById("wait-counter");
  if (!yesBtn || !waitBtn || !container) return;

  let dodges = 0;

  function moveWaitButton() {
    const bounds = container.getBoundingClientRect();
    const btnW = waitBtn.offsetWidth;
    const btnH = waitBtn.offsetHeight;
    const maxX = Math.max(bounds.width - btnW, 0);
    const maxY = Math.max(bounds.height - btnH, 0);
    const x = Math.random() * maxX;
    const y = Math.random() * maxY;
    waitBtn.style.position = "absolute";
    waitBtn.style.left = x + "px";
    waitBtn.style.top = y + "px";
    dodges++;
    if (counter) {
      const lines = [
        "nice try 🥺",
        "not so fast, princess catcher 😅",
        "she's just shy...",
        "okay okay, but really — think about it 💭",
        "it keeps running because it knows the answer is Yes 💗",
      ];
      counter.textContent = lines[Math.min(dodges - 1, lines.length - 1)];
    }
  }

  container.style.position = "relative";
  waitBtn.addEventListener("mouseenter", moveWaitButton);
  waitBtn.addEventListener("click", (e) => {
    e.preventDefault();
    moveWaitButton();
  });
  waitBtn.addEventListener("touchstart", (e) => {
    e.preventDefault();
    moveWaitButton();
  }, { passive: false });

  yesBtn.addEventListener("click", () => {
    launchConfetti();
    if (result) {
      result.textContent = "Yay! You just made me the happiest person alive 💖 Thank you for forgiving me, my Princess.";
    }
    waitBtn.style.display = "none";
    burstHeartsFullscreen();
  });
}

function launchConfetti() {
  const colors = ["#ff9fc7", "#e0567c", "#c9a0ff", "#f3c96b", "#fff7fb"];
  for (let i = 0; i < 70; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDuration = 2.5 + Math.random() * 2 + "s";
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    piece.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 5000);
  }
}

function burstHeartsFullscreen() {
  const layer = document.getElementById("fx-layer");
  if (!layer) return;
  for (let i = 0; i < 24; i++) {
    const heart = document.createElement("span");
    heart.className = "fx-heart";
    heart.textContent = ["💗", "💕", "💖"][Math.floor(Math.random() * 3)];
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-30px";
    heart.style.setProperty("--drift", (Math.random() * 140 - 70) + "px");
    heart.style.animationDuration = 3 + Math.random() * 2 + "s";
    heart.style.fontSize = 18 + Math.random() * 18 + "px";
    layer.appendChild(heart);
    setTimeout(() => heart.remove(), 5200);
  }
}

/* ---------------- Init ---------------- */
document.addEventListener("DOMContentLoaded", () => {
  initLoadingScreen();
  initPasswordGate();
  guardInnerPage();
  initFX();
  initMusic();
  initNavActive();
  initGiftBoxes();
  initEnvelope();
  initGallery();
  initForgivePage();
});
