// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Utility to create the "reveal" text effect
const initTextReveal = () => {
  const revealElements = document.querySelectorAll(".reveal-text > *");
  gsap.set(revealElements, { y: "100%", opacity: 0 });
  return revealElements;
};

// ============================================
// Calm & Peaceful Animations
// ============================================
function initHero() {
  const revealElements = initTextReveal();
  const profile = document.querySelector(".hero__profile");
  const bio = document.querySelector(".hero__bio");
  const cta = document.querySelector(".hero__cta-wrapper");

  // Initial state: elements are hidden and slightly scaled down
  gsap.set(profile, { scale: 0.8, opacity: 0 });
  gsap.set([bio, cta], { opacity: 0, y: 20 });

  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  // Gentle fade-in and scale of profile image (1 second)
  tl.to(profile, { scale: 1, opacity: 1, duration: 1 })
    // Reveal title with fade + subtle slide up (0.8 second, overlapped)
    .to(revealElements[0], { y: "0%", opacity: 1, duration: 0.8 }, "-=0.6")
    // Reveal subtitle with fade + subtle slide up (0.8 second, overlapped)
    .to(revealElements[1], { y: "0%", opacity: 1, duration: 0.8 }, "-=0.6")
    // Fade in bio and CTA button with stagger (0.8 second each, 0.2s between)
    .to([bio, cta], { opacity: 1, y: 0, duration: 0.8, stagger: 0.2 }, "-=0.4");
}

function initServices() {
  // Fade in section title with smooth easing
  const title = document.querySelector("#services .reveal-text > h2");
  if (title) {
    gsap.fromTo(
      title,
      { y: "100%", opacity: 0 },
      {
        y: "0%",
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: "#services", start: "top 80%", once: true },
      },
    );
  }

  // Fade-in animation for service cards with smooth transitions
  const cards = document.querySelectorAll(".service-card");
  if (cards.length > 0) {
    gsap.fromTo(
      cards,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: {
          trigger: ".services-grid",
          start: "top 85%",
          once: true,
        },
      },
    );
  }
}

function initContact() {
  const subtitle = document.querySelector(".contact__subtitle");
  const buttons = document.querySelector(".contact__buttons");
  const signature = document.querySelector(".contact__signature");

  // Fade in subtitle first
  if (subtitle) {
    gsap.fromTo(
      subtitle,
      { opacity: 0, y: 15 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#contact",
          start: "top 80%",
          once: true,
        },
      },
    );
  }

  // Fade in buttons second (with stagger timing)
  if (buttons) {
    gsap.fromTo(
      buttons,
      { opacity: 0, y: 15 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
        delay: 0.2,
        scrollTrigger: {
          trigger: "#contact",
          start: "top 80%",
          once: true,
        },
      },
    );
  }

  // Fade in signature last (with additional stagger timing)
  if (signature) {
    gsap.fromTo(
      signature,
      { opacity: 0, y: 15 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
        delay: 0.4,
        scrollTrigger: {
          trigger: "#contact",
          start: "top 80%",
          once: true,
        },
      },
    );
  }
}

// ============================================
// Smooth Scroll
// ============================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        gsap.to(window, {
          duration: 1,
          scrollTo: { y: target, offsetY: 80 },
          ease: "power3.inOut",
          overwrite: "auto",
        });
      }
    });
  });
}

// Initialize all when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  initHero();
  initServices();
  initContact();
  initSmoothScroll();
});
