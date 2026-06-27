/* =====================================================
   MAISON DASHBOARD — dashboard.js
   State management via localStorage. All data persists
   across sessions. No backend required.
   ===================================================== */

(function () {
  'use strict';

  /* ════════════════════════════════════════
     1. DEFAULT DATA
  ════════════════════════════════════════ */
  const DEFAULTS = {
    password: 'maison2025',
    menu: [
      { id: 1, name: 'Smoked Aubergine', price: '90 ETB', cat: 'starters', desc: 'Wood-smoked aubergine, pomegranate molasses, toasted pine nuts, herb oil', tag: 'Vegan', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&auto=format&fit=crop&q=70', featured: false, soldOut: false },
      { id: 2, name: 'Garden Herb Soup', price: '95 ETB', cat: 'starters', desc: 'Seasonal herb broth, whipped cream, chive oil, sourdough croutons', tag: 'Vegetarian', img: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400&auto=format&fit=crop&q=70', featured: false, soldOut: false },
      { id: 3, name: 'Roasted Beetroot', price: '110 ETB', cat: 'starters', desc: 'Three varieties of roasted beet, goat cheese mousse, walnut crumble, balsamic glaze', tag: 'Gluten Free', img: 'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?w=400&auto=format&fit=crop&q=70', featured: false, soldOut: false },
      { id: 4, name: 'Braised Lamb Shank', price: '195 ETB', cat: 'mains', desc: '12-hour braised highland lamb, saffron jus, roasted garlic purée, seasonal greens', tag: '', img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&auto=format&fit=crop&q=70', featured: true, soldOut: false },
      { id: 5, name: 'Truffle Risotto', price: '170 ETB', cat: 'mains', desc: 'Arborio rice, black truffle shavings, aged parmesan, white wine reduction, micro herbs', tag: 'Vegetarian', img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&auto=format&fit=crop&q=70', featured: false, soldOut: false },
      { id: 6, name: 'Slow-cooked Tilapia', price: '185 ETB', cat: 'mains', desc: 'Lake Tana tilapia, lemon-butter beurre blanc, capers, fennel salad, crisp skin', tag: '', img: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&auto=format&fit=crop&q=70', featured: false, soldOut: false },
      { id: 7, name: 'Chocolate Fondant', price: '130 ETB', cat: 'desserts', desc: 'Valrhona dark chocolate, molten centre, vanilla bean ice cream, salted caramel', tag: '', img: 'https://images.unsplash.com/photo-1541783245831-57d6fb0926d3?w=400&auto=format&fit=crop&q=70', featured: false, soldOut: false },
      { id: 8, name: 'Honey Lavender Panna Cotta', price: '125 ETB', cat: 'desserts', desc: 'Set cream, Yirgacheffe honey, dried lavender, almond tuile, berry compote', tag: 'Gluten Free', img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&auto=format&fit=crop&q=70', featured: false, soldOut: false },
    ],
    content: {
      heroEyebrow: 'Seasonal Tasting Menu',
      heroHeadline: 'Where Every Plate Tells a Story',
      heroSub: 'An intimate dining experience rooted in local tradition, elevated through the artistry of our kitchen. We source, we craft, we celebrate.',
      heroBtnPrimary: 'Reserve Tonight',
      heroBtnSecondary: 'Explore Menu',
      aboutHeading: 'A kitchen born from tradition',
      aboutPara1: 'Maison was built on a simple conviction: that food prepared with genuine care changes how people feel about each other. Our chef-founders spent years studying under European masters before returning home to create something deeply rooted, unmistakably local.',
      aboutPara2: 'Every dish on our menu draws from the surrounding land. We change with the seasons, we credit our farmers by name, and we believe a great meal should feel like a conversation — unhurried, honest, and worth remembering.',
      offerTitle: "The Chef's Table Experience",
      offerDesc: 'Six courses. One long table. An evening spent shoulder-to-shoulder with the kitchen. Every Tuesday and Thursday, we open eight seats to guests who want to see exactly how we cook.',
      offerPrice: '450 ETB per person · Tuesdays & Thursdays only',
      offerBtn: "Book the Chef's Table",
      testimonials: [
        { quote: 'The lamb shank alone is worth crossing the city for. But it\'s the attention — the way the staff make you feel genuinely seen — that keeps us coming back every month.', name: 'Tigist A.', role: 'Regular guest since 2021' },
        { quote: "I've eaten at restaurants across Europe and nothing has come close to the Chef's Table experience here. The conversation, the food, the intimacy — it's extraordinary.", name: 'Samuel W.', role: 'International traveller' },
        { quote: 'Every dish tells you exactly where it came from. You can taste the intention. Maison has set a new standard for what dining in this city means.', name: 'Meron K.', role: 'Food writer' },
      ],
    },
    hours: [
      { day: 'Monday', open: '', close: '', closed: true },
      { day: 'Tuesday', open: '18:00', close: '22:30', closed: false },
      { day: 'Wednesday', open: '18:00', close: '22:30', closed: false },
      { day: 'Thursday', open: '18:00', close: '22:30', closed: false },
      { day: 'Friday', open: '18:00', close: '22:30', closed: false },
      { day: 'Saturday', open: '12:00', close: '23:00', closed: false },
      { day: 'Sunday', open: '12:00', close: '23:00', closed: false },
    ],
    contact: {
      phone: '+251 911 000 000',
      email: 'hello@maisonaa.com',
      addr1: 'Bole Road, Friendship Building 4th Floor',
      addr2: 'Addis Ababa, Ethiopia',
      socialIG: '#',
      socialFB: '#',
      socialTA: '#',
      reserveNote: "We'll confirm your reservation within 2 hours.",
    },
    gallery: [
      { id: 1, url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&auto=format&fit=crop&q=70', alt: 'Maison dining room' },
      { id: 2, url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&auto=format&fit=crop&q=70', alt: 'Plated starter at Maison' },
      { id: 3, url: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=600&auto=format&fit=crop&q=70', alt: 'Cocktails at Maison bar' },
      { id: 4, url: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?w=600&auto=format&fit=crop&q=70', alt: 'Maison kitchen team' },
      { id: 5, url: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=600&auto=format&fit=crop&q=70', alt: 'Dessert plating' },
    ],
    settings: {
      name: 'Maison',
      tagline: 'Fine dining, grounded in place.',
      accent: '#c9a84c',
    },
  };

  /* ════════════════════════════════════════
     2. STATE (loaded from localStorage)
  ════════════════════════════════════════ */
  const load = (key, fallback) => {
    try {
      const v = localStorage.getItem('maison_' + key);
      return v ? JSON.parse(v) : fallback;
    } catch { return fallback; }
  };
  const save = (key, value) => {
    try { localStorage.setItem('maison_' + key, JSON.stringify(value)); } catch {}
  };

  let state = {
    password:  load('password', DEFAULTS.password),
    menu:      load('menu',     DEFAULTS.menu),
    content:   load('content',  DEFAULTS.content),
    hours:     load('hours',    DEFAULTS.hours),
    contact:   load('contact',  DEFAULTS.contact),
    gallery:   load('gallery',  DEFAULTS.gallery),
    settings:  load('settings', DEFAULTS.settings),
    nextId:    load('nextId',   100),
  };

  const persist = (key) => save(key, state[key]);
  const persistAll = () => {
    ['password','menu','content','hours','contact','gallery','settings','nextId'].forEach(persist);
  };

  /* ════════════════════════════════════════
     3. UTILITIES
  ════════════════════════════════════════ */
  let toastTimer;
  function showToast(msg, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.className = `toast show toast--${type}`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
  }

  function showSaveIndicator() {
    const ind = document.getElementById('saveIndicator');
    ind.textContent = '✓ Saved';
    ind.classList.add('show');
    setTimeout(() => ind.classList.remove('show'), 2500);
  }

  function uid() {
    state.nextId++;
    persist('nextId');
    return state.nextId;
  }

  function applyAccentColour(hex) {
    document.documentElement.style.setProperty('--clr-gold', hex);
    document.documentElement.style.setProperty('--clr-gold-dim', hex + '26');
  }

  /* ════════════════════════════════════════
     4. AUTH
  ════════════════════════════════════════ */
  const loginScreen = document.getElementById('loginScreen');
  const dashboard   = document.getElementById('dashboard');
  const loginBtn    = document.getElementById('loginBtn');
  const loginPw     = document.getElementById('loginPassword');
  const loginErr    = document.getElementById('loginError');
  const logoutBtn   = document.getElementById('logoutBtn');

  function checkSession() {
    if (sessionStorage.getItem('maison_auth') === '1') showDashboard();
  }

  function showDashboard() {
    loginScreen.style.display = 'none';
    dashboard.style.display = 'grid';
    init();
  }

  loginBtn.addEventListener('click', () => {
    if (loginPw.value === state.password) {
      sessionStorage.setItem('maison_auth', '1');
      loginErr.classList.remove('show');
      showDashboard();
    } else {
      loginErr.classList.add('show');
      loginPw.value = '';
      loginPw.focus();
    }
  });
  loginPw.addEventListener('keydown', e => { if (e.key === 'Enter') loginBtn.click(); });

  logoutBtn.addEventListener('click', () => {
    sessionStorage.removeItem('maison_auth');
    dashboard.style.display = 'none';
    loginScreen.style.display = 'flex';
    loginPw.value = '';
  });

  checkSession();

  /* ════════════════════════════════════════
     5. NAVIGATION
  ════════════════════════════════════════ */
  function init() {
    setupNav();
    setupSidebar();
    renderAll();
    bindContentFields();
    bindHoursFields();
    bindContactFields();
    bindSettingsFields();
    bindGlobalSave();
    applyAccentColour(state.settings.accent);
    updateStats();
  }

  function setupNav() {
    const items = document.querySelectorAll('.sidebar__item');
    const breadcrumb = document.getElementById('topbarBreadcrumb');

    const labels = {
      overview: 'Overview',
      menu:     'Menu Manager',
      content:  'Page Content',
      hours:    'Hours & Contact',
      gallery:  'Gallery',
      settings: 'Settings',
    };

    items.forEach(item => {
      item.addEventListener('click', () => {
        const target = item.dataset.panel;
        items.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
        document.getElementById('panel-' + target).classList.add('active');
        breadcrumb.textContent = labels[target] || target;
        // Close sidebar on mobile
        document.getElementById('sidebar').classList.remove('open');
      });
    });

    // Quick action cards on overview
    document.querySelectorAll('.quick-card').forEach(card => {
      card.addEventListener('click', () => {
        const panelTarget = card.dataset.panel;
        const action = card.dataset.action;
        const navItem = document.querySelector(`.sidebar__item[data-panel="${panelTarget}"]`);
        if (navItem) navItem.click();
        if (action === 'add' && panelTarget === 'menu') {
          setTimeout(() => document.getElementById('addMenuItemBtn').click(), 100);
        }
      });
    });
  }

  function setupSidebar() {
    const toggle = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    toggle.addEventListener('click', () => sidebar.classList.toggle('open'));
  }

  /* ════════════════════════════════════════
     6. STATS
  ════════════════════════════════════════ */
  function updateStats() {
    const cats = [...new Set(state.menu.map(i => i.cat))];
    document.getElementById('statMenuItems').textContent  = state.menu.length;
    document.getElementById('statCategories').textContent = cats.length;
    document.getElementById('statGallery').textContent    = state.gallery.length;
    document.getElementById('statFeatured').textContent   = state.menu.filter(i => i.featured).length;
  }

  /* ════════════════════════════════════════
     7. MENU MANAGER
  ════════════════════════════════════════ */
  let editingId = null;
  let deletingId = null;
  let activeCat = 'all';

  function renderAll() {
    renderMenuCategoryTabs();
    renderMenuItems();
    renderTestimonialsEditor();
    renderHoursEditor();
    renderGallery();
    populateContentFields();
    populateContactFields();
    populateSettingsFields();
  }

  function renderMenuCategoryTabs() {
    const cats = [...new Set(state.menu.map(i => i.cat))];
    const allCats = ['starters','mains','desserts','drinks', ...cats.filter(c => !['starters','mains','desserts','drinks'].includes(c))];
    const existing = [...new Set(state.menu.map(i => i.cat))];
    const tabs = document.getElementById('menuCatTabs');
    tabs.innerHTML = `<button class="cat-tab ${activeCat === 'all' ? 'active' : ''}" data-cat="all">All Items</button>`;
    existing.forEach(cat => {
      const label = cat.charAt(0).toUpperCase() + cat.slice(1);
      tabs.innerHTML += `<button class="cat-tab ${activeCat === cat ? 'active' : ''}" data-cat="${cat}">${label}</button>`;
    });
    tabs.querySelectorAll('.cat-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        activeCat = btn.dataset.cat;
        tabs.querySelectorAll('.cat-tab').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderMenuItems();
      });
    });
  }

  function renderMenuItems() {
    const grid = document.getElementById('menuItemsGrid');
    const items = activeCat === 'all' ? state.menu : state.menu.filter(i => i.cat === activeCat);

    if (items.length === 0) {
      grid.innerHTML = `<div class="empty-state"><p style="font-size:2rem">🍽️</p><p>No items${activeCat !== 'all' ? ' in this category' : ''}. Add one to get started.</p></div>`;
      return;
    }

    grid.innerHTML = items.map(item => `
      <div class="menu-item-card" data-id="${item.id}">
        <div class="menu-item-card__img">
          ${item.img
            ? `<img src="${item.img}" alt="${item.name}" loading="lazy" onerror="this.parentElement.innerHTML='<div class=menu-item-card__no-img>🍽️</div>'">`
            : '<div class="menu-item-card__no-img">🍽️</div>'}
          <div class="menu-item-card__badges">
            ${item.featured ? '<span class="badge badge--gold">Chef\'s Choice</span>' : ''}
            ${item.soldOut  ? '<span class="badge badge--danger">Sold Out</span>'    : ''}
            ${item.tag      ? `<span class="badge badge--muted">${item.tag}</span>`   : ''}
          </div>
        </div>
        <div class="menu-item-card__body">
          <div class="menu-item-card__top">
            <span class="menu-item-card__name">${item.name}</span>
            <span class="menu-item-card__price">${item.price}</span>
          </div>
          <div class="menu-item-card__cat">${item.cat}</div>
          <div class="menu-item-card__desc">${item.desc}</div>
          <div class="menu-item-card__actions">
            <button class="btn btn--ghost btn--sm edit-item-btn" data-id="${item.id}">Edit</button>
            <button class="btn btn--danger btn--sm delete-item-btn" data-id="${item.id}">Delete</button>
          </div>
        </div>
      </div>
    `).join('');

    grid.querySelectorAll('.edit-item-btn').forEach(btn => {
      btn.addEventListener('click', () => openMenuModal(parseInt(btn.dataset.id)));
    });
    grid.querySelectorAll('.delete-item-btn').forEach(btn => {
      btn.addEventListener('click', () => openDeleteModal(parseInt(btn.dataset.id)));
    });
  }

  // Add item button
  document.getElementById('addMenuItemBtn').addEventListener('click', () => openMenuModal(null));

  function openMenuModal(id) {
    editingId = id;
    const modal = document.getElementById('menuModal');
    const item  = id ? state.menu.find(i => i.id === id) : null;

    document.getElementById('modalTitle').textContent = id ? 'Edit Menu Item' : 'Add Menu Item';
    document.getElementById('itemName').value      = item?.name      ?? '';
    document.getElementById('itemPrice').value     = item?.price     ?? '';
    document.getElementById('itemDesc').value      = item?.desc      ?? '';
    document.getElementById('itemCat').value       = item?.cat       ?? 'starters';
    document.getElementById('itemTag').value       = item?.tag       ?? '';
    document.getElementById('itemImg').value       = item?.img       ?? '';
    document.getElementById('itemFeatured').checked= item?.featured  ?? false;
    document.getElementById('itemSoldOut').checked = item?.soldOut   ?? false;

    modal.style.display = 'flex';
    document.getElementById('itemName').focus();
  }

  function closeMenuModal() {
    document.getElementById('menuModal').style.display = 'none';
    editingId = null;
  }

  document.getElementById('modalClose').addEventListener('click', closeMenuModal);
  document.getElementById('modalCancel').addEventListener('click', closeMenuModal);
  document.getElementById('menuModal').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeMenuModal();
  });

  document.getElementById('modalSave').addEventListener('click', () => {
    const name  = document.getElementById('itemName').value.trim();
    const price = document.getElementById('itemPrice').value.trim();
    const desc  = document.getElementById('itemDesc').value.trim();
    const cat   = document.getElementById('itemCat').value;

    if (!name || !price || !desc || !cat) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }

    const itemData = {
      name,
      price,
      desc,
      cat,
      tag:      document.getElementById('itemTag').value,
      img:      document.getElementById('itemImg').value.trim(),
      featured: document.getElementById('itemFeatured').checked,
      soldOut:  document.getElementById('itemSoldOut').checked,
    };

    if (editingId) {
      const idx = state.menu.findIndex(i => i.id === editingId);
      if (idx > -1) state.menu[idx] = { ...state.menu[idx], ...itemData };
      showToast(`"${name}" updated successfully.`);
    } else {
      state.menu.push({ id: uid(), ...itemData });
      showToast(`"${name}" added to your menu.`);
    }

    persist('menu');
    closeMenuModal();
    renderMenuCategoryTabs();
    renderMenuItems();
    updateStats();
  });

  // DELETE MODAL
  function openDeleteModal(id) {
    deletingId = id;
    const item = state.menu.find(i => i.id === id);
    document.getElementById('deleteItemName').textContent = item?.name ?? '';
    document.getElementById('deleteModal').style.display = 'flex';
  }
  function closeDeleteModal() {
    document.getElementById('deleteModal').style.display = 'none';
    deletingId = null;
  }
  document.getElementById('deleteModalClose').addEventListener('click', closeDeleteModal);
  document.getElementById('deleteCancelBtn').addEventListener('click', closeDeleteModal);
  document.getElementById('deleteModal').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeDeleteModal();
  });
  document.getElementById('deleteConfirmBtn').addEventListener('click', () => {
    if (!deletingId) return;
    const item = state.menu.find(i => i.id === deletingId);
    state.menu = state.menu.filter(i => i.id !== deletingId);
    persist('menu');
    closeDeleteModal();
    renderMenuCategoryTabs();
    renderMenuItems();
    updateStats();
    showToast(`"${item?.name}" removed from menu.`);
  });

  /* ════════════════════════════════════════
     8. PAGE CONTENT
  ════════════════════════════════════════ */
  function populateContentFields() {
    const c = state.content;
    document.getElementById('heroEyebrow').value    = c.heroEyebrow    ?? '';
    document.getElementById('heroHeadline').value   = c.heroHeadline   ?? '';
    document.getElementById('heroSub').value        = c.heroSub        ?? '';
    document.getElementById('heroBtnPrimary').value = c.heroBtnPrimary ?? '';
    document.getElementById('heroBtnSecondary').value = c.heroBtnSecondary ?? '';
    document.getElementById('aboutHeading').value   = c.aboutHeading   ?? '';
    document.getElementById('aboutPara1').value     = c.aboutPara1     ?? '';
    document.getElementById('aboutPara2').value     = c.aboutPara2     ?? '';
    document.getElementById('offerTitle').value     = c.offerTitle     ?? '';
    document.getElementById('offerDesc').value      = c.offerDesc      ?? '';
    document.getElementById('offerPrice').value     = c.offerPrice     ?? '';
    document.getElementById('offerBtn').value       = c.offerBtn       ?? '';
  }

  function bindContentFields() {
    const fields = [
      'heroEyebrow','heroHeadline','heroSub','heroBtnPrimary','heroBtnSecondary',
      'aboutHeading','aboutPara1','aboutPara2',
      'offerTitle','offerDesc','offerPrice','offerBtn',
    ];
    fields.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('input', () => {
        state.content[id] = el.value;
      });
    });
  }

  /* ── TESTIMONIALS ── */
  function renderTestimonialsEditor() {
    const container = document.getElementById('testimonialsEditor');
    container.innerHTML = '';
    (state.content.testimonials || []).forEach((t, i) => {
      const div = document.createElement('div');
      div.className = 'testimonial-entry';
      div.innerHTML = `
        <button class="testimonial-entry__remove" data-idx="${i}" title="Remove testimonial">✕</button>
        <div class="form-group">
          <label>Quote</label>
          <textarea rows="3" data-field="quote" data-idx="${i}">${t.quote}</textarea>
        </div>
        <div class="form-group">
          <label>Guest Name</label>
          <input type="text" data-field="name" data-idx="${i}" value="${t.name}">
        </div>
        <div class="form-group">
          <label>Role / Description</label>
          <input type="text" data-field="role" data-idx="${i}" value="${t.role}">
        </div>
      `;
      container.appendChild(div);
    });

    container.querySelectorAll('[data-field]').forEach(el => {
      el.addEventListener('input', () => {
        const idx   = parseInt(el.dataset.idx);
        const field = el.dataset.field;
        state.content.testimonials[idx][field] = el.value;
      });
    });

    container.querySelectorAll('.testimonial-entry__remove').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.idx);
        state.content.testimonials.splice(idx, 1);
        renderTestimonialsEditor();
      });
    });
  }

  document.getElementById('addTestimonialBtn').addEventListener('click', () => {
    state.content.testimonials.push({ quote: '', name: '', role: '' });
    renderTestimonialsEditor();
  });

  /* ════════════════════════════════════════
     9. HOURS & CONTACT
  ════════════════════════════════════════ */
  function renderHoursEditor() {
    const container = document.getElementById('hoursEditor');
    container.innerHTML = '';
    state.hours.forEach((h, i) => {
      const row = document.createElement('div');
      row.className = 'hours-row';
      row.innerHTML = `
        <div class="form-group">
          <label>${h.day}</label>
          <input type="time" data-idx="${i}" data-field="open" value="${h.open}" ${h.closed ? 'disabled' : ''}>
        </div>
        <div class="form-group">
          <label>Closes</label>
          <input type="time" data-idx="${i}" data-field="close" value="${h.close}" ${h.closed ? 'disabled' : ''}>
        </div>
        <div class="form-group" style="justify-content:flex-end;padding-bottom:0.1rem;">
          <label class="toggle-label" style="margin-top:1.6rem;">
            <input type="checkbox" class="toggle-input" data-idx="${i}" data-field="closed" ${h.closed ? 'checked' : ''}>
            <span class="toggle-track"></span>
            Closed
          </label>
        </div>
      `;
      container.appendChild(row);
    });

    container.querySelectorAll('[data-field]').forEach(el => {
      el.addEventListener('change', () => {
        const idx   = parseInt(el.dataset.idx);
        const field = el.dataset.field;
        if (el.type === 'checkbox') {
          state.hours[idx][field] = el.checked;
          // Toggle time inputs
          const row = el.closest('.hours-row');
          row.querySelectorAll('input[type="time"]').forEach(t => t.disabled = el.checked);
        } else {
          state.hours[idx][field] = el.value;
        }
      });
    });
  }

  function populateContactFields() {
    const c = state.contact;
    document.getElementById('contactPhone').value   = c.phone      ?? '';
    document.getElementById('contactEmail').value   = c.email      ?? '';
    document.getElementById('contactAddr1').value   = c.addr1      ?? '';
    document.getElementById('contactAddr2').value   = c.addr2      ?? '';
    document.getElementById('socialIG').value       = c.socialIG   ?? '';
    document.getElementById('socialFB').value       = c.socialFB   ?? '';
    document.getElementById('socialTA').value       = c.socialTA   ?? '';
    document.getElementById('reserveNote').value    = c.reserveNote ?? '';
  }

  function bindContactFields() {
    const map = {
      contactPhone: 'phone', contactEmail: 'email',
      contactAddr1: 'addr1', contactAddr2: 'addr2',
      socialIG: 'socialIG', socialFB: 'socialFB', socialTA: 'socialTA',
      reserveNote: 'reserveNote',
    };
    Object.entries(map).forEach(([elId, key]) => {
      const el = document.getElementById(elId);
      if (!el) return;
      el.addEventListener('input', () => { state.contact[key] = el.value; });
    });
  }

  function bindHoursFields() {
    // Hours fields are bound in renderHoursEditor dynamically
  }

  /* ════════════════════════════════════════
     10. GALLERY
  ════════════════════════════════════════ */
  function renderGallery() {
    const grid = document.getElementById('galleryGrid');

    if (state.gallery.length === 0) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><p style="font-size:2rem">🖼️</p><p>No gallery photos yet. Add one to get started.</p></div>`;
      return;
    }

    grid.innerHTML = state.gallery.map(item => `
      <div class="gallery-card" data-id="${item.id}">
        <div class="gallery-card__img">
          <img src="${item.url}" alt="${item.alt}" loading="lazy"
               onerror="this.src='https://via.placeholder.com/400x300/1a2b1f/c9a84c?text=Image+not+found'">
          <div class="gallery-card__overlay">
            <button class="gallery-card__remove remove-gallery-btn" data-id="${item.id}">Remove</button>
          </div>
        </div>
        <div class="gallery-card__caption">${item.alt}</div>
      </div>
    `).join('');

    grid.querySelectorAll('.remove-gallery-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = parseInt(btn.dataset.id);
        state.gallery = state.gallery.filter(g => g.id !== id);
        persist('gallery');
        renderGallery();
        updateStats();
        showToast('Photo removed from gallery.');
      });
    });
  }

  // Gallery modal
  const galleryModal     = document.getElementById('galleryModal');
  const galleryImgUrl    = document.getElementById('galleryImgUrl');
  const galleryImgAlt    = document.getElementById('galleryImgAlt');
  const galleryPreview   = document.getElementById('galleryPreviewImg');
  const galleryPreviewWr = document.getElementById('galleryPreviewWrap');

  document.getElementById('addGalleryBtn').addEventListener('click', () => {
    galleryImgUrl.value = '';
    galleryImgAlt.value = '';
    galleryPreviewWr.style.display = 'none';
    galleryModal.style.display = 'flex';
    galleryImgUrl.focus();
  });

  galleryImgUrl.addEventListener('input', () => {
    const url = galleryImgUrl.value.trim();
    if (url.startsWith('http')) {
      galleryPreview.src = url;
      galleryPreviewWr.style.display = 'block';
    } else {
      galleryPreviewWr.style.display = 'none';
    }
  });

  function closeGalleryModal() { galleryModal.style.display = 'none'; }
  document.getElementById('galleryModalClose').addEventListener('click', closeGalleryModal);
  document.getElementById('galleryModalCancel').addEventListener('click', closeGalleryModal);
  galleryModal.addEventListener('click', e => { if (e.target === galleryModal) closeGalleryModal(); });

  document.getElementById('galleryModalSave').addEventListener('click', () => {
    const url = galleryImgUrl.value.trim();
    const alt = galleryImgAlt.value.trim();
    if (!url || !alt) {
      showToast('Please provide both an image URL and a caption.', 'error');
      return;
    }
    state.gallery.push({ id: uid(), url, alt });
    persist('gallery');
    renderGallery();
    updateStats();
    closeGalleryModal();
    showToast('Photo added to gallery.');
  });

  /* ════════════════════════════════════════
     11. SETTINGS
  ════════════════════════════════════════ */
  function populateSettingsFields() {
    document.getElementById('settingName').value    = state.settings.name    ?? '';
    document.getElementById('settingTagline').value = state.settings.tagline ?? '';
    document.getElementById('settingAccent').value  = state.settings.accent  ?? '#c9a84c';
    document.getElementById('settingAccentHex').textContent = state.settings.accent ?? '#c9a84c';
  }

  function bindSettingsFields() {
    document.getElementById('settingName').addEventListener('input', e => {
      state.settings.name = e.target.value;
    });
    document.getElementById('settingTagline').addEventListener('input', e => {
      state.settings.tagline = e.target.value;
    });
    document.getElementById('settingAccent').addEventListener('input', e => {
      const hex = e.target.value;
      state.settings.accent = hex;
      document.getElementById('settingAccentHex').textContent = hex;
      applyAccentColour(hex);
    });

    // Change password
    document.getElementById('changePwBtn').addEventListener('click', () => {
      const current  = document.getElementById('currentPw').value;
      const newPw    = document.getElementById('newPw').value;
      const confirmP = document.getElementById('confirmPw').value;

      if (current !== state.password) {
        showToast('Current password is incorrect.', 'error'); return;
      }
      if (newPw.length < 8) {
        showToast('New password must be at least 8 characters.', 'error'); return;
      }
      if (newPw !== confirmP) {
        showToast('Passwords do not match.', 'error'); return;
      }
      state.password = newPw;
      persist('password');
      document.getElementById('currentPw').value = '';
      document.getElementById('newPw').value = '';
      document.getElementById('confirmPw').value = '';
      showToast('Password updated successfully.');
    });

    // Reset data
    document.getElementById('resetDataBtn').addEventListener('click', () => {
      if (!confirm('Reset all data to defaults? This cannot be undone.')) return;
      state = {
        password: DEFAULTS.password,
        menu:     JSON.parse(JSON.stringify(DEFAULTS.menu)),
        content:  JSON.parse(JSON.stringify(DEFAULTS.content)),
        hours:    JSON.parse(JSON.stringify(DEFAULTS.hours)),
        contact:  JSON.parse(JSON.stringify(DEFAULTS.contact)),
        gallery:  JSON.parse(JSON.stringify(DEFAULTS.gallery)),
        settings: JSON.parse(JSON.stringify(DEFAULTS.settings)),
        nextId:   100,
      };
      persistAll();
      renderAll();
      applyAccentColour(state.settings.accent);
      updateStats();
      showToast('Dashboard reset to default data.');
    });
  }

  /* ════════════════════════════════════════
     12. GLOBAL SAVE
  ════════════════════════════════════════ */
  function bindGlobalSave() {
    document.getElementById('globalSaveBtn').addEventListener('click', () => {
      persist('content');
      persist('hours');
      persist('contact');
      persist('gallery');
      persist('settings');
      showSaveIndicator();
      showToast('All changes saved successfully.');
    });
  }

})();
