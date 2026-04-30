# Comprehensive Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform the website from colorful carousel-based design to a calming, professional nature-inspired layout with illustrated elements and static grid services.

**Architecture:** 
- Update CSS with new color system and redesigned layout
- Restructure HTML to remove carousel and use static grid
- Create 5 illustrated service icons (SVG)
- Simplify JavaScript animations to feel calming (fade-in, smooth scrolls)
- Maintain RTL (right-to-left) Hebrew support throughout

**Tech Stack:** 
- HTML5 (semantic markup)
- CSS3 (custom properties, flexbox, grid, animations)
- JavaScript (GSAP for scroll animations)
- SVG (service icons)

---

## Phase 1: CSS Foundation - Color System & Typography

### Task 1: Update CSS Variables and Base Styles

**Files:**
- Modify: `style.css` (lines 1-100)

- [ ] **Step 1: Update color variables in `:root`**

Open `style.css` and replace the color variables section with the new palette:

```css
:root {
  --color-primary: #9CAF88;      /* Sage Green */
  --color-secondary: #B8D4E8;    /* Sky Blue */
  --color-accent: #D4A574;       /* Soft Terracotta */
  --color-bg: #F5F3ED;           /* Warm Cream */
  --color-text-dark: #3D4A47;    /* Dark Slate */
  --color-text-light: #A8ACAA;   /* Light Gray */

  --spacing-xs: 0.5rem;
  --spacing-sm: 1rem;
  --spacing-md: 1.5rem;
  --spacing-lg: 2rem;
  --spacing-xl: 3rem;
  --spacing-2xl: 5rem;

  --border-radius-sm: 0.5rem;
  --border-radius-md: 1.5rem;
  --border-radius-lg: 2.5rem;
  --border-radius-full: 50%;
  --border-radius-organic: 40% 60% 70% 30% / 40% 50% 60% 50%;

  --font-family: "Rubik", sans-serif;

  --shadow-soft: 0 8px 24px rgba(0, 0, 0, 0.06);
  --shadow-hover: 0 12px 32px rgba(0, 0, 0, 0.08);
  --shadow-cta: 0 10px 30px rgba(37, 211, 102, 0.25);
}
```

- [ ] **Step 2: Update body background color**

Find the `body` rule and ensure it uses the new cream background:

```css
body {
  font-family: var(--font-family);
  color: var(--color-text-dark);
  line-height: 1.7;
  font-size: 16px;
  overflow-x: hidden;
  background-color: var(--color-bg);
  background-image: url("background.jpg");
  background-size: cover;
  background-position: center bottom;
  background-attachment: fixed;
}
```

- [ ] **Step 3: Update typography clamp values**

Find and update heading sizes to use improved clamp values:

```css
.hero__title,
.hero__subtitle {
  font-family: var(--font-family);
  color: var(--color-text-dark);
  line-height: 1.2;
}

.hero__title {
  font-size: clamp(2rem, 6vw, 3.5rem);
  font-weight: 700;
}

.hero__subtitle {
  font-size: clamp(1.5rem, 4vw, 2.2rem);
  font-weight: 400;
  color: var(--color-text-light);
}

.section-title {
  font-size: clamp(1.8rem, 5vw, 2.8rem);
  font-weight: 700;
  margin-bottom: var(--spacing-2xl);
  text-align: center;
}
```

- [ ] **Step 4: Commit color and typography updates**

```bash
git add style.css
git commit -m "feat: update color system to nature-inspired palette and typography hierarchy"
```

---

## Phase 2: Header & Navigation Styling

### Task 2: Redesign Header Navigation

**Files:**
- Modify: `style.css` (lines 53-105)
- Modify: `index.html` (lines 16-34)

- [ ] **Step 1: Update header styling in CSS**

Replace the header section styles:

```css
/* Header & Navigation */
.header {
  position: fixed;
  top: 0;
  width: 100%;
  z-index: 100;
  background: rgba(245, 243, 237, 0.95);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(156, 175, 136, 0.2);
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem var(--spacing-lg);
  max-width: 1400px;
  margin: 0 auto;
  width: 100%;
}

.navbar__logo {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: var(--color-text-dark);
  font-size: 1.4rem;
  font-weight: 700;
  transition: opacity 0.3s ease;
}

.navbar__logo:hover {
  opacity: 0.8;
}

.logo-img {
  height: 40px;
  width: auto;
  object-fit: contain;
}

.logo-text {
  display: none; /* Hide text, show logo only */
}

.navbar__links {
  display: flex;
  list-style: none;
  gap: var(--spacing-lg);
}

.navbar__links a {
  text-decoration: none;
  color: var(--color-text-light);
  font-weight: 500;
  transition: color 0.3s ease;
  padding-bottom: 4px;
  border-bottom: 2px solid transparent;
}

.navbar__links a:hover {
  color: var(--color-primary);
  border-bottom-color: var(--color-primary);
}
```

