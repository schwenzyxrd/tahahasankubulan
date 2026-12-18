const items = Array.from(document.querySelectorAll(".gallery-item"));
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const closeBtn = document.getElementById("lightboxClose");
const prevBtn = document.getElementById("lightboxPrev");
const nextBtn = document.getElementById("lightboxNext");

const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");

let currentIndex = 0;

function updateMusicUI(isPlaying) {
  musicToggle.classList.toggle("playing", isPlaying);
  musicLabel.textContent = isPlaying ? "Müzik: Açık" : "Müzik: Kapalı";
}

function tryPlayMusic() {
  if (!bgMusic) return;
  bgMusic.muted = false;
  bgMusic.volume = 0.5;
  const playPromise = bgMusic.play();
  if (playPromise !== undefined) {
    playPromise
      .then(() => updateMusicUI(true))
      .catch(() => updateMusicUI(false));
  }
}

// Sayfa açılır açılmaz başlatmayı dene
tryPlayMusic();
window.addEventListener("DOMContentLoaded", tryPlayMusic);
window.addEventListener("load", tryPlayMusic);
bgMusic.addEventListener("canplay", () => {
  if (bgMusic.paused) tryPlayMusic();
}, { once: true });

// Tarayıcı otomatik oynatmayı engellerse ilk dokunuşta/kaydırmada hemen aç
function unlockAudio() {
  if (bgMusic.paused) {
    tryPlayMusic();
  }
  if (!bgMusic.paused) {
    window.removeEventListener("pointerdown", unlockAudio);
    window.removeEventListener("touchstart", unlockAudio);
    window.removeEventListener("keydown", unlockAudio);
    window.removeEventListener("scroll", unlockAudio);
  }
}

window.addEventListener("pointerdown", unlockAudio);
window.addEventListener("touchstart", unlockAudio, { passive: true });
window.addEventListener("keydown", unlockAudio);
window.addEventListener("scroll", unlockAudio, { passive: true });

musicToggle.addEventListener("click", (e) => {
  e.stopPropagation();
  if (bgMusic.paused) {
    tryPlayMusic();
  } else {
    bgMusic.pause();
    updateMusicUI(false);
  }
});

function showImage(index) {
  currentIndex = (index + items.length) % items.length;
  const item = items[currentIndex];
  lightboxImg.src = item.dataset.src;
  lightboxImg.alt = item.dataset.caption || "Galeri fotoğrafı";
  lightboxCaption.textContent = item.dataset.caption || "";
}

function openLightbox(index) {
  showImage(index);
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

items.forEach((item, index) => {
  item.addEventListener("click", () => openLightbox(index));
});

closeBtn.addEventListener("click", closeLightbox);
prevBtn.addEventListener("click", () => showImage(currentIndex - 1));
nextBtn.addEventListener("click", () => showImage(currentIndex + 1));

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") showImage(currentIndex - 1);
  if (e.key === "ArrowRight") showImage(currentIndex + 1);
});
