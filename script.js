/**
 * =====================================================
 *  She Can Foundation — script.js
 *  Interactive JavaScript for NGO Website
 *  Author: Generated for She Can Foundation
 * =====================================================
 */

'use strict';

/* ═══════════════════════════════════════════════════
   1. LOADING SCREEN
═══════════════════════════════════════════════════ */
const loadingScreen = document.getElementById('loading-screen');

/**
 * Hide the loading screen after content loads.
 * Minimum display time ensures a polished intro experience.
 */
window.addEventListener('load', () => {
  // Ensure loading screen shows for at least 2.2s
  setTimeout(() => {
    if (loadingScreen) {
      loadingScreen.classList.add('hidden');
      // Remove from DOM after transition completes
      setTimeout(() => loadingScreen.remove(), 700);
    }
  }, 2200);
});


/* ═══════════════════════════════════════════════════
   2. NAVBAR — SCROLL BEHAVIOR
═══════════════════════════════════════════════════ */
const navbar = document.getElementById('navbar');

/**
 * Add/remove 'scrolled' class to navbar based on scroll position.
 * This triggers the glassmorphism effect and color transition.
 */
function handleNavbarScroll() {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', handleNavbarScroll, { passive: true });
handleNavbarScroll(); // Run on init in case page reloads mid-scroll


/* ═══════════════════════════════════════════════════
   3. MOBILE MENU (HAMBURGER)
═══════════════════════════════════════════════════ */
const hamburger     = document.getElementById('hamburger');
const mobileNav     = document.getElementById('mobile-nav');
const overlay       = document.getElementById('overlay');
const mobileLinks   = document.querySelectorAll('.mobile-nav-link');

/**
 * Toggle mobile navigation drawer and backdrop overlay.
 */
function openMobileMenu() {
  hamburger.classList.add('active');
  mobileNav.classList.add('open');
  overlay.classList.add('active');
  hamburger.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden'; // Prevent body scroll
}

function closeMobileMenu() {
  hamburger.classList.remove('active');
  mobileNav.classList.remove('open');
  overlay.classList.remove('active');
  hamburger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', () => {
  const isOpen = mobileNav.classList.contains('open');
  isOpen ? closeMobileMenu() : openMobileMenu();
});

// Close on overlay click
overlay.addEventListener('click', closeMobileMenu);

// Close when a nav link is clicked
mobileLinks.forEach(link => {
  link.addEventListener('click', closeMobileMenu);
});

// Close on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
    closeMobileMenu();
  }
});


/* ═══════════════════════════════════════════════════
   4. DARK MODE TOGGLE
═══════════════════════════════════════════════════ */
const darkToggle = document.getElementById('dark-toggle');
const darkIcon   = document.getElementById('dark-icon');
const html       = document.documentElement;

// Load saved preference from localStorage
const savedTheme = localStorage.getItem('scf-theme');
if (savedTheme) {
  html.setAttribute('data-theme', savedTheme);
  darkIcon.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
}

/**
 * Toggle between light and dark theme.
 * Saves preference to localStorage for persistence.
 */
darkToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next    = current === 'dark' ? 'light' : 'dark';

  html.setAttribute('data-theme', next);
  localStorage.setItem('scf-theme', next);
  darkIcon.textContent = next === 'dark' ? '☀️' : '🌙';

  // Animate the toggle
  darkToggle.style.transform = 'rotate(360deg) scale(1.2)';
  setTimeout(() => {
    darkToggle.style.transform = '';
  }, 350);
});


/* ═══════════════════════════════════════════════════
   5. SCROLL REVEAL ANIMATION (IntersectionObserver)
═══════════════════════════════════════════════════ */

/**
 * Observes all elements with reveal classes and adds 'visible'
 * class when they enter the viewport, triggering CSS animations.
 */
const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Stop observing once revealed (performance optimization)
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,       // Trigger when 12% of element is visible
    rootMargin: '0px 0px -50px 0px' // Slightly earlier trigger
  }
);

revealElements.forEach((el) => revealObserver.observe(el));


/* ═══════════════════════════════════════════════════
   6. COUNT-UP ANIMATION (Impact Numbers)
═══════════════════════════════════════════════════ */

/**
 * Animates a number element from 0 to its target value
 * using an easing function for a smooth count-up effect.
 *
 * @param {HTMLElement} el - The element containing data-count and data-suffix
 */
