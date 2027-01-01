(() => {
  const header = document.getElementById('siteHeader');
  const searchToggle = document.getElementById('searchToggle');
  const searchPanel = document.getElementById('searchPanel');
  const searchClose = document.getElementById('searchClose');
  const searchInput = document.getElementById('catalogueSearch');

  const mobileToggle = document.getElementById('mobileMenuToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  const dropdownItem = document.querySelector('[data-dropdown]');
  const dropdownTrigger = dropdownItem?.querySelector('.nav-dropdown-trigger');

  const mobileAccordion = document.querySelector('.mobile-accordion-trigger');
  const mobileSublist = document.getElementById('mobileShopList');

  // Subtle shadow when scrolled
  const handleScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  const categoryCarousel = document.getElementById('categoryCarousel');
  const categoryPrevious = document.getElementById('categoryPrevious');
  const categoryNext = document.getElementById('categoryNext');

  if (categoryCarousel && categoryPrevious && categoryNext) {
    const updateCategoryControls = () => {
      const maxScroll = categoryCarousel.scrollWidth - categoryCarousel.clientWidth;
      categoryPrevious.disabled = categoryCarousel.scrollLeft <= 1;
      categoryNext.disabled = categoryCarousel.scrollLeft >= maxScroll - 1;
    };

    const scrollCategories = (direction) => {
      const firstCard = categoryCarousel.querySelector('.category-card');
      if (!firstCard) return;

      const gap = parseFloat(window.getComputedStyle(categoryCarousel).columnGap) || 0;
      categoryCarousel.scrollBy({
        left: direction * (firstCard.getBoundingClientRect().width + gap),
        behavior: 'smooth',
      });
    };

    categoryPrevious.addEventListener('click', () => scrollCategories(-1));
    categoryNext.addEventListener('click', () => scrollCategories(1));
    categoryCarousel.addEventListener('scroll', updateCategoryControls, { passive: true });
    window.addEventListener('resize', updateCategoryControls);
    requestAnimationFrame(updateCategoryControls);
  }

  // Search panel toggle
  const setSearchOpen = (open) => {
    searchPanel.hidden = !open;
    searchToggle.setAttribute('aria-expanded', String(open));
    if (open) {
      setMobileOpen(false);
      setDropdownOpen(false);
      requestAnimationFrame(() => searchInput?.focus());
    }
  };

  // Mobile drawer toggle
  const setMobileOpen = (open) => {
    mobileMenu.hidden = !open;
    mobileToggle.setAttribute('aria-expanded', String(open));
    if (open) {
      searchPanel.hidden = true;
      searchToggle.setAttribute('aria-expanded', 'false');
    }
  };

  // Desktop dropdown toggle (for click/keyboard accessibility)
  const setDropdownOpen = (open) => {
    if (!dropdownItem || !dropdownTrigger) return;
    dropdownItem.classList.toggle('is-open', open);
    dropdownTrigger.setAttribute('aria-expanded', String(open));
  };

  searchToggle?.addEventListener('click', () => {
    setSearchOpen(searchPanel.hidden);
  });

  searchClose?.addEventListener('click', () => {
    setSearchOpen(false);
    searchToggle?.focus();
  });

  mobileToggle?.addEventListener('click', () => {
    setMobileOpen(mobileMenu.hidden);
  });

  dropdownTrigger?.addEventListener('click', (event) => {
    event.stopPropagation();
    const isExpanded = dropdownTrigger.getAttribute('aria-expanded') === 'true';
    setDropdownOpen(!isExpanded);
  });

  mobileAccordion?.addEventListener('click', () => {
    const isExpanded = mobileAccordion.getAttribute('aria-expanded') === 'true';
    mobileAccordion.setAttribute('aria-expanded', String(!isExpanded));
    mobileSublist.hidden = isExpanded;
  });

  // Close overlays on outside click
  document.addEventListener('click', (event) => {
    if (dropdownItem && !dropdownItem.contains(event.target)) {
      setDropdownOpen(false);
    }
    if (
      !searchPanel.hidden &&
      !searchPanel.contains(event.target) &&
      !searchToggle.contains(event.target)
    ) {
      setSearchOpen(false);
    }
  });

  // Close overlays on Escape key
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      setDropdownOpen(false);
      setSearchOpen(false);
      setMobileOpen(false);
    }
  });

  // Close mobile menu when resizing to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) {
      setMobileOpen(false);
    }
  });
})();