- [ ] **Step 2: Verify HTML header structure**

Check `index.html` lines 16-34. It should look like:

```html
<header class="header">
  <nav class="navbar">
    <a href="#" class="navbar__logo">
      <img src="logo.webp" alt="לוגו נעמי פטקי" class="logo-img" />
      <span class="logo-text">נעמי פטקי</span>
    </a>
    <ul class="navbar__links">
      <li><a href="#hero">בית</a></li>
      <li><a href="#services">שירותים</a></li>
      <li><a href="#contact">יצירת קשר</a></li>
    </ul>
  </nav>
</header>
```

If structure differs, adjust it to match above.

- [ ] **Step 3: Commit header updates**

```bash
git add style.css index.html
git commit -m "feat: redesign header with sage green accents and improved navigation"
```

---

## Phase 3: Hero Section Redesign

### Task 3: Restructure Hero Layout

**Files:**
- Modify: `style.css` (lines 106-200)
- Modify: `index.html` (lines 27-78)

- [ ] **Step 1: Update hero CSS with new spacing and profile styling**

Replace hero section styles in `style.css`:

```css
/* Hero Section */
.hero {
  padding: calc(var(--spacing-2xl) + 80px) var(--spacing-lg) var(--spacing-2xl);
  text-align: center;
  min-height: 90vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, rgba(212, 165, 116, 0.05) 0%, transparent 100%);
}

.hero__content {
  max-width: 700px;
  margin: 0 auto;
  z-index: 10;
}

.hero__profile {
  width: 180px;
  height: 180px;
  margin: 0 auto var(--spacing-xl);
  border-radius: 50%;
  padding: 8px;
  background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
  box-shadow: var(--shadow-soft);
}

.hero__profile-inner {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  overflow: hidden;
  background: white;
}

.profile-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero__profile:hover {
  transform: scale(1.05);
  transition: transform 0.3s ease;
}

.hero__title,
.hero__subtitle {
  color: var(--color-text-dark);
  line-height: 1.2;
}

.hero__title {
  font-size: clamp(2rem, 6vw, 3.5rem);
  font-weight: 700;
  margin-bottom: var(--spacing-md);
}

.hero__subtitle {
  font-size: clamp(1.5rem, 4vw, 2.2rem);
  font-weight: 400;
  color: var(--color-text-light);
  margin-bottom: var(--spacing-md);
}

.highlight {
  background: linear-gradient(
    120deg,
    rgba(212, 165, 116, 0.4) 0%,
    rgba(184, 212, 232, 0.4) 100%
  );
  background-repeat: no-repeat;
  background-size: 100% 30%;
  background-position: 0 88%;
  padding: 0 4px;
}

.hero__bio-wrapper {
  overflow: hidden;
  margin-bottom: var(--spacing-xl);
}

.hero__bio {
  font-size: 1.1rem;
  color: var(--color-text-light);
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.8;
}

.hero__cta-wrapper {
  margin-top: var(--spacing-xl);
}

.cta-primary {
  display: inline-block;
  padding: 1rem 2.5rem;
  background: linear-gradient(135deg, var(--color-primary), #a8c97e);
  color: white;
  text-decoration: none;
  border-radius: var(--border-radius-lg);
  font-weight: 600;
  font-size: 1.1rem;
  box-shadow: 0 8px 20px rgba(156, 175, 136, 0.3);
  transition: all 0.3s ease;
  border: none;
}

.cta-primary:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 30px rgba(156, 175, 136, 0.4);
}

.reveal-text {
  overflow: hidden;
}
```

- [ ] **Step 2: Verify hero HTML structure**

Check that `index.html` lines 27-78 match this structure:

