// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Utility to create the "reveal" text effect
const initTextReveal = () => {
  const revealElements = document.querySelectorAll(".reveal-text > *");
  gsap.set(revealElements, { y: "100%", opacity: 0 });
  return revealElements;
};

// ============================================
// Clean & Subtle Animations
// ============================================
function initHero() {
  const revealElements = initTextReveal();
  const profile = document.querySelector(".hero__profile");
  const bio = document.querySelector(".hero__bio");
  const cta = document.querySelector(".hero__cta-wrapper");

  gsap.set([bio, cta], { opacity: 0, y: 20 });
  gsap.set(profile, { scale: 0.8, opacity: 0 });

  const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

  // חשיפה עדינה ורכה של תמונת הפרופיל והטקסטים
  tl.to(profile, { scale: 1, opacity: 1, duration: 1 })
    .to(revealElements[0], { y: "0%", opacity: 1, duration: 0.8 }, "-=0.6")
    .to(revealElements[1], { y: "0%", opacity: 1, duration: 0.8 }, "-=0.6")
    .to([bio, cta], { opacity: 1, y: 0, duration: 0.8, stagger: 0.2 }, "-=0.4");
}

function initServices() {
  const title = document.querySelector("#services .reveal-text > h2");
  if (title) {
    gsap.fromTo(
      title,
      { y: "100%", opacity: 0 },
      {
        y: "0%",
        opacity: 1,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: { trigger: "#services", start: "top 80%", once: true },
      },
    );
  }

  // חשיפה עדינה של כל אזור הקרוסלה בבת אחת (כדי לא להפריע לתנועה שלה)
  const carousel = document.querySelector(".carousel-container");
  if (carousel) {
    gsap.fromTo(
      carousel,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power2.out",
        delay: 0.2,
        scrollTrigger: {
          trigger: carousel,
          start: "top 85%",
          once: true,
        },
      },
    );
  }
}

function initContact() {
  const elements = document.querySelectorAll(
    ".contact__buttons, .contact__signature",
  );

  gsap.fromTo(
    elements,
    { y: 30, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.8,
      stagger: 0.2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: "#contact",
        start: "top 80%",
        once: true,
      },
    },
  );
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