function animateCountUp(el) {
  const target   = parseInt(el.getAttribute('data-count'), 10);
  const suffix   = el.getAttribute('data-suffix') || '';
  const duration = 2000; // ms
  const start    = performance.now();

  /**
   * Ease-out cubic function for natural deceleration
   * @param {number} t - Progress 0..1
   */
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);

  function step(timestamp) {
    const elapsed  = timestamp - start;
    const progress = Math.min(elapsed / duration, 1);
    const current  = Math.round(easeOut(progress) * target);

    el.textContent = current.toLocaleString() + suffix;

    if (progress < 1) {
      requestAnimationFrame(step);
    }
  }

  requestAnimationFrame(step);
}

// Observe impact numbers section — trigger count-up when visible
const impactNumbers = document.querySelectorAll('.impact-number[data-count]');
let countersStarted  = false;

const countObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !countersStarted) {
        countersStarted = true;
        impactNumbers.forEach((num) => animateCountUp(num));
        countObserver.disconnect(); // Only run once
      }
    });
  },
  { threshold: 0.4 }
);

const impactSection = document.getElementById('impact');
if (impactSection) countObserver.observe(impactSection);


/* ═══════════════════════════════════════════════════
   7. RIPPLE EFFECT ON BUTTONS
═══════════════════════════════════════════════════ */

/**
 * Creates a ripple animation element at the click position
 * on any .btn element, giving a Material Design-style feel.
 */
function createRipple(event) {
  const button = event.currentTarget;
  const rect   = button.getBoundingClientRect();

  const size   = Math.max(rect.width, rect.height);
  const x      = event.clientX - rect.left - size / 2;
  const y      = event.clientY - rect.top  - size / 2;

  const ripple = document.createElement('span');
  ripple.classList.add('ripple');
  ripple.style.cssText = `
    width:  ${size}px;
    height: ${size}px;
    left:   ${x}px;
    top:    ${y}px;
  `;

  button.appendChild(ripple);

  // Remove ripple element after animation completes
  ripple.addEventListener('animationend', () => ripple.remove());
}

// Attach ripple to all buttons
document.querySelectorAll('.btn').forEach((btn) => {
  btn.addEventListener('click', createRipple);
});

// Also attach to the CTA volunteer button
const volunteerBtn = document.getElementById('volunteer-btn');
if (volunteerBtn) {
  volunteerBtn.addEventListener('click', createRipple);

  volunteerBtn.addEventListener('click', () => {
    // Friendly feedback alert
    setTimeout(() => {
      alert(
        '🌸 Thank You for Your Interest!\n\n' +
        'We\'d love to have you on board as a volunteer.\n\n' +
        'Please email us at: volunteer@shecanfoundation.org\n' +
        'or call: +91 98765 43210\n\n' +
        'Together, we can make a difference!'
      );
    }, 300);
  });
}


/* ═══════════════════════════════════════════════════
   8. SCROLL-TO-TOP BUTTON
═══════════════════════════════════════════════════ */
const scrollTopBtn = document.getElementById('scroll-top');

/**
 * Show/hide the scroll-to-top button based on page scroll position.
 */
function handleScrollTopVisibility() {
  if (window.scrollY > 500) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }
}

window.addEventListener('scroll', handleScrollTopVisibility, { passive: true });

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});


/* ═══════════════════════════════════════════════════
   9. SMOOTH ANCHOR SCROLL (Enhanced)
═══════════════════════════════════════════════════ */

/**
 * Handle all anchor clicks for smooth scrolling with
 * navbar offset compensation.
 */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (targetId === '#') return;

    const targetEl = document.querySelector(targetId);
    if (!targetEl) return;

    e.preventDefault();

    const navbarHeight = navbar.offsetHeight;
    const targetTop    = targetEl.getBoundingClientRect().top + window.scrollY - navbarHeight;

    window.scrollTo({
      top: targetTop,
      behavior: 'smooth'
    });
  });
});


/* ═══════════════════════════════════════════════════
   10. ACTIVE NAV LINK HIGHLIGHTING
═══════════════════════════════════════════════════ */

/**
 * Updates which nav link appears "active" based on which
 * section is currently in the viewport.
 */