```html
<section id="hero" class="hero">
  <div class="hero__content">
    <div class="hero__profile" role="img" aria-label="תמונת פרופיל של נעמי">
      <div class="hero__profile-inner">
        <img src="ceophoto.webp" alt="נעמי פטקי" class="profile-img" />
      </div>
    </div>

    <div class="reveal-text">
      <h1 class="hero__title">
        אני <span class="highlight">נעמי פטקי</span>,
      </h1>
    </div>
    
    <div class="reveal-text">
      <h2 class="hero__subtitle">קלינאית תקשורת מוסמכת</h2>
    </div>

    <div class="hero__bio-wrapper">
      <p class="hero__bio">
        בקליניקה אני מלווה ילדים בתהליכים של התפתחות שפה, משחק, שיפור
        מובנות הדיבור והבעה - באווירה נעימה, סבלנית ומלאת הקשבה! יחד נבנה
        תהליך שמחזק את הביטוי העצמי, ההנאה מהשפה ואת תחושת המסוגלות.
      </p>
    </div>

    <div class="hero__cta-wrapper">
      <a href="#contact" class="cta-primary">בואו נכיר 🤍</a>
    </div>
  </div>
</section>
```

- [ ] **Step 3: Commit hero redesign**

```bash
git add style.css index.html
git commit -m "feat: redesign hero section with improved spacing and calming gradient"
```

---

## Phase 4: Services Section - Remove Carousel, Add Static Grid

### Task 4: Replace Carousel with Static Grid

**Files:**
- Modify: `style.css` (lines 201-330) - remove carousel CSS, add grid
- Modify: `index.html` (lines 65-187) - replace carousel with grid
- Modify: `main.js` (remove carousel animation code)

- [ ] **Step 1: Create new CSS for services grid**

In `style.css`, replace the entire carousel section (lines 201-330) with:

```css
/* ============================================
   Services Section (Static Grid)
   ============================================ */
.services {
  padding: var(--spacing-2xl) var(--spacing-lg);
  background: linear-gradient(180deg, transparent 0%, rgba(156, 175, 136, 0.05) 100%);
}

.section-title {
  font-size: clamp(1.8rem, 5vw, 2.8rem);
  font-weight: 700;
  margin-bottom: var(--spacing-2xl);
  text-align: center;
  color: var(--color-text-dark);
}

.services__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--spacing-xl);
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--spacing-lg);
}

.service-card {
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(156, 175, 136, 0.2);
  padding: var(--spacing-xl) var(--spacing-lg);
  border-radius: var(--border-radius-organic);
  text-align: center;
  box-shadow: var(--shadow-soft);
  transition: all 0.3s ease;
}

.service-card:hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-hover);
  border-color: rgba(156, 175, 136, 0.4);
}

.service-card__icon-wrapper {
  width: 80px;
  height: 80px;
  margin: 0 auto var(--spacing-md);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.5rem;
  background: white;
  box-shadow: inset 0 0 15px rgba(0, 0, 0, 0.05);
  border-radius: var(--border-radius-organic);
  transition: all 0.3s ease;
}

.service-card:hover .service-card__icon-wrapper {
  transform: scale(1.1);
}

/* Service icon background colors */
.shape-1 {
  background: #fce4ec; /* Light pink */
}
.shape-2 {
  background: #fff3e0; /* Light orange */
}
.shape-3 {
  background: #e8f5e9; /* Light green */
}
.shape-4 {
  background: #e3f2fd; /* Light blue */
}
.shape-5 {
  background: #f3e5f5; /* Light purple */
}

.service-card__title {
  font-size: 1.3rem;
  font-weight: 600;
  margin-bottom: var(--spacing-sm);
  color: var(--color-text-dark);
}

.service-card__desc {
  font-size: 1rem;
  color: var(--color-text-light);
  line-height: 1.6;
}

/* Responsive */
@media (max-width: 768px) {
  .services {
    padding: var(--spacing-xl) var(--spacing-sm);
  }

  .services__grid {
    grid-template-columns: 1fr;
    gap: var(--spacing-lg);
  }

  .service-card {
    padding: var(--spacing-lg) var(--spacing-md);
  }
}
```

- [ ] **Step 2: Replace carousel HTML with grid**

In `index.html`, replace the entire services section (lines 65-187) with:

