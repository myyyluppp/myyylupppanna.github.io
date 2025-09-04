// Floating Hearts Animation
function createFloatingHeart() {
  const heartsContainer = document.getElementById("floating-hearts");
  const heart = document.createElement("div");
  heart.className = "floating-heart";

  const heartEmojis = ["💕", "💖", "💗", "💓", "💝", "💘", "💜", "❤️", "🧡", "💛", "💚", "💙"];
  heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];

  heart.style.left = Math.random() * 100 + "%";
  heart.style.animationDuration = Math.random() * 4 + 6 + "s";
  heart.style.fontSize = Math.random() * 1 + 1 + "rem";
  heart.style.animationDelay = Math.random() * 2 + "s";

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    if (heart.parentNode) {
      heart.remove();
    }
  }, 10000);
}

// Create floating hearts periodically
setInterval(createFloatingHeart, 800);

// Typewriter Effect
const loveMessages = ["Kamu bikin hariku lebih seru 😍", "Tanpa kamu, kopi pun jadi hambar ☕❤️", "Selalu kangen kamu 🥰", "Kalau ada ranking kebahagiaan, kamu juara 1-ku 🏆🥰", "Jangan lupa, kamu partner in crime terbaikku 🤭💖"];

let currentMessageIndex = 0;
let currentCharIndex = 0;
let isDeleting = false;

function typewriterEffect() {
  const typewriterElement = document.getElementById("typewriter");
  const currentMessage = loveMessages[currentMessageIndex];

  if (!isDeleting && currentCharIndex <= currentMessage.length) {
    typewriterElement.textContent = currentMessage.substring(0, currentCharIndex);
    currentCharIndex++;
    setTimeout(typewriterEffect, 100);
  } else if (isDeleting && currentCharIndex >= 0) {
    typewriterElement.textContent = currentMessage.substring(0, currentCharIndex);
    currentCharIndex--;
    setTimeout(typewriterEffect, 50);
  } else if (!isDeleting && currentCharIndex === currentMessage.length + 1) {
    setTimeout(() => {
      isDeleting = true;
      typewriterEffect();
    }, 2500);
  } else if (isDeleting && currentCharIndex < 0) {
    isDeleting = false;
    currentMessageIndex = (currentMessageIndex + 1) % loveMessages.length;
    setTimeout(typewriterEffect, 500);
  }
}

// Start typewriter after delay
setTimeout(typewriterEffect, 3000);

// Counter Animation
// Hitung dari tanggal jadian
const startDate = new Date(2025, 7, 5); // 1 Maret 2024
const today = new Date();
const diffTime = today.getTime() - startDate.getTime();
const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
let months = (today.getFullYear() - startDate.getFullYear()) * 12;
months += today.getMonth() - startDate.getMonth();
if (today.getDate() < startDate.getDate()) months--;

// Set hasil hitungan ke data-target
document.getElementById("months").setAttribute("data-target", months);
document.getElementById("days").setAttribute("data-target", diffDays);

// Counter Animation
function animateCounters() {
  const counters = document.querySelectorAll(".counter-number");
  counters.forEach((counter) => {
    const target = counter.getAttribute("data-target");
    if (target === "∞") {
      counter.textContent = "∞";
      return;
    }

    const targetNum = parseInt(target);
    let current = 0;
    const increment = targetNum / 50;

    const updateCounter = () => {
      if (current < targetNum) {
        current += increment;
        counter.textContent = Math.floor(current);
        setTimeout(updateCounter, 40);
      } else {
        counter.textContent = targetNum;
      }
    };

    updateCounter();
  });
}

// Mulai animasi
setTimeout(animateCounters, 1000);

// Surprise Modal Functions
function showSurprise() {
  const modal = document.getElementById("surpriseModal");
  modal.classList.add("active");

  // Create extra sparkles
  for (let i = 0; i < 15; i++) {
    setTimeout(() => createSparkle(), i * 100);
  }
}

