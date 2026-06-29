/* Saffron Table - GSAP & ScrollTrigger Animations */

document.addEventListener('DOMContentLoaded', () => {
  // Ensure GSAP is loaded before attempting initialization
  if (typeof gsap !== 'undefined') {
    // Register ScrollTrigger plugin
    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
    }
    
    initHeroAnimations();
    initScrollTriggerReveals();
    initParallaxBackgrounds();
  }
});

/* ==========================================================================
   1. Hero Banner Reveals (Page Load)
   ========================================================================== */
function initHeroAnimations() {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  // Hero title fade up and track letter spacing
  if (document.querySelector('.hero-title')) {
    tl.from('.hero-title', {
      duration: 1.5,
      y: 60,
      opacity: 0,
      delay: 1.0 // Wait after loader starts fading
    });
  }

  // Hero subtitle fade in
  if (document.querySelector('.hero-subtitle')) {
    tl.from('.hero-subtitle', {
      duration: 1.2,
      y: 30,
      opacity: 0
    }, '-=1.0');
  }

  // Hero buttons reveal
  if (document.querySelector('.hero-btn-container')) {
    tl.from('.hero-btn-container .btn', {
      duration: 1.0,
      y: 20,
      opacity: 0,
      stagger: 0.2
    }, '-=0.8');
  }

  // Scroll indicator fade
  if (document.querySelector('.scroll-indicator')) {
    tl.from('.scroll-indicator', {
      duration: 0.8,
      opacity: 0
    }, '-=0.4');
  }
}

/* ==========================================================================
   2. Scroll-Triggered Section Reveals
   ========================================================================== */
function initScrollTriggerReveals() {
  // Header / Navigation entry fade
  gsap.from('.header', {
    duration: 1.0,
    y: -40,
    opacity: 0,
    ease: 'power2.out',
    delay: 0.2
  });

  // Reveal Section Headers
  const sectionHeaders = document.querySelectorAll('.section-header');
  sectionHeaders.forEach(header => {
    gsap.from(header, {
      scrollTrigger: {
        trigger: header,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      duration: 1.0,
      y: 40,
      opacity: 0,
      ease: 'power2.out'
    });
  });

  // Reveal Cards individually as they enter the viewport
  const revealCards = [
    { container: '.featured-grid', selector: '.featured-card' },
    { container: '.sig-experience-grid', selector: '.sig-card' },
    { container: '.events-preview-grid', selector: '.event-preview-card' }
  ];

  revealCards.forEach(cardSet => {
    const parent = document.querySelector(cardSet.container);
    if (parent) {
      const cards = parent.querySelectorAll(cardSet.selector);
      cards.forEach((card, index) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none none'
          },
          duration: 1.0,
          y: 50,
          opacity: 0,
          delay: (index % 3) * 0.15, // Stagger cards per row
          ease: 'power3.out'
        });
      });
    }
  });

  // About Section Split Reveal
  const aboutGrid = document.querySelector('.about-preview-grid');
  if (aboutGrid) {
    gsap.from('.about-preview-img', {
      scrollTrigger: {
        trigger: aboutGrid,
        start: 'top 75%'
      },
      duration: 1.2,
      x: -60,
      opacity: 0,
      ease: 'power3.out'
    });

    gsap.from('.about-preview-content', {
      scrollTrigger: {
        trigger: aboutGrid,
        start: 'top 75%'
      },
      duration: 1.2,
      x: 60,
      opacity: 0,
      ease: 'power3.out'
    });
  }

  // Chef Section Reveal
  const chefGrid = document.querySelector('.chef-grid');
  if (chefGrid) {
    gsap.from('.chef-image-panel', {
      scrollTrigger: {
        trigger: chefGrid,
        start: 'top 75%'
      },
      duration: 1.2,
      y: 60,
      opacity: 0,
      ease: 'power3.out'
    });

    gsap.from('.chef-details', {
      scrollTrigger: {
        trigger: chefGrid,
        start: 'top 70%'
      },
      duration: 1.2,
      y: 40,
      opacity: 0,
      ease: 'power3.out'
    });
  }
}

/* ==========================================================================
   3. Image Parallax Scrolling Effects
   ========================================================================== */
function initParallaxBackgrounds() {
  const parallaxBgs = document.querySelectorAll('.parallax-bg');
  parallaxBgs.forEach(bg => {
    const speed = bg.getAttribute('data-parallax-speed') || 0.3;
    gsap.to(bg, {
      scrollTrigger: {
        trigger: bg.parentNode,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      },
      yPercent: speed * 100,
      ease: 'none'
    });
  });
}