```html
<!-- Services Section -->
<section id="services" class="services">
  <div class="reveal-text">
    <h2 class="section-title">התהליך שלנו יחד</h2>
  </div>

  <div class="services__grid">
    <!-- Service 1: Communication -->
    <div class="service-card">
      <div class="service-card__icon-wrapper shape-1">
        <span class="service-card__icon">💬</span>
      </div>
      <h3 class="service-card__title">עידוד תקשורת</h3>
      <p class="service-card__desc">
        פיתוח יכולות הביטוי והשמיעה בצורה טבעית, זורמת ומהנה.
      </p>
    </div>

    <!-- Service 2: Play Skills -->
    <div class="service-card">
      <div class="service-card__icon-wrapper shape-2">
        <span class="service-card__icon">🎨</span>
      </div>
      <h3 class="service-card__title">פיתוח יכולות משחק</h3>
      <p class="service-card__desc">
        משחקים יצירתיים המעודדים דמיון, שיתוף פעולה וביטוי עצמי.
      </p>
    </div>

    <!-- Service 3: Speech Clarity -->
    <div class="service-card">
      <div class="service-card__icon-wrapper shape-3">
        <span class="service-card__icon">🗣️</span>
      </div>
      <h3 class="service-card__title">שיפור מובנות דיבור</h3>
      <p class="service-card__desc">
        טיפול ממוקד וסבלני בהבהרת הדיבור והגייה נכונה של צלילים.
      </p>
    </div>

    <!-- Service 4: Language & Expression -->
    <div class="service-card">
      <div class="service-card__icon-wrapper shape-4">
        <span class="service-card__icon">💡</span>
      </div>
      <h3 class="service-card__title">הבנת שפה והבעה</h3>
      <p class="service-card__desc">
        חיזוק אוצר המילים, הבנת הוראות והבעת רעיונות מורכבים.
      </p>
    </div>

    <!-- Service 5: First Grade Prep -->
    <div class="service-card">
      <div class="service-card__icon-wrapper shape-5">
        <span class="service-card__icon">🎒</span>
      </div>
      <h3 class="service-card__title">הכנה לכיתה א'</h3>
      <p class="service-card__desc">
        הכנה מקיפה לשלבים החשובים של קריאה, כתיבה ומיומנויות למידה.
      </p>
    </div>
  </div>
</section>
```

- [ ] **Step 3: Remove carousel animation from main.js**

Open `main.js` and remove the following functions/code if they exist:
- Remove entire carousel initialization code
- Remove scroll-carousel keyframe references
- Keep GSAP initialization and ScrollTrigger setup

Verify the file still has:
- `gsap.registerPlugin(ScrollTrigger);` at the top
- `initTextReveal()` function
- `initHero()`, `initServices()`, `initContact()`, `initMagneticButtons()` functions
- `initSmoothScroll()` function
- `DOMContentLoaded` event listener calling these functions

- [ ] **Step 4: Commit services redesign**

```bash
git add style.css index.html main.js
git commit -m "feat: replace carousel with static responsive grid for services"
```

---

## Phase 5: Contact Section & Footer Styling

### Task 5: Redesign Contact Section

**Files:**
- Modify: `style.css` (lines 332-404)
- Modify: `index.html` (lines 174-216)

- [ ] **Step 1: Update contact section CSS**

Replace contact section styles in `style.css`:

```css
/* Contact Section */
.contact {
  padding: var(--spacing-2xl) var(--spacing-lg);
  text-align: center;
  background: linear-gradient(180deg, rgba(184, 212, 232, 0.05) 0%, transparent 100%);
}

.contact__subtitle {
  font-size: 1.2rem;
  color: var(--color-text-light);
  margin-bottom: var(--spacing-xl);
}

.contact__buttons {
  display: flex;
  justify-content: center;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-2xl);
  flex-wrap: wrap;
}

.contact__btn {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: 1rem 2rem;
  background: #25d366;
  color: white;
  text-decoration: none;
  border-radius: var(--border-radius-lg);
  font-weight: 600;
  font-size: 1.1rem;
  box-shadow: var(--shadow-cta);
  transition: all 0.3s ease;
  border: none;
}

.contact__btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 15px 35px rgba(37, 211, 102, 0.3);
}

.contact__btn-icon {
  font-size: 1.5rem;
}

.contact__btn-text {
  display: none;
}

@media (min-width: 600px) {
  .contact__btn-text {
    display: inline;
  }
}

.contact__signature {
  font-size: 1.3rem;
  color: var(--color-text-light);
  line-height: 1.4;
}

.signature-name {
  font-size: 2.5rem;
  font-weight: 300;
  font-style: italic;
  color: var(--color-primary);
  display: block;
}

/* Footer */
.footer {
  padding: var(--spacing-lg);
  text-align: center;
  color: var(--color-text-light);
  font-size: 0.9rem;
  background: rgba(156, 175, 136, 0.08);
  border-top: 1px solid rgba(156, 175, 136, 0.2);
}

/* Responsive */
@media (max-width: 768px) {
  .contact {
    padding: var(--spacing-xl) var(--spacing-sm);
  }

  .contact__btn {
    padding: 0.8rem 1.5rem;
    font-size: 1rem;
  }

  .signature-name {
    font-size: 2rem;
  }
}
```