function closeSurprise() {
  const modal = document.getElementById("surpriseModal");
  modal.classList.remove("active");
}

// Close modal on background click
document.getElementById("surpriseModal").addEventListener("click", function (e) {
  if (e.target === this) {
    closeSurprise();
  }
});

// Sparkle Effect
function createSparkle() {
  const sparkle = document.createElement("div");
  sparkle.className = "sparkle";
  sparkle.textContent = "✨";
  sparkle.style.left = Math.random() * window.innerWidth + "px";
  sparkle.style.top = Math.random() * window.innerHeight + "px";
  sparkle.style.zIndex = "9999";

  document.body.appendChild(sparkle);

  setTimeout(() => {
    sparkle.remove();
  }, 1500);
}

// Music Control
let isPlaying = false;
const bgMusic = document.getElementById("bgMusic");
const playBtn = document.getElementById("playBtn");
const musicStatus = document.getElementById("musicStatus");

function toggleMusic() {
  if (isPlaying) {
    bgMusic.pause();
    playBtn.textContent = "🎵";
    musicStatus.textContent = "Play Music";
    isPlaying = false;
  } else {
    bgMusic.play().catch((e) => {
      console.log("Audio play failed:", e);
    });
    playBtn.textContent = "⏸️";
    musicStatus.textContent = "Pause Music";
    isPlaying = true;
  }
}

// Memory photos click effect
document.querySelectorAll(".memory-photo").forEach((photo) => {
  photo.addEventListener("click", function () {
    this.style.animation = "heartbeat 0.6s ease";
    setTimeout(() => {
      this.style.animation = "";
    }, 600);
    createSparkle();
  });
});

// Random sparkles on mouse move
let sparkleTimeout;
document.addEventListener("mousemove", function (e) {
  clearTimeout(sparkleTimeout);
  sparkleTimeout = setTimeout(() => {
    if (Math.random() > 0.8) {
      const sparkle = document.createElement("div");
      sparkle.className = "sparkle";
      sparkle.textContent = "💖";
      sparkle.style.left = e.clientX + "px";
      sparkle.style.top = e.clientY + "px";
      sparkle.style.position = "fixed";
      sparkle.style.zIndex = "999";
      sparkle.style.pointerEvents = "none";

      document.body.appendChild(sparkle);

      setTimeout(() => {
        sparkle.remove();
      }, 1500);
    }
  }, 100);
});

// Keyboard shortcuts
document.addEventListener("keydown", function (e) {
  switch (e.key) {
    case " ":
      e.preventDefault();
      showSurprise();
      break;
    case "Escape":
      closeSurprise();
      break;
    case "m":
    case "M":
      toggleMusic();
      break;
  }
});

// Auto-create sparkles periodically
setInterval(createSparkle, 3000);

// Initialize page with welcome sparkles
setTimeout(() => {
  for (let i = 0; i < 10; i++) {
    setTimeout(createSparkle, i * 200);
  }
}, 1000);

// Easter egg: Konami code for extra surprise
let konamiCode = [];
const konamiSequence = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "KeyB", "KeyA"];

document.addEventListener("keydown", function (e) {
  konamiCode.push(e.code);
  konamiCode = konamiCode.slice(-10);

  if (konamiCode.join(",") === konamiSequence.join(",")) {
    // Special surprise for konami code
    document.body.style.animation = "rainbow 2s infinite";
    for (let i = 0; i < 50; i++) {
      setTimeout(createSparkle, i * 50);
    }
    setTimeout(() => {
      document.body.style.animation = "";
    }, 4000);
  }
});

// Add rainbow animation for easter egg
const rainbowStyle = document.createElement("style");
rainbowStyle.textContent = `
            @keyframes rainbow {
                0% { filter: hue-rotate(0deg); }
                100% { filter: hue-rotate(360deg); }
            }
        `;
document.head.appendChild(rainbowStyle);
