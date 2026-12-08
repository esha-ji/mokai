/**
 * MOKAI Café, Mumbai — Interactive Experience (Vanilla JavaScript)
 * Handles verified menu filtering, lightbox gallery, scroll reveals,
 * subtle parallax, mobile navigation, and address clipboard copy.
 */

const MENU_ITEMS = [
  // Coffee
  {
    category: 'coffee',
    categoryLabel: 'Coffee',
    sublabel: 'Signature Iced',
    name: 'Tiramisu Iced Latte',
    description:
      'Double house-blend espresso layered over chilled milk, velvety mascarpone foam, and dark cocoa dusting.',
    note: 'House favorite · Served iced',
  },
  {
    category: 'coffee',
    categoryLabel: 'Coffee',
    sublabel: 'Signature Iced',
    name: 'Valrhona Mousse Iced Latte',
    description:
      'Chilled specialty espresso crowned with whipped French Valrhona dark chocolate mousse.',
    note: 'Paired with MOKA House Blend',
  },
  {
    category: 'coffee',
    categoryLabel: 'Coffee',
    sublabel: 'Espresso & Milk',
    name: 'Vietnamese Latte',
    description:
      'Bold slow-dripped coffee balanced with creamy condensed milk for a rich, silky finish.',
    note: 'Available hot or over ice',
  },
  {
    category: 'coffee',
    categoryLabel: 'Coffee',
    sublabel: 'Tonic & Botanicals',
    name: 'Espresso Tonic (Watermelon & Mint)',
    description:
      'Crisp house espresso poured over sparkling tonic water lifted with fresh watermelon and crushed mint.',
    note: 'Refreshing citrus-bright pour',
  },
  {
    category: 'coffee',
    categoryLabel: 'Coffee',
    sublabel: 'Cold Brews',
    name: 'Signature Cold Brew Infusions',
    description:
      'Small-batch cold brew steeped slowly in three house variations: Orange, Coconut, or Spiced.',
    note: 'Slow-steeped 18 hours',
  },
  {
    category: 'coffee',
    categoryLabel: 'Coffee',
    sublabel: 'House Roasts & Cocoa',
    name: 'MOKA & Saint Martin Blends · 61% Hot Chocolate',
    description:
      'Espresso, Americano, Flat White, Cappuccino, Roasted Almond Latte, and rich 61% medium-dark hot chocolate.',
    note: 'Notes of cocoa, cinnamon & vanilla',
  },

  // Matcha
  {
    category: 'matcha',
    categoryLabel: 'Matcha',
    sublabel: 'Ceremonial Uji',
    name: 'Ceremonial Uji Matcha Latte',
    description:
      'First-harvest Uji ceremonial green tea hand-whisked with a bamboo chasen at our floating matcha bar.',
    note: 'Whisked to order · Hot or iced',
  },
  {
    category: 'matcha',
    categoryLabel: 'Matcha',
    sublabel: 'Fruit Infusion',
    name: 'Blueberry Matcha',
    description:
      'Vibrant Uji matcha cascading over chilled milk and house-simmered wild blueberry compote.',
    note: 'MOKAI signature layered pour',
  },
  {
    category: 'matcha',
    categoryLabel: 'Matcha',
    sublabel: 'Aromatic',
    name: 'Vanilla Matcha',
    description:
      'Smooth ceremonial Uji matcha gently rounded with aromatic vanilla bean and steamed or iced milk.',
    note: 'Balanced umami & gentle sweetness',
  },
  {
    category: 'matcha',
    categoryLabel: 'Matcha',
    sublabel: 'Tropical',
    name: 'Passion Fruit Matcha Latte',
    description:
      'Bright, tangy passion fruit layered beneath earthy whisked Uji matcha over crystal ice.',
    note: 'Bright & refreshing',
  },

  // Breakfast & Brunch
  {
    category: 'breakfast',
    categoryLabel: 'Breakfast & Brunch',
    sublabel: 'All-Day Morning',
    name: 'Kaya Butter Toast',
    description:
      'Toasted golden milk bread layered with fragrant pandan-coconut kaya jam and cold salted butter.',
    note: 'Singapore-inspired classic · GF option',
  },
  {
    category: 'breakfast',
    categoryLabel: 'Breakfast & Brunch',
    sublabel: 'Sourdough',
    name: 'Schmear Ave (Avocado & Toast)',
    description:
      'Crisp artisanal sourdough topped with whipped cream cheese schmear, smashed avocado, and herbs.',
    note: 'Served all day',
  },
  {
    category: 'breakfast',
    categoryLabel: 'Breakfast & Brunch',
    sublabel: 'Warm Bowl',
    name: 'Miso Butter Congee',
    description:
      'Comforting slow-simmered rice porridge enriched with savory aged miso butter and delicate aromatics.',
    note: 'Inspired by Asian comfort bowls',
  },
  {
    category: 'breakfast',
    categoryLabel: 'Breakfast & Brunch',
    sublabel: 'Eggs & Grains',
    name: 'Turkish Poached Eggs & Quinoa Scramble',
    description:
      'Soft-poached eggs over garlicky whipped yogurt with warm chili oil, alongside wholesome grain bowls.',
    note: 'Gluten-free porridge also available',
  },
  {
    category: 'breakfast',
    categoryLabel: 'Breakfast & Brunch',
    sublabel: 'Sweet Brunch',
    name: 'Red Velvet Pancakes',
    description:
      'Fluffy cocoa-kissed buttermilk pancakes finished with tangy whipped cream cheese frosting.',
    note: 'Weekend & weekday favorite',
  },

  // Asian-Inspired Food
  {
    category: 'asian',
    categoryLabel: 'Asian-Inspired Food',
    sublabel: 'Japanese Sandos',
    name: 'Crispy Katsu & Grilled Chicken Sandos',
    description:
      'Golden panko-crusted or flame-grilled cutlets tucked into toasted bread with crisp slaw and house glaze.',
    note: 'Served alongside Chicken Baos',
  },
  {
    category: 'asian',
    categoryLabel: 'Asian-Inspired Food',
    sublabel: 'Poke & Bowls',
    name: 'Spicy Tuna Poke Bowl',
    description:
      'Sushi-grade tuna tossed in spicy sesame dressing over seasoned rice with crunchy market vegetables.',
    note: 'Fresh umami bowl',
  },
  {
    category: 'asian',
    categoryLabel: 'Asian-Inspired Food',
    sublabel: 'Noodles & Small Plates',
    name: 'Miso Mushroom Noodles & Espuma Gochujang Fries',
    description:
      'Umami-packed roasted mushroom noodles paired with crisp fries and airy fermented gochujang espuma.',
    note: 'Also featuring Hunny Kimchi Chicken',
  },
  {
    category: 'asian',
    categoryLabel: 'Asian-Inspired Food',
    sublabel: 'Savory Comfort',
    name: 'Mushroom Cappuccino & Truffle Brie Sandwich',
    description:
      'Velvety truffle-scented wild mushroom soup alongside melty mushroom truffle brie toast.',
    note: 'Earthy, rich & comforting',
  },

  // Desserts
  {
    category: 'desserts',
    categoryLabel: 'Desserts',
    sublabel: 'Baked Daily',
    name: 'Hokkaido San Sebastian Cheesecake',
    description:
      'Deeply caramelized burnt cheesecake yielding to an ultra-creamy, custard-like center.',
    note: 'Sweet & savoury variations',
  },
  {
    category: 'desserts',
    categoryLabel: 'Desserts',
    sublabel: 'Couverture',
    name: 'Valrhona Chocolate Mousse',
    description:
      'Silky dark French Valrhona chocolate mousse whipped to a rich, airy texture.',
    note: 'Crafted in small batches',
  },
  {
    category: 'desserts',
    categoryLabel: 'Desserts',
    sublabel: 'Patisserie',
    name: 'Cold Brew Chocolate Walnut Cake & Classic Tiramisu',
    description:
      'Coffee-infused chocolate walnut sponge, classic espresso tiramisu, and warm chocolate brownies.',
    note: 'Pairs naturally with Uji matcha',
  },
];