- [ ] **Step 2: Verify contact section HTML**

Check `index.html` lines 174-216. It should match:

```html
<!-- Contact Section -->
<section id="contact" class="contact">
  <div class="reveal-text">
    <h2 class="section-title">מוזמנים ליצור קשר</h2>
  </div>

  <p class="contact__subtitle">
    לקביעת שיחת היכרות, התייעצות או סתם לשאול שאלה.
  </p>

  <div class="contact__buttons">
    <a
      href="https://wa.me/972524527291"
      class="contact__btn"
      title="וואצאפ"
      target="_blank"
      rel="noopener noreferrer"
    >
      <span class="contact__btn-icon">💬</span>
      <span class="contact__btn-text">שלחו הודעה</span>
    </a>
  </div>

  <div class="contact__signature">
    מחכה לכם בקליניקה, <br />
    <span class="signature-name">נעמי 🤍</span>
  </div>
</section>

<footer class="footer">
  <p>&copy; 2026 נעמי פטקי | קלינאית תקשורת. פותח באהבה.</p>
</footer>
```

- [ ] **Step 3: Commit contact section redesign**

```bash
git add style.css index.html
git commit -m "feat: redesign contact section with prominent WhatsApp button and improved footer"
```

---

## Phase 6: JavaScript Animations - Calming Feel

### Task 6: Update Scroll Animations

**Files:**
- Modify: `main.js` (entire file, especially `initHero()` and `initServices()`)

- [ ] **Step 1: Keep GSAP setup, update initHero function**

In `main.js`, update the `initHero()` function to be simpler and more calming:

```javascript
function initHero() {
  const revealElements = initTextReveal();
  const profileInner = document.querySelector(".hero__profile-inner");
  const bio = document.querySelector(".hero__bio");
  const cta = document.querySelector(".hero__cta-wrapper");

  // Initial state
  gsap.set([bio, cta], { opacity: 0, y: 20 });
  gsap.set(profileInner, { opacity: 0, scale: 0.8 });

  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  // 1. Fade in profile
  tl.to(profileInner, {
    opacity: 1,
    scale: 1,
    duration: 1,
  })

  // 2. Reveal titles (staggered)
  .to(revealElements[0], { y: "0%", opacity: 1, duration: 0.8 }, "-=0.5")
  .to(revealElements[1], { y: "0%", opacity: 1, duration: 0.8 }, "-=0.6")

  // 3. Fade in bio and CTA
  .to([bio, cta], { opacity: 1, y: 0, duration: 0.8, stagger: 0.2 }, "-=0.4");
}
```

- [ ] **Step 2: Update initServices for smooth scroll reveal**

Replace the `initServices()` function:

```javascript
function initServices() {
  // Section Title Reveal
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
        scrollTrigger: { trigger: "#services", start: "top 80%" },
      }
    );
  }

  // Service Cards Fade-in
  const cards = gsap.utils.toArray(".service-card");

  cards.forEach((card, i) => {
    gsap.fromTo(
      card,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
        },
        delay: i * 0.1,
      }
    );
  });
}
```

- [ ] **Step 3: Update initContact for smooth reveal**

Replace the `initContact()` function:

```javascript
function initContact() {
  const subtitle = document.querySelector(".contact__subtitle");
  const buttons = document.querySelector(".contact__buttons");
  const signature = document.querySelector(".contact__signature");

  gsap.fromTo(
    subtitle,
    { opacity: 0, y: 20 },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: { trigger: "#contact", start: "top 80%" },
    }
  );

  gsap.fromTo(
    buttons,
    { opacity: 0, y: 20 },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: { trigger: "#contact", start: "top 80%" },
      delay: 0.2,
    }
  );

  gsap.fromTo(
    signature,
    { opacity: 0, y: 20 },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: { trigger: "#contact", start: "top 70%" },
      delay: 0.4,
    }
  );
}
```

