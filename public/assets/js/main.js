/* Saffron Table - Main JavaScript Orchestrator */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize general behaviors
  // initLoader(); // Removed preloader screen
  // initCustomCursor(); // Removed custom cursor
  initStickyHeader();
  initScrollProgress();
  // initBackToTop(); // Removed back to top
  initMobileMenu();
  initNewsletterForm();
  // initFloatingWhatsApp(); // Removed floating WhatsApp
});

/* ==========================================================================
   1. Preloader Overlay Fade-Out
   ========================================================================== */
function initLoader() {
  const loader = document.getElementById('loader');
  if (loader) {
    const removeLoader = () => {
      if (loader.classList.contains('fade-out')) return;
      loader.classList.add('fade-out');
      // Recalculate ScrollTrigger positions after preloader is completely gone
      setTimeout(() => {
        if (typeof ScrollTrigger !== 'undefined') {
          ScrollTrigger.refresh();
        }
      }, 800); // Wait for transition fade-out to finish
    };

    window.addEventListener('load', () => {
      setTimeout(removeLoader, 800);
    });

    // Safety fallback if load event doesn't fire
    setTimeout(removeLoader, 3000);
  }
}

/* ==========================================================================
   2. Desktop Custom Cursor Follower
   ========================================================================== */
function initCustomCursor() {
  // Only initialize on desktop/pointer devices
  if (window.matchMedia('(pointer: fine)').matches) {
    const cursor = document.createElement('div');
    const follower = document.createElement('div');
    
    cursor.className = 'custom-cursor';
    follower.className = 'custom-cursor-follower';
    
    document.body.appendChild(cursor);
    document.body.appendChild(follower);

    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = `${mouseX}px`;
      cursor.style.top = `${mouseY}px`;
    });

    // Smooth follower interpolation
    function animateFollower() {
      const dx = mouseX - followerX;
      const dy = mouseY - followerY;
      followerX += dx * 0.15;
      followerY += dy * 0.15;
      follower.style.left = `${followerX}px`;
      follower.style.top = `${followerY}px`;
      requestAnimationFrame(animateFollower);
    }
    animateFollower();

    // Hover triggers for interactive elements
    const hoverables = document.querySelectorAll('a, button, input, select, textarea, .gallery-item, .gallery-masonry-item, .clickable');
    hoverables.forEach(item => {
      item.addEventListener('mouseenter', () => {
        cursor.classList.add('hovered');
        follower.classList.add('hovered');
      });
      item.addEventListener('mouseleave', () => {
        cursor.classList.remove('hovered');
        follower.classList.remove('hovered');
      });
    });
  }
}

/* ==========================================================================
   3. Sticky Navbar Blur & Shrink
   ========================================================================== */
function initStickyHeader() {
  const header = document.getElementById('header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.classList.add('sticky');
      } else {
        header.classList.remove('sticky');
      }
    });
  }
}

/* ==========================================================================
   4. Scroll Progress Indicator Bar
   ========================================================================== */
function initScrollProgress() {
  const progressBar = document.getElementById('scroll-progress');
  if (progressBar) {
    window.addEventListener('scroll', () => {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
      progressBar.style.width = `${scrolled}%`;
    });
  }
}

/* ==========================================================================
   5. Back To Top Visibility & Action
   ========================================================================== */
function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTopBtn.classList.add('active');
      } else {
        backToTopBtn.classList.remove('active');
      }
    });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
}

/* ==========================================================================
   6. Mobile Menu Drawer Controls
   ========================================================================== */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');
  
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open');
      document.body.classList.toggle('no-scroll');
    });

    // Close menu when clicking link
    const mobileLinks = mobileNav.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
        document.body.classList.remove('no-scroll');
      });
    });
  }
}

/* ==========================================================================
   7. Newsletter Subscription AJAX Post
   ========================================================================== */
function initNewsletterForm() {
  const form = document.getElementById('newsletter-form');
  const input = document.getElementById('newsletter-email');
  const messageEl = document.getElementById('newsletter-message');

  if (form && input && messageEl) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const emailValue = input.value.trim();
      if (!emailValue) return;

      messageEl.style.display = 'none';
      messageEl.className = 'newsletter-message';

      try {
        const response = await fetch('/api/newsletter', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ email: emailValue })
        });

        const data = await response.json();

        if (response.ok) {
          messageEl.textContent = data.message || 'Successfully subscribed!';
          messageEl.classList.add('success');
          input.value = '';
        } else {
          messageEl.textContent = data.message || 'Subscription failed. Try again.';
          messageEl.classList.add('error');
        }
      } catch (error) {
        messageEl.textContent = 'Server connection failed. Please try again.';
        messageEl.classList.add('error');
      }
    });
  }
}

/* ==========================================================================
   8. Floating WhatsApp helper
   ========================================================================== */
function initFloatingWhatsApp() {
  const waBtn = document.getElementById('whatsapp-floating');
  if (waBtn) {
    waBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const phone = '919999999999'; // Default Indian contact
      const text = encodeURIComponent('Hello Saffron Table, I would like to inquire about reserving a table / booking an event.');
      window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
    });
  }
}