const GALLERY_ITEMS = [
  {
    src: '/assets/images/mokai-specialty-coffee.jpg',
    alt: 'Signature Tiramisu Iced Latte dusted with cocoa beside a sparkling Espresso Tonic with mint',
    tag: 'Specialty Coffee',
    title: 'Tiramisu Iced Latte & Espresso Tonic',
  },
  {
    src: '/assets/images/mokai-katsu-brunch.jpg',
    alt: 'Golden crispy Katsu Sando alongside sourdough avocado toast with poached eggs',
    tag: 'Kitchen & Brunch',
    title: 'Katsu Sando & Schmear Ave Toast',
  },
  {
    src: '/assets/images/mokai-matcha-bar.jpg',
    alt: 'Uji Matcha Iced Latte swirling over ice with bamboo whisk',
    tag: 'Matcha Bar',
    title: 'Ceremonial Uji Matcha Latte',
  },
  {
    src: '/assets/images/mokai-san-sebastian.jpg',
    alt: 'Caramelized Hokkaido San Sebastian cheesecake slice and Valrhona dark chocolate mousse',
    tag: 'Desserts',
    title: 'Hokkaido San Sebastian & Valrhona Mousse',
  },
  {
    src: '/assets/images/hero-mokai-cafe.jpg',
    alt: 'MOKAI Pali Hill dining room with floating wooden bar, origami ceiling cranes, and sunlit tables',
    tag: 'Atmosphere',
    title: 'The Floating Matcha Bar & Dining Room',
  },
];