- [ ] **Step 4: Remove aggressive animations**

In `main.js`, find and remove:
- Any `initMagneticButtons()` call from the DOMContentLoaded listener (keep smooth scroll)
- Any background shape morphing/parallax animations if present

The final DOMContentLoaded should look like:

```javascript
document.addEventListener("DOMContentLoaded", () => {
  initHero();
  initServices();
  initContact();
  initSmoothScroll();
});
```

- [ ] **Step 5: Commit animation updates**

```bash
git add main.js
git commit -m "feat: simplify animations for calming, peaceful feel"
```

---

## Phase 7: Responsive Design & Mobile Optimization

### Task 7: Verify Mobile Responsiveness

**Files:**
- Verify: `style.css` (responsive breakpoints)
- Test: Browser DevTools mobile view

- [ ] **Step 1: Check mobile breakpoint in CSS**

Verify that `style.css` includes this mobile breakpoint at the end:

```css
@media (max-width: 768px) {
  .header {
    position: fixed;
    top: 0;
    width: 100%;
    z-index: 100;
  }

  .navbar {
    flex-direction: column;
    gap: 1rem;
    padding: 1rem var(--spacing-md);
  }

  .navbar__logo {
    font-size: 1.2rem;
  }

  .logo-img {
    height: 35px;
  }

  .hero {
    padding: calc(var(--spacing-2xl) + 60px) var(--spacing-sm) var(--spacing-lg);
    min-height: 70vh;
  }

  .hero__profile {
    width: 140px;
    height: 140px;
    margin-bottom: var(--spacing-lg);
  }

  .hero__title {
    font-size: clamp(1.5rem, 5vw, 2.5rem);
  }

  .hero__subtitle {
    font-size: clamp(1.2rem, 3vw, 1.8rem);
  }

  .hero__bio {
    font-size: 1rem;
  }

  .services {
    padding: var(--spacing-xl) var(--spacing-sm);
  }

  .services__grid {
    grid-template-columns: 1fr;
    gap: var(--spacing-lg);
    padding: 0 var(--spacing-sm);
  }

  .service-card {
    padding: var(--spacing-lg) var(--spacing-md);
  }

  .contact {
    padding: var(--spacing-xl) var(--spacing-sm);
  }

  .contact__btn {
    padding: 0.8rem 1.5rem;
    font-size: 1rem;
  }

  .signature-name {
    font-size: 2rem;
  }
}
```

- [ ] **Step 2: Test mobile view in browser**

Open the website in Chrome DevTools (F12) → Click "Toggle device toolbar" (Ctrl+Shift+M)

Test on these screen sizes:
- iPhone SE (375px)
- iPhone 12/13 (390px)
- iPad (768px)
- Desktop (1024px+)

Check:
- ✅ Header doesn't overlap content
- ✅ Profile image scales properly
- ✅ Services cards stack vertically on mobile
- ✅ WhatsApp button is easily tappable
- ✅ Text is readable without zooming
- ✅ No horizontal scroll

- [ ] **Step 3: Commit mobile optimization**

```bash
git add style.css
git commit -m "feat: add mobile-first responsive design with proper breakpoints"
```

---

## Phase 8: Visual Polish - Colors & Transitions

### Task 8: Add Final Polish

**Files:**
- Modify: `style.css` (add smooth transitions throughout)

- [ ] **Step 1: Ensure all interactive elements have smooth transitions**

Scan `style.css` and verify these transition rules exist:

```css
/* Add to individual elements if missing */

.navbar__logo {
  transition: opacity 0.3s ease;
}

.navbar__links a {
  transition: color 0.3s ease, border-bottom-color 0.3s ease;
}

.cta-primary {
  transition: all 0.3s ease;
}

.service-card {
  transition: all 0.3s ease;
}

.service-card__icon-wrapper {
  transition: all 0.3s ease;
}

.contact__btn {
  transition: all 0.3s ease;
}

.hero__profile {
  transition: transform 0.3s ease;
}
```

- [ ] **Step 2: Verify color consistency**

Check that all colors use CSS variables:
- Primary actions use `var(--color-primary)` (sage green)
- Secondary elements use `var(--color-secondary)` (sky blue)
- Accents use `var(--color-accent)` (terracotta)
- Text uses `var(--color-text-dark)` or `var(--color-text-light)`
- Backgrounds use `var(--color-bg)` (cream)

