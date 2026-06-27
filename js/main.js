/* =====================================================
   MAISON — main.js
   Handles: nav scroll, hero parallax, scroll reveals,
   menu filtering, ticker duplication, form submission
   ===================================================== */

(function () {
  'use strict';

  /* ── NAV SCROLL ── */
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  /* ── MOBILE MENU ── */
  const burgerBtn   = document.getElementById('burgerBtn');
  const mobileMenu  = document.getElementById('mobileMenu');
  const mobileClose = document.getElementById('mobileClose');
  const mobileLinks = document.querySelectorAll('.mobile-menu__link');

  const openMenu  = () => mobileMenu.classList.add('open');
  const closeMenu = () => mobileMenu.classList.remove('open');

  burgerBtn.addEventListener('click', openMenu);
  mobileClose.addEventListener('click', closeMenu);
  mobileLinks.forEach(link => link.addEventListener('click', closeMenu));

  /* ── HERO PARALLAX ── */
  const heroImgWrap = document.getElementById('heroImgWrap');
  if (heroImgWrap) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      const factor   = 0.35;
      heroImgWrap.style.transform = `translateY(${scrolled * factor}px)`;
    }, { passive: true });
  }

  /* ── TICKER: duplicate track for seamless loop ── */
  const tickerTrack = document.getElementById('tickerTrack');
  if (tickerTrack) {
    const clone = tickerTrack.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    tickerTrack.parentElement.appendChild(clone);
  }

  /* ── SCROLL REVEAL (IntersectionObserver) ── */
  const revealEls = document.querySelectorAll(
    '.fade-in, .reveal-up, .reveal-clip'
  );

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));

  /* ── HERO ENTRANCE (fires immediately on load) ── */
  const heroRevealEls = document.querySelectorAll(
    '.hero .reveal-up, .hero .reveal-clip'
  );
  // Slight delay so CSS transition is registered first
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      heroRevealEls.forEach(el => el.classList.add('in'));
    });
  });

  /* ── MENU FILTERING ── */
  const filterBtns = document.querySelectorAll('.menu__filter');
  const menuCards  = document.querySelectorAll('.menu-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const cat = btn.dataset.cat;

      menuCards.forEach(card => {
        const cardCat = card.dataset.cat;
        const show    = cat === 'all' || cardCat === cat;

        if (show) {
          card.style.display = '';
          // Re-trigger fade-in after a paint
          card.classList.remove('in');
          requestAnimationFrame(() => {
            requestAnimationFrame(() => card.classList.add('in'));
          });
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  /* ── RESERVATION FORM ── */
  const reserveForm  = document.getElementById('reserveForm');
  const formSuccess  = document.getElementById('formSuccess');

  if (reserveForm) {
    reserveForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const requiredFields = reserveForm.querySelectorAll('[required]');
      let valid = true;

      requiredFields.forEach(field => {
        field.style.borderColor = '';
        if (!field.value.trim()) {
          field.style.borderColor = '#c0392b';
          valid = false;
        }
      });

      if (!valid) return;

      // Simulate submission
      const submitBtn = reserveForm.querySelector('button[type="submit"]');
      submitBtn.textContent = 'Sending…';
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.style.display = 'none';
        formSuccess.classList.add('show');
        reserveForm.reset();
      }, 1200);
    });
  }

  /* ── GALLERY LIGHTBOX (simple) ── */
  const galleryItems = document.querySelectorAll('.gallery__item img');

  // Create lightbox elements
  const lightbox   = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.innerHTML = `
    <div class="lightbox__backdrop"></div>
    <div class="lightbox__content">
      <img src="" alt="" class="lightbox__img">
      <button class="lightbox__close" aria-label="Close">✕</button>
    </div>
  `;
  document.body.appendChild(lightbox);

  // Inject lightbox CSS
  const lbStyle = document.createElement('style');
  lbStyle.textContent = `
    .lightbox {
      display: none;
      position: fixed;
      inset: 0;
      z-index: 300;
      align-items: center;
      justify-content: center;
    }
    .lightbox.open { display: flex; }
    .lightbox__backdrop {
      position: absolute;
      inset: 0;
      background: rgba(10, 16, 12, 0.92);
      backdrop-filter: blur(8px);
      cursor: pointer;
    }
    .lightbox__content {
      position: relative;
      z-index: 1;
      max-width: 90vw;
      max-height: 90vh;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .lightbox__img {
      max-width: 90vw;
      max-height: 85vh;
      object-fit: contain;
      border-radius: 4px;
      box-shadow: 0 32px 80px rgba(0,0,0,0.6);
    }
    .lightbox__close {
      position: absolute;
      top: -2.5rem;
      right: 0;
      background: none;
      border: none;
      color: #f2ead8;
      font-size: 1.25rem;
      cursor: pointer;
      opacity: 0.7;
      transition: opacity 200ms;
    }
    .lightbox__close:hover { opacity: 1; }
  `;
  document.head.appendChild(lbStyle);

  const lbImg       = lightbox.querySelector('.lightbox__img');
  const lbBackdrop  = lightbox.querySelector('.lightbox__backdrop');
  const lbClose     = lightbox.querySelector('.lightbox__close');

  const openLightbox = (src, alt) => {
    lbImg.src = src;
    lbImg.alt = alt;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  };
  const closeLightbox = () => {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  };

  galleryItems.forEach(img => {
    img.parentElement.style.cursor = 'zoom-in';
    img.addEventListener('click', () => openLightbox(img.src, img.alt));
  });
  lbBackdrop.addEventListener('click', closeLightbox);
  lbClose.addEventListener('click', closeLightbox);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLightbox();
  });

  /* ── SMOOTH SCROLL for anchor links ── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* ── SET MIN DATE for reservation ── */
  const dateInput = document.getElementById('date');
  if (dateInput) {
    const today = new Date();
    const yyyy  = today.getFullYear();
    const mm    = String(today.getMonth() + 1).padStart(2, '0');
    const dd    = String(today.getDate()).padStart(2, '0');
    dateInput.min = `${yyyy}-${mm}-${dd}`;
  }

  /* ── STAGGER children for menu grid on load ── */
  const menuGrid = document.getElementById('menuGrid');
  if (menuGrid) {
    Array.from(menuGrid.children).forEach((card, i) => {
      card.style.transitionDelay = `${i * 80}ms`;
    });
  }

})();
