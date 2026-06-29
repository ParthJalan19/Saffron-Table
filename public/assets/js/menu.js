/* Saffron Table - Menu Page Filter & Search Script */

document.addEventListener('DOMContentLoaded', () => {
  initMenuFilters();
});

function initMenuFilters() {
  const tabs = document.querySelectorAll('.menu-tab-btn');
  const searchInput = document.getElementById('menu-search');
  const menuItems = document.querySelectorAll('.menu-page-card, .menu-item-row');

  if (menuItems.length > 0) {
    // 1. Unified filtering logic
    const filterMenu = () => {
      const activeTab = document.querySelector('.menu-tab-btn.active');
      const category = activeTab ? activeTab.getAttribute('data-category') : 'all';
      const searchQuery = searchInput ? searchInput.value.toLowerCase().trim() : '';

      menuItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        const titleEl = item.querySelector('.menu-page-card-title, .menu-item-title');
        const descEl = item.querySelector('.menu-page-card-desc, .menu-item-desc');
        
        const title = titleEl ? titleEl.textContent.toLowerCase() : '';
        const desc = descEl ? descEl.textContent.toLowerCase() : '';

        const matchesCategory = (category === 'all' || itemCategory === category);
        const matchesSearch = (searchQuery === '' || title.includes(searchQuery) || desc.includes(searchQuery));

        if (matchesCategory && matchesSearch) {
          item.style.display = item.classList.contains('menu-item-row') ? 'flex' : 'block';
          // Trigger animations if GSAP is available
          if (typeof gsap !== 'undefined') {
            gsap.fromTo(item, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.35 });
          } else {
            item.style.opacity = '1';
          }
        } else {
          item.style.display = 'none';
        }
      });
    };

    // 2. Tab Event Listeners
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        filterMenu();
      });
    });

    // 3. Search Input Event Listeners
    if (searchInput) {
      searchInput.addEventListener('input', filterMenu);
    }
  }
}
