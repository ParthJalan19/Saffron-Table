/* Saffron Table - Gallery Masonry Filters & Lightbox Script */

document.addEventListener('DOMContentLoaded', () => {
  initGalleryFilters();
  initLightbox();
});

/* ==========================================================================
   1. Interactive Gallery Category Filtering
   ========================================================================== */
function initGalleryFilters() {
  const tabs = document.querySelectorAll('.gallery-filter-btn');
  const items = document.querySelectorAll('.gallery-masonry-item');

  if (tabs.length > 0 && items.length > 0) {
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        // Toggle Active Tab class
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const category = tab.getAttribute('data-filter');

        items.forEach(item => {
          const itemCat = item.getAttribute('data-category');
          if (category === 'all' || itemCat === category) {
            item.style.display = 'block';
            // Trigger simple GSAP fade if gsap is available
            if (typeof gsap !== 'undefined') {
              gsap.fromTo(item, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.4 });
            } else {
              item.style.opacity = '1';
            }
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }
}

/* ==========================================================================
   2. Lightbox Controller (with keyboard nav)
   ========================================================================== */
function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const closeBtn = document.getElementById('lightbox-close-btn');
  const prevBtn = document.getElementById('lightbox-prev-btn');
  const nextBtn = document.getElementById('lightbox-next-btn');

  // Find all items currently visible in the gallery
  let galleryItems = Array.from(document.querySelectorAll('.gallery-masonry-item, .gallery-item'));
  let currentIndex = 0;

  if (lightbox) {
    // Open Lightbox
    document.addEventListener('click', (e) => {
      const itemLink = e.target.closest('.gallery-zoom-trigger, .gallery-item, .gallery-masonry-item');
      if (itemLink) {
        e.preventDefault();
        
        // Re-evaluate list of active items in case filters hid some
        galleryItems = Array.from(document.querySelectorAll('.gallery-masonry-item, .gallery-item'))
                            .filter(el => el.style.display !== 'none');
        
        const clickedItem = itemLink.closest('.gallery-masonry-item, .gallery-item');
        currentIndex = galleryItems.indexOf(clickedItem);

        openLightbox(galleryItems[currentIndex]);
      }
    });

    function openLightbox(item) {
      if (!item) return;
      const img = item.querySelector('img');
      const title = item.querySelector('.gallery-overlay-title, img').getAttribute('alt') || 'Saffron Table';

      if (img) {
        lightboxImg.src = img.src;
        lightboxTitle.textContent = title;
        lightbox.classList.add('active');
        document.body.classList.add('no-scroll');
      }
    }

    function closeLightbox() {
      lightbox.classList.remove('active');
      document.body.classList.remove('no-scroll');
      // Clear image source to prevent visual jumps on next load
      setTimeout(() => { lightboxImg.src = ''; }, 400);
    }

    function showNext() {
      if (galleryItems.length <= 1) return;
      currentIndex = (currentIndex + 1) % galleryItems.length;
      openLightbox(galleryItems[currentIndex]);
    }

    function showPrev() {
      if (galleryItems.length <= 1) return;
      currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
      openLightbox(galleryItems[currentIndex]);
    }

    // Event Bindings
    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (nextBtn) nextBtn.addEventListener('click', showNext);
    if (prevBtn) prevBtn.addEventListener('click', showPrev);

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox || e.target.classList.contains('lightbox-content-wrapper')) {
        closeLightbox();
      }
    });

    // Keyboard Navigation support
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('active')) return;
      
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') showNext();
      if (e.key === 'ArrowLeft') showPrev();
    });
  }
}