function initImageFallbacks() {
  const images = document.querySelectorAll('img');
  images.forEach((img) => {
    img.addEventListener('error', () => {
      img.classList.add('is-error');
    });
    if (img.complete && img.naturalWidth === 0) {
      img.classList.add('is-error');
    }
  });
}

function initLoadAnimations() {
  const loadEls = document.querySelectorAll('.reveal-on-load');
  requestAnimationFrame(() => {
    loadEls.forEach((el) => el.classList.add('is-visible'));
  });
}

function initScrollReveals() {
  const scrollEls = document.querySelectorAll('.reveal-on-scroll');
  if (!('IntersectionObserver' in window)) {
    scrollEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    {threshold: 0.12, rootMargin: '0px 0px -32px 0px'}
  );

  scrollEls.forEach((el) => observer.observe(el));
}

function initHeaderAndParallax() {
  const header = document.getElementById('site-header');
  const parallaxNodes = document.querySelectorAll('[data-parallax]');
  const navLinks = document.querySelectorAll('.desktop-nav .nav-link');
  const sections = ['about', 'menu', 'gallery', 'experience', 'visit']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let ticking = false;

  const onScroll = () => {
    if (ticking) return;
    ticking = true;

    window.requestAnimationFrame(() => {
      const scrollY = window.scrollY;

      if (header) {
        header.classList.toggle('is-scrolled', scrollY > 18);
      }

      if (!reducedMotion && window.innerWidth >= 1024) {
        parallaxNodes.forEach((node) => {
          const speed = Number(node.getAttribute('data-parallax') || 0.06);
          const offset = Math.min(scrollY * speed, 42);
          node.style.transform = `translate3d(0, ${offset}px, 0)`;
        });
      } else {
        parallaxNodes.forEach((node) => {
          node.style.transform = '';
        });
      }

      const marker = scrollY + 140;
      let currentId = '';
      sections.forEach((sec) => {
        if (sec && sec.offsetTop <= marker) {
          currentId = sec.id;
        }
      });

      navLinks.forEach((link) => {
        const href = link.getAttribute('href') || '';
        link.classList.toggle('is-active', href === `#${currentId}`);
      });

      ticking = false;
    });
  };

  window.addEventListener('scroll', onScroll, {passive: true});
  onScroll();
}

function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-nav-drawer');
  if (!toggleBtn || !drawer) return;

  const setOpen = (isOpen) => {
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    drawer.setAttribute('aria-hidden', String(!isOpen));
    drawer.classList.toggle('is-open', isOpen);
  };

  toggleBtn.addEventListener('click', () => {
    const currentlyOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
    setOpen(!currentlyOpen);
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
      setOpen(false);
      toggleBtn.focus();
    }
  });
}