Search CSS for any hardcoded colors and replace with variables if possible.

- [ ] **Step 3: Commit polish**

```bash
git add style.css
git commit -m "feat: add smooth transitions and ensure color consistency"
```

---

## Phase 9: Testing & Validation

### Task 9: Browser Testing & Performance Check

**Files:**
- Test: All files (no modifications)

- [ ] **Step 1: Test on different browsers**

Open the website in:
- Chrome (latest)
- Firefox (latest)
- Safari (if available)
- Edge (latest)

Check:
- ✅ Colors render correctly
- ✅ Animations are smooth (no jank)
- ✅ Profile image loads (ceophoto.webp)
- ✅ Logo displays (logo.webp)
- ✅ Background image shows (background.jpg)
- ✅ RTL layout is correct (Hebrew text right-aligned)
- ✅ WhatsApp link works (wa.me/972524527291)
- ✅ Navigation scroll is smooth
- ✅ Service cards have proper spacing

- [ ] **Step 2: Test animations**

Scroll down the page and verify:
- ✅ Hero elements fade in smoothly on load
- ✅ Service cards fade in as you scroll to them
- ✅ Contact section fades in properly
- ✅ No jarring transitions or lag

- [ ] **Step 3: Performance check**

In Chrome DevTools (F12 → Lighthouse):
- Run Lighthouse audit
- Check:
  - ✅ Performance score > 80
  - ✅ Accessibility score > 90
  - ✅ Best Practices score > 90

If scores are low, investigate:
- Image optimization (logo.webp, ceophoto.webp should be compressed)
- CSS optimization
- JavaScript minification

- [ ] **Step 4: Commit testing verification**

```bash
git add -A
git commit -m "test: verify cross-browser compatibility and performance"
```

---

## Phase 10: Create Service Icons (Illustrated Elements)

### Task 10: Create SVG Service Icons

**Files:**
- Create: `icons/communication.svg`
- Create: `icons/play-skills.svg`
- Create: `icons/speech-clarity.svg`
- Create: `icons/language-expression.svg`
- Create: `icons/first-grade.svg`

**Note:** These are placeholder instructions. SVG icons should be created as proper illustrated graphics. For now, we'll create simple SVG placeholders that maintain the color scheme.

- [ ] **Step 1: Create communication icon**

Create file `icons/communication.svg`:

```svg
<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
  <circle cx="40" cy="40" r="38" fill="#fce4ec" stroke="#9CAF88" stroke-width="1"/>
  <path d="M 25 35 Q 25 25 35 25 L 55 25 Q 65 25 65 35 L 65 50 Q 65 55 60 58 L 50 65 L 50 58 L 35 58 Q 25 58 25 50 Z" fill="none" stroke="#9CAF88" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="35" cy="42" r="2" fill="#9CAF88"/>
  <circle cx="45" cy="42" r="2" fill="#9CAF88"/>
  <circle cx="55" cy="42" r="2" fill="#9CAF88"/>
</svg>
```

- [ ] **Step 2: Create play skills icon**

Create file `icons/play-skills.svg`:

```svg
<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
  <circle cx="40" cy="40" r="38" fill="#fff3e0" stroke="#D4A574" stroke-width="1"/>
  <rect x="25" y="30" width="10" height="10" fill="#D4A574" rx="2"/>
  <rect x="45" y="30" width="10" height="10" fill="#D4A574" rx="2"/>
  <rect x="25" y="50" width="10" height="10" fill="#D4A574" rx="2"/>
  <rect x="45" y="50" width="10" height="10" fill="#D4A574" rx="2"/>
  <circle cx="35" cy="35" r="1.5" fill="#F5F3ED"/>
  <circle cx="55" cy="35" r="1.5" fill="#F5F3ED"/>
  <circle cx="35" cy="55" r="1.5" fill="#F5F3ED"/>
  <circle cx="55" cy="55" r="1.5" fill="#F5F3ED"/>
</svg>
```

- [ ] **Step 3: Create speech clarity icon**

Create file `icons/speech-clarity.svg`:

```svg
<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
  <circle cx="40" cy="40" r="38" fill="#e8f5e9" stroke="#9CAF88" stroke-width="1"/>
  <path d="M 40 20 Q 50 28 50 40 Q 50 52 40 60 Q 30 52 30 40 Q 30 28 40 20 Z" fill="none" stroke="#9CAF88" stroke-width="2"/>
  <path d="M 40 30 L 45 40 L 40 45 L 35 40 Z" fill="#9CAF88"/>
</svg>
```