const sections    = document.querySelectorAll('section[id]');
const navAnchors  = document.querySelectorAll('.nav-links a');

function updateActiveNav() {
  const scrollPos = window.scrollY + navbar.offsetHeight + 100;

  sections.forEach((section) => {
    const sectionTop    = section.offsetTop;
    const sectionBottom = sectionTop + section.offsetHeight;
    const id            = section.getAttribute('id');

    if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
      navAnchors.forEach((link) => {
        link.style.color = '';
        if (link.getAttribute('href') === `#${id}`) {
          link.style.color = 'var(--primary)';
        }
      });
    }
  });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });


/* ═══════════════════════════════════════════════════
   11. PARALLAX HERO EFFECT (Subtle)
═══════════════════════════════════════════════════ */

/**
 * Adds a gentle parallax scroll effect to the hero background image,
 * making it move at 40% of the scroll speed for depth.
 */
const heroBg = document.querySelector('.hero-bg img');

function handleParallax() {
  if (!heroBg) return;
  // Only run on larger screens for performance
  if (window.innerWidth < 768) return;

  const scrollY = window.scrollY;
  heroBg.style.transform = `translateY(${scrollY * 0.4}px)`;
}

window.addEventListener('scroll', handleParallax, { passive: true });


/* ═══════════════════════════════════════════════════
   12. PROGRAM CARD — SUBTLE TILT EFFECT
═══════════════════════════════════════════════════ */

/**
 * Adds a 3D tilt perspective effect on program cards
 * as the user hovers over them, for a premium feel.
 */
const programCards = document.querySelectorAll('.program-card');

programCards.forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect   = card.getBoundingClientRect();
    const x      = e.clientX - rect.left;
    const y      = e.clientY - rect.top;
    const cx     = rect.width  / 2;
    const cy     = rect.height / 2;
    const rotateX = ((y - cy) / cy) * -6;
    const rotateY = ((x - cx) / cx) *  6;

    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});


/* ═══════════════════════════════════════════════════
   13. HERO IMAGE FALLBACK
═══════════════════════════════════════════════════ */

/**
 * If the hero image fails to load, use a gradient fallback
 * so the hero section still looks great.
 */
const heroImg = document.querySelector('.hero-bg img');
if (heroImg) {
  heroImg.addEventListener('error', () => {
    heroImg.parentElement.style.background =
      'linear-gradient(135deg, #880e4f 0%, #c2185b 50%, #e91e8c 100%)';
  });
}

const workshopImg = document.querySelector('.about-image-wrap img');
if (workshopImg) {
  workshopImg.addEventListener('error', () => {
    workshopImg.style.background =
      'linear-gradient(135deg, #fce4ec 0%, #f48fb1 100%)';
    workshopImg.alt = '';
  });
}


/* ═══════════════════════════════════════════════════
   14. PERFORMANCE — THROTTLE SCROLL EVENTS
═══════════════════════════════════════════════════ */

/**
 * Throttle a function to only fire at most once per animation frame.
 * Used to batch multiple scroll handlers efficiently.
 *
 * @param {Function} fn - Function to throttle
 * @returns {Function} - Throttled function
 */
function throttleRAF(fn) {
  let rafId = null;
  return function (...args) {
    if (rafId) return;
    rafId = requestAnimationFrame(() => {
      fn.apply(this, args);
      rafId = null;
    });
  };
}

// Re-register scroll handlers with RAF throttling
window.removeEventListener('scroll', handleNavbarScroll);
window.removeEventListener('scroll', handleScrollTopVisibility);
window.removeEventListener('scroll', updateActiveNav);
window.removeEventListener('scroll', handleParallax);

window.addEventListener('scroll', throttleRAF(handleNavbarScroll),        { passive: true });
window.addEventListener('scroll', throttleRAF(handleScrollTopVisibility),  { passive: true });
window.addEventListener('scroll', throttleRAF(updateActiveNav),            { passive: true });
window.addEventListener('scroll', throttleRAF(handleParallax),             { passive: true });


/* ═══════════════════════════════════════════════════
   15. INITIALIZATION LOG
═══════════════════════════════════════════════════ */
console.log(
  '%c♀ She Can Foundation %c\nEmpowering Women, Transforming Communities',
  'color:#c2185b; font-size:1.4rem; font-weight:bold;',
  'color:#757575; font-size:0.85rem;'
);
