// ===============================
// NAVBAR SCROLL SHRINK
// ===============================
const header = document.querySelector(".site-header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// ===============================
// MOBILE NAV TOGGLE
// ===============================
const nav = document.querySelector(".nav");
const toggleBtn = document.querySelector(".nav-toggle");

toggleBtn.addEventListener("click", () => {
  nav.classList.toggle("nav-open");
});

// Close menu when clicking a link (mobile)
document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("nav-open");
  });
});

// ===============================
// HERO FADE-IN ON LOAD
// ===============================
window.addEventListener("load", () => {
  document.querySelector(".hero-title").classList.add("show");
  document.querySelector(".hero-sub").classList.add("show");
  document.querySelector(".hero-buttons").classList.add("show");
});

// ===============================
// SCROLL REVEAL (Universal)
// ===============================
const revealEls = document.querySelectorAll(".reveal");

const revealOnScroll = () => {
  revealEls.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add("reveal-show");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
revealOnScroll(); // trigger on load

// ===============================
// HERO PARALLAX (Fix: target image only by ID)
// ===============================
const heroBg = document.getElementById("hero-bg");

window.addEventListener("scroll", () => {
  if (!heroBg) return;
  const offset = window.scrollY * 0.12;
  heroBg.style.transform = `translateY(${offset}px)`;
});