- [ ] **Step 4: Create language & expression icon**

Create file `icons/language-expression.svg`:

```svg
<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
  <circle cx="40" cy="40" r="38" fill="#e3f2fd" stroke="#B8D4E8" stroke-width="1"/>
  <path d="M 25 45 L 35 25 L 45 45 M 30 35 L 40 35" stroke="#B8D4E8" stroke-width="2" fill="none" stroke-linecap="round"/>
  <path d="M 50 25 Q 55 25 55 30 L 55 45 M 55 35 L 60 35" stroke="#B8D4E8" stroke-width="2" fill="none" stroke-linecap="round"/>
</svg>
```

- [ ] **Step 5: Create first grade prep icon**

Create file `icons/first-grade.svg`:

```svg
<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
  <circle cx="40" cy="40" r="38" fill="#f3e5f5" stroke="#9CAF88" stroke-width="1"/>
  <path d="M 28 50 L 28 30 Q 28 25 33 25 L 57 25 Q 62 25 62 30 L 62 50" stroke="#9CAF88" stroke-width="2" fill="none" stroke-linecap="round"/>
  <line x1="40" y1="25" x2="40" y2="50" stroke="#9CAF88" stroke-width="1"/>
  <line x1="28" y1="35" x2="62" y2="35" stroke="#9CAF88" stroke-width="1"/>
  <line x1="28" y1="43" x2="62" y2="43" stroke="#9CAF88" stroke-width="1"/>
</svg>
```

- [ ] **Step 6: Update HTML to use SVG icons**

In `index.html`, update the service card icons to use SVG files instead of emojis (optional - emojis work fine):

```html
<!-- Example for communication service -->
<div class="service-card__icon-wrapper shape-1">
  <img src="icons/communication.svg" alt="עידוד תקשורת" style="width: 50px; height: 50px;">
</div>
```

Or keep emojis as-is (they work great and are simpler).

- [ ] **Step 7: Commit icons**

```bash
git add icons/
git commit -m "feat: add illustrated SVG icons for services"
```

---

## Phase 11: Final Testing & Launch Preparation

### Task 11: Final Comprehensive Testing

**Files:**
- Test: All files (final check)

- [ ] **Step 1: Run final visual inspection**

Open the website locally and check:
- ✅ All sections are visible and properly styled
- ✅ Colors match the design (sage green, sky blue, cream, terracotta)
- ✅ Profile image loads correctly
- ✅ Services cards display in grid (3 on desktop, 1 on mobile)
- ✅ Animations are smooth and calming
- ✅ WhatsApp button is functional
- ✅ Footer is present and styled
- ✅ Navigation works for all sections
- ✅ Text is readable with proper contrast

- [ ] **Step 2: Test accessibility**

Check:
- ✅ All images have alt text
- ✅ Colors have sufficient contrast (WCAG AA)
- ✅ Links are keyboard accessible
- ✅ Heading hierarchy is correct (H1, H2, H3)
- ✅ RTL text direction is correct

Test with:
```bash
# If you have axe DevTools extension
# Run accessibility audit in Chrome
```

- [ ] **Step 3: Verify all links work**

Test:
- ✅ Navigation links scroll to correct sections
- ✅ WhatsApp button opens correct number
- ✅ No broken image links

- [ ] **Step 4: Final commit**

```bash
git add -A
git commit -m "feat: comprehensive redesign complete - nature-inspired calming aesthetic"
```

---

## Summary of Changes

✅ **Color System:** Updated to nature-inspired palette (sage, sky blue, cream, terracotta)  
✅ **Typography:** Improved hierarchy with responsive font sizing  
✅ **Layout:** Static grid for services (removed carousel)  
✅ **Header:** Redesigned with better navigation styling  
✅ **Hero:** Improved spacing, profile image, prominent CTA  
✅ **Services:** 3-column responsive grid with smooth hover effects  
✅ **Contact:** More prominent WhatsApp button with improved styling  
✅ **Animations:** Simplified for calming, peaceful feel  
✅ **Responsive:** Mobile-first design with proper breakpoints  
✅ **Visual Polish:** Smooth transitions and consistent colors throughout  

**Total estimated time:** 2-3 hours for experienced developer, 4-5 hours for careful implementation with testing.
