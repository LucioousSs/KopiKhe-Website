// ===========================
// HOME PAGE JS
// ===========================

// Hero parallax effect on scroll
const heroBg = document.querySelector(".hero__bg");
if (heroBg) {
  window.addEventListener("scroll", () => {
    const scrolled = window.scrollY;
    heroBg.style.transform = `translateY(${scrolled * 0.3}px)`;
  });
}

// Brand story parallax
const storyBg = document.querySelector(".story__bg");
if (storyBg) {
  window.addEventListener("scroll", () => {
    const storySection = document.querySelector(".story");
    const rect = storySection.getBoundingClientRect();
    const offset = rect.top * 0.15;
    storyBg.style.transform = `translateY(${offset}px)`;
  });
}

// Scroll reveal animation
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
);

// Observe keunggulan cards (with stagger delay)
const kCards = document.querySelectorAll(".keunggulan__card");
kCards.forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.1}s`;
  revealObserver.observe(card);
});

// Observe testimoni cards
document.querySelectorAll(".testimoni__card").forEach((card) => {
  revealObserver.observe(card);
});

// Observe story content
const storyContent = document.querySelector(".story__content");
if (storyContent) {
  revealObserver.observe(storyContent);
}