function renderMenu(category) {
  const grid = document.getElementById('menu-grid');
  const countEl = document.getElementById('menu-count');
  if (!grid) return;

  const filtered =
    category === 'all'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === category);

  if (countEl) {
    countEl.textContent = `Showing ${filtered.length} verified ${
      filtered.length === 1 ? 'selection' : 'selections'
    }`;
  }

  grid.innerHTML = '';
  const fragment = document.createDocumentFragment();

  filtered.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'menu-card';

    const top = document.createElement('div');

    const meta = document.createElement('div');
    meta.className = 'menu-card-meta';
    meta.innerHTML = `<span class="meta-accent">${item.categoryLabel}</span><span aria-hidden="true">·</span><span>${item.sublabel}</span>`;

    const title = document.createElement('h3');
    title.className = 'menu-card-title';
    title.textContent = item.name;

    const desc = document.createElement('p');
    desc.className = 'menu-card-desc';
    desc.textContent = item.description;

    top.appendChild(meta);
    top.appendChild(title);
    top.appendChild(desc);

    const note = document.createElement('p');
    note.className = 'menu-card-note';
    note.textContent = item.note;

    card.appendChild(top);
    card.appendChild(note);
    fragment.appendChild(card);
  });

  grid.appendChild(fragment);
}

function initMenuTabs() {
  const tabs = document.querySelectorAll('.menu-tab');
  if (!tabs.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const category = tab.getAttribute('data-category') || 'all';

      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      renderMenu(category);
    });
  });

  renderMenu('all');
}

function initGalleryLightbox() {
  const lightbox = document.getElementById('gallery-lightbox');
  const imgEl = document.getElementById('lightbox-image');
  const tagEl = document.getElementById('lightbox-tag');
  const titleEl = document.getElementById('lightbox-title');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  const triggers = document.querySelectorAll('.gallery-trigger');

  if (!lightbox || !imgEl || !tagEl || !titleEl || !triggers.length) return;

  let currentIndex = 0;
  let lastTrigger = null;

  const updateSlide = (index) => {
    const safeIndex = (index + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    currentIndex = safeIndex;
    const item = GALLERY_ITEMS[safeIndex];
    imgEl.src = item.src;
    imgEl.alt = item.alt;
    tagEl.textContent = item.tag;
    titleEl.textContent = item.title;
  };

  const openLightbox = (index, trigger) => {
    lastTrigger = trigger;
    updateSlide(index);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  };

  const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastTrigger instanceof HTMLElement) {
      lastTrigger.focus();
    }
  };

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const idx = Number(trigger.getAttribute('data-gallery-index') || 0);
      openLightbox(idx, trigger);
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeLightbox);
  }

  lightbox.querySelectorAll('[data-lightbox-close]').forEach((el) => {
    el.addEventListener('click', closeLightbox);
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', () => updateSlide(currentIndex - 1));
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => updateSlide(currentIndex + 1));
  }

  document.addEventListener('keydown', (event) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') updateSlide(currentIndex - 1);
    if (event.key === 'ArrowRight') updateSlide(currentIndex + 1);
  });
}

function initCopyAddress() {
  const copyBtn = document.getElementById('copy-address-btn');
  const addressEl = document.getElementById('cafe-address');
  if (!copyBtn || !addressEl) return;

  const originalLabel = copyBtn.textContent || 'Copy Address';
  let resetTimer = null;

  copyBtn.addEventListener('click', async () => {
    const text = (addressEl.textContent || '').replace(/\s+/g, ' ').trim();
    if (!text) return;

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const temp = document.createElement('textarea');
        temp.value = text;
        temp.setAttribute('readonly', '');
        temp.style.position = 'absolute';
        temp.style.left = '-9999px';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      copyBtn.textContent = 'Address Copied';
    } catch {
      copyBtn.textContent = 'Copy Unavailable';
    }

    if (resetTimer) window.clearTimeout(resetTimer);
    resetTimer = window.setTimeout(() => {
      copyBtn.textContent = originalLabel;
    }, 2400);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initImageFallbacks();
  initLoadAnimations();
  initScrollReveals();
  initHeaderAndParallax();
  initMobileMenu();
  initMenuTabs();
  initGalleryLightbox();
  initCopyAddress();
});
