(() => {
  'use strict';

  const STORAGE_KEY_ITEMS = 'campusfind_items_v1';
  const STORAGE_KEY_SAVED = 'campusfind_saved_v1';

  const CATEGORIES = [
    'Electronics',
    'Keys & IDs',
    'Bags',
    'Water Bottles',
    'Clothing',
    'Books & Notes',
    'Accessories'
  ];

  const BUILDINGS = [
    'Main Library',
    'Student Union',
    'Science Hall',
    'Engineering Quad',
    'Rec Center',
    'North Dining',
    'West Dorms'
  ];

  const DROP_OFF_DESKS = [
    {
      name: 'Main Library Front Desk',
      room: 'Level 1, Atrium Information Counter',
      hours: 'Mon–Fri 7:30 AM – 11:00 PM · Sat–Sun 10:00 AM – 8:00 PM',
      phone: '(555) 201-4410',
      email: 'library-desk@westbrook.edu',
      note: 'Holds electronics, textbooks, chargers, and notebooks for 30 days.'
    },
    {
      name: 'Student Union Welcome Center',
      room: 'Ground Floor, Lobby East',
      hours: 'Daily 8:00 AM – 10:00 PM',
      phone: '(555) 201-4425',
      email: 'union-lostfound@westbrook.edu',
      note: 'Central hub for campus-wide keys, IDs, wallets, and high-value items.'
    },
    {
      name: 'Rec Center Equipment Desk',
      room: 'Main Entry, Court Level',
      hours: 'Mon–Fri 6:00 AM – 10:30 PM · Weekends 8:00 AM – 9:00 PM',
      phone: '(555) 201-4488',
      email: 'reccenter@westbrook.edu',
      note: 'Best place to check for water bottles, hoodies, headphones, and gym bags.'
    },
    {
      name: 'Campus Safety & Security',
      room: 'Alder Hall, Suite 102 (24/7)',
      hours: 'Open 24 hours, 7 days a week',
      phone: '(555) 201-4999',
      email: 'safety@westbrook.edu',
      note: 'After-hours drop-off and secure storage for phones, laptops, and car keys.'
    }
  ];

  const CATEGORY_STYLES = {
    Electronics: { bg: 'linear-gradient(135deg, #dbeafe, #e0e7ff)', color: '#1d4ed8' },
    'Keys & IDs': { bg: 'linear-gradient(135deg, #fef3c7, #fde68a)', color: '#b45309' },
    Bags: { bg: 'linear-gradient(135deg, #e2e8f0, #cbd5e1)', color: '#334155' },
    'Water Bottles': { bg: 'linear-gradient(135deg, #d1fae5, #a7f3d0)', color: '#047857' },
    Clothing: { bg: 'linear-gradient(135deg, #fce7f3, #fbcfe8)', color: '#be185d' },
    'Books & Notes': { bg: 'linear-gradient(135deg, #ede9fe, #ddd6fe)', color: '#6d28d9' },
    Accessories: { bg: 'linear-gradient(135deg, #ffedd5, #fed7aa)', color: '#c2410c' }
  };

  function getCategoryIcon(category) {
    const icons = {
      Electronics: '<rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>',
      'Keys & IDs': '<circle cx="8" cy="15" r="4"/><path d="M10.85 12.15 19 4"/><path d="m18 5 2 2"/><path d="m15 8 2 2"/>',
      Bags: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
      'Water Bottles': '<path d="M9 2h6v3l2 3v12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V8l2-3Z"/><path d="M9 5h6"/>',
      Clothing: '<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23Z"/>',
      'Books & Notes': '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
      Accessories: '<circle cx="6" cy="12" r="3"/><circle cx="18" cy="12" r="3"/><path d="M9 12h6"/><path d="M3 12V7"/><path d="M21 12V7"/>'
    };
    const path = icons[category] || icons.Accessories;
    return `<svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
  }

  function daysAgoISO(days) {
    const d = new Date();
    d.setDate(d.getDate() - days);
    return d.toISOString().slice(0, 10);
  }

  const SAMPLE_ITEMS = [
    {
      id: 'cf-1001',
      status: 'lost',
      title: 'AirPods Pro 2 Charging Case',
      category: 'Electronics',
      building: 'Main Library',
      spot: '3rd floor quiet study, desk near west window',
      date: daysAgoISO(0),
      color: 'White (with tiny frog sticker)',
      description: 'White AirPods Pro 2nd-gen case with a small green frog sticker on the back. Case was empty—I still have the earbuds in my pocket.',
      reporterName: 'Maya Patel',
      reporterEmail: 'm.patel@westbrook.edu',
      handover: 'Please message me or drop off at the Main Library Front Desk.'
    },
    {
      id: 'cf-1002',
      status: 'found',
      title: 'Hydro Flask 32oz — Sage Green',
      category: 'Water Bottles',
      building: 'Rec Center',
      spot: 'Basketball court bleachers, north side',
      date: daysAgoISO(1),
      color: 'Sage Green',
      description: 'Wide-mouth insulated bottle with a black straw lid and three national park stickers. No name written on the bottom.',
      reporterName: 'Jordan Lee',
      reporterEmail: 'j.lee@westbrook.edu',
      handover: 'Turned in at Rec Center Equipment Desk.'
    },
    {
      id: 'cf-1003',
      status: 'found',
      title: 'Westbrook Student ID + Teal Lanyard',
      category: 'Keys & IDs',
      building: 'North Dining',
      spot: 'Booth near salad bar',
      date: daysAgoISO(1),
      color: 'Teal & White',
      description: 'Found a campus ID card inside a clear sleeve on a teal lanyard with two small dorm keys attached. Name partially covered in photo for privacy.',
      reporterName: 'Samira Hassan',
      reporterEmail: 's.hassan@westbrook.edu',
      handover: 'Dropped off at Student Union Welcome Center.'
    },
    {
      id: 'cf-1004',
      status: 'lost',
      title: 'TI-84 Plus CE Graphing Calculator',
      category: 'Electronics',
      building: 'Science Hall',
      spot: 'Room 204, row D',
      date: daysAgoISO(2),
      color: 'Coral / Salmon',
      description: 'Left my coral TI-84 Plus CE after Calc II recitation. It has my initials "D.K." scratched faintly on the slide cover.',
      reporterName: 'Devon Kim',
      reporterEmail: 'd.kim@westbrook.edu',
      handover: 'I have an exam Thursday—please email ASAP if you spotted it!'
    },
    {
      id: 'cf-1005',
      status: 'lost',
      title: 'Navy Patagonia Backpack (26L)',
      category: 'Bags',
      building: 'Student Union',
      spot: 'Second floor study lounge, near outlets',
      date: daysAgoISO(2),
      color: 'Navy Blue',
      description: 'Contains a spiral notebook, pencil pouch, and a light blue rain jacket. No laptop inside. Brass carabiner clipped to the top handle.',
      reporterName: 'Elena Rodriguez',
      reporterEmail: 'e.rodriguez@westbrook.edu',
      handover: 'Please reach out via CampusFind or leave at the Union desk.'
    },
    {
      id: 'cf-1006',
      status: 'found',
      title: 'Apple 67W USB-C MacBook Charger',
      category: 'Electronics',
      building: 'Engineering Quad',
      spot: 'Boyd Hall, Computer Lab 112',
      date: daysAgoISO(3),
      color: 'White',
      description: 'Power brick and braided USB-C cable neatly coiled with a yellow velcro tie. Left plugged into workstation #14.',
      reporterName: 'Noah Brooks',
      reporterEmail: 'n.brooks@westbrook.edu',
      handover: 'Turned in at Main Library Front Desk.'
    },
    {
      id: 'cf-1007',
      status: 'reunited',
      title: 'Silver Subaru Key Fob',
      category: 'Keys & IDs',
      building: 'West Dorms',
      spot: 'Bike rack outside Oak Hall',
      date: daysAgoISO(4),
      color: 'Black & Silver',
      description: 'Single Subaru key fob with a woven leather loop and a small brass whistle.',
      reporterName: 'Chloe Nguyen',
      reporterEmail: 'c.nguyen@westbrook.edu',
      handover: 'Reunited with owner on campus!'
    },
    {
      id: 'cf-1008',
      status: 'found',
      title: 'Organic Chemistry Spiral Notebook',
      category: 'Books & Notes',
      building: 'Science Hall',
      spot: 'Hallway bench outside Room 108',
      date: daysAgoISO(3),
      color: 'Dark Green cover',
      description: 'Five-subject notebook packed with neat handwritten O-Chem lecture notes and sticky tabs from chapters 1 through 7.',
      reporterName: 'Priya Nair',
      reporterEmail: 'p.nair@westbrook.edu',
      handover: 'Kept with me — message to arrange pickup at Science Hall.'
    },
    {
      id: 'cf-1009',
      status: 'lost',
      title: 'Grey Nike Pullover Hoodie (Size M)',
      category: 'Clothing',
      building: 'Rec Center',
      spot: 'Locker room hallway bench',
      date: daysAgoISO(5),
      color: 'Heather Grey',
      description: 'Fleece Nike swoosh hoodie with a tiny coffee stain near the left cuff. Left it after intramural soccer.',
      reporterName: 'Marcus Wright',
      reporterEmail: 'm.wright@westbrook.edu',
      handover: 'Happy to meet at Rec Center or Student Union.'
    },
    {
      id: 'cf-1010',
      status: 'found',
      title: 'Ray-Ban Wayfarer Sunglasses',
      category: 'Accessories',
      building: 'Engineering Quad',
      spot: 'Stone benches near the fountain',
      date: daysAgoISO(4),
      color: 'Tortoiseshell',
      description: 'Classic tortoiseshell sunglasses found without a case on the sunny side of the quad benches.',
      reporterName: 'Hannah Park',
      reporterEmail: 'h.park@westbrook.edu',
      handover: 'Dropped off at Campus Safety & Security (Alder Hall 102).'
    },
    {
      id: 'cf-1011',
      status: 'lost',
      title: 'Kindle Paperwhite (Matte Black)',
      category: 'Electronics',
      building: 'Main Library',
      spot: 'Café seating area, corner booth',
      date: daysAgoISO(6),
      color: 'Black with terracotta fabric sleeve',
      description: 'Inside a magnetic terracotta fabric case. Lock screen shows botanical illustrations.',
      reporterName: 'Liam O\'Connor',
      reporterEmail: 'l.oconnor@westbrook.edu',
      handover: 'Offering a coffee on me as a thank you!'
    },
    {
      id: 'cf-1012',
      status: 'reunited',
      title: 'Blue Bike U-Lock Key',
      category: 'Keys & IDs',
      building: 'West Dorms',
      spot: 'Pathway between Cedar and Maple Halls',
      date: daysAgoISO(7),
      color: 'Blue & Silver',
      description: 'Small Kryptonite-style bike key on a neon orange float ring.',
      reporterName: 'Toby Alvarez',
      reporterEmail: 't.alvarez@westbrook.edu',
      handover: 'Reunited with owner outside Maple Hall.'
    }
  ];

  // State
  let items = loadItems();
  let savedIds = loadSavedIds();
  let filters = {
    query: '',
    status: 'all',
    category: 'all',
    building: 'all',
    sort: 'newest'
  };
  let activeModalItemId = null;

  function loadItems() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_ITEMS);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (_) {
      // ignore storage errors
    }
    return SAMPLE_ITEMS.slice();
  }

  function saveItems() {
    try {
      localStorage.setItem(STORAGE_KEY_ITEMS, JSON.stringify(items));
    } catch (_) {
      // ignore storage errors
    }
  }

  function loadSavedIds() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_SAVED);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return new Set(parsed);
      }
    } catch (_) {
      // ignore storage errors
    }
    return new Set();
  }

  function persistSavedIds() {
    try {
      localStorage.setItem(STORAGE_KEY_SAVED, JSON.stringify([...savedIds]));
    } catch (_) {
      // ignore storage errors
    }
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatDate(dateStr) {
    if (!dateStr) return 'Unknown date';
    const [y, m, d] = dateStr.split('-').map(Number);
    if (!y || !m || !d) return dateStr;
    const dt = new Date(y, m - 1, d);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const diff = Math.round((today - dt) / 86400000);
    if (diff === 0) return 'Today';
    if (diff === 1) return 'Yesterday';
    if (diff > 1 && diff < 7) return `${diff} days ago`;
    return dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  function statusLabel(status) {
    if (status === 'lost') return 'Lost';
    if (status === 'found') return 'Found';
    return 'Reunited';
  }

  function showToast(message, type = 'default') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type === 'success' ? 'success' : ''}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 3400);
  }

  function updateSavedCounts() {
    const count = [...savedIds].filter(id => items.some(i => i.id === id)).length;
    document.getElementById('saved-count-desktop').textContent = count;
    document.getElementById('saved-count-mobile').textContent = count;
  }

  function toggleSave(id) {
    if (savedIds.has(id)) {
      savedIds.delete(id);
      showToast('Removed from Saved items');
    } else {
      savedIds.add(id);
      showToast('Saved to your watchlist', 'success');
    }
    persistSavedIds();
    updateSavedCounts();
    renderRoute();
  }

  function getFilteredItems() {
    const q = filters.query.trim().toLowerCase();
    const list = items.filter(item => {
      if (filters.status !== 'all' && item.status !== filters.status) return false;
      if (filters.category !== 'all' && item.category !== filters.category) return false;
      if (filters.building !== 'all' && item.building !== filters.building) return false;
      if (q) {
        const hay = `${item.title} ${item.description} ${item.category} ${item.building} ${item.spot} ${item.color || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    list.sort((a, b) => {
      if (filters.sort === 'az') return a.title.localeCompare(b.title);
      if (filters.sort === 'oldest') return (a.date || '').localeCompare(b.date || '');
      return (b.date || '').localeCompare(a.date || '');
    });

    return list;
  }

  function renderCard(item) {
    const style = CATEGORY_STYLES[item.category] || CATEGORY_STYLES.Accessories;
    const isSaved = savedIds.has(item.id);
    const mediaContent = item.photo
      ? `<img src="${escapeHtml(item.photo)}" alt="${escapeHtml(item.title)}" />`
      : `<div style="color:${style.color}">${getCategoryIcon(item.category)}</div>`;

    return `
      <article class="item-card">
        <div class="card-media" style="background:${style.bg}" data-open-item="${escapeHtml(item.id)}">
          ${mediaContent}
          <span class="card-status-badge badge-${escapeHtml(item.status)}">${statusLabel(item.status)}</span>
          <button type="button" class="save-btn ${isSaved ? 'saved' : ''}" data-save-id="${escapeHtml(item.id)}" aria-label="${isSaved ? 'Remove from saved' : 'Save item'}" aria-pressed="${isSaved}">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
            </svg>
          </button>
        </div>
        <div class="card-body">
          <div class="card-category">${escapeHtml(item.category)}</div>
          <h3 class="card-title">
            <a href="#/item/${escapeHtml(item.id)}">${escapeHtml(item.title)}</a>
          </h3>
          <p class="card-desc">${escapeHtml(item.description)}</p>
          <div class="card-meta">
            <div class="meta-line">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
              </svg>
              <span>${escapeHtml(item.building)}</span>
            </div>
            <div class="meta-line">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              <span>${formatDate(item.date)}</span>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function renderBrowseView(main) {
    const lostCount = items.filter(i => i.status === 'lost').length;
    const foundCount = items.filter(i => i.status === 'found').length;
    const reunitedCount = items.filter(i => i.status === 'reunited').length;
    const filtered = getFilteredItems();

    main.innerHTML = `
      <section class="hero" aria-label="Campus lost and found overview">
        <div>
          <span class="hero-eyebrow">Westbrook Campus Network</span>
          <h1>Lost something on campus? Let’s get it back.</h1>
          <p>Search recent lost-and-found posts across libraries, dining halls, and dorms—or report an item in under a minute.</p>
          <div class="hero-actions">
            <a href="#/report?type=lost" class="btn btn-lost">Report Lost Item</a>
            <a href="#/report?type=found" class="btn btn-found">I Found Something</a>
            <a href="#/locations" class="btn btn-secondary">Drop-off Desks</a>
          </div>
        </div>
        <div class="stats-grid" aria-label="Current campus statistics">
          <div class="stat-card">
            <div class="stat-value lost">${lostCount}</div>
            <div class="stat-label">Active Lost</div>
          </div>
          <div class="stat-card">
            <div class="stat-value found">${foundCount}</div>
            <div class="stat-label">Active Found</div>
          </div>
          <div class="stat-card">
            <div class="stat-value reunited">${reunitedCount}</div>
            <div class="stat-label">Reunited</div>
          </div>
          <div class="stat-card">
            <div class="stat-value desks">${DROP_OFF_DESKS.length}</div>
            <div class="stat-label">Drop-off Desks</div>
          </div>
        </div>
      </section>

      <section class="controls-panel" aria-label="Search and filter listings">
        <div class="search-row">
          <div class="search-input-wrap">
            <svg class="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
            </svg>
            <input
              type="search"
              id="search-input"
              class="search-input"
              placeholder="Search items, colors, buildings (e.g., AirPods, Hydro Flask, Library)..."
              value="${escapeHtml(filters.query)}"
              aria-label="Search lost and found items"
            />
            ${filters.query ? '<button type="button" class="clear-search-btn" id="clear-search-btn" aria-label="Clear search">&times;</button>' : ''}
          </div>
          <select id="building-filter" class="select-control" aria-label="Filter by building">
            <option value="all">All Buildings</option>
            ${BUILDINGS.map(b => `<option value="${escapeHtml(b)}" ${filters.building === b ? 'selected' : ''}>${escapeHtml(b)}</option>`).join('')}
          </select>
          <select id="sort-select" class="select-control" aria-label="Sort items">
            <option value="newest" ${filters.sort === 'newest' ? 'selected' : ''}>Newest first</option>
            <option value="oldest" ${filters.sort === 'oldest' ? 'selected' : ''}>Oldest first</option>
            <option value="az" ${filters.sort === 'az' ? 'selected' : ''}>Title A–Z</option>
          </select>
        </div>

        <div class="filter-bar">
          <div class="pill-group" role="group" aria-label="Filter by status">
            ${['all', 'lost', 'found', 'reunited'].map(s => `
              <button type="button" class="pill ${filters.status === s ? `active status-${s}` : ''}" data-status="${s}">
                ${s === 'all' ? 'All' : statusLabel(s)}
              </button>
            `).join('')}
          </div>
          <div class="pill-group" role="group" aria-label="Filter by category">
            <button type="button" class="pill ${filters.category === 'all' ? 'active' : ''}" data-category="all">All Categories</button>
            ${CATEGORIES.map(c => `
              <button type="button" class="pill ${filters.category === c ? 'active' : ''}" data-category="${escapeHtml(c)}">${escapeHtml(c)}</button>
            `).join('')}
          </div>
        </div>
      </section>

      <div class="results-meta">
        <span>Showing <strong>${filtered.length}</strong> ${filtered.length === 1 ? 'item' : 'items'}</span>
        ${(filters.query || filters.status !== 'all' || filters.category !== 'all' || filters.building !== 'all')
          ? '<button type="button" class="link-btn" id="reset-filters-btn">Clear all filters</button>'
          : ''}
      </div>

      ${filtered.length > 0
        ? `<section class="items-grid" aria-label="Item listings">${filtered.map(renderCard).join('')}</section>`
        : `
          <div class="empty-state">
            <h2>No matching items found</h2>
            <p>Try adjusting your search or filters, or post a report so other students can keep an eye out.</p>
            <a href="#/report" class="btn btn-primary">Report an Item</a>
          </div>
        `}
    `;

    const searchInput = document.getElementById('search-input');
    searchInput.addEventListener('input', e => {
      filters.query = e.target.value;
      renderBrowseView(main);
      const nextInput = document.getElementById('search-input');
      nextInput.focus();
      nextInput.setSelectionRange(nextInput.value.length, nextInput.value.length);
    });

    const clearBtn = document.getElementById('clear-search-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        filters.query = '';
        renderBrowseView(main);
      });
    }

    document.getElementById('building-filter').addEventListener('change', e => {
      filters.building = e.target.value;
      renderBrowseView(main);
    });

    document.getElementById('sort-select').addEventListener('change', e => {
      filters.sort = e.target.value;
      renderBrowseView(main);
    });

    main.querySelectorAll('[data-status]').forEach(btn => {
      btn.addEventListener('click', () => {
        filters.status = btn.dataset.status;
        renderBrowseView(main);
      });
    });

    main.querySelectorAll('[data-category]').forEach(btn => {
      btn.addEventListener('click', () => {
        filters.category = btn.dataset.category;
        renderBrowseView(main);
      });
    });

    const resetFiltersBtn = document.getElementById('reset-filters-btn');
    if (resetFiltersBtn) {
      resetFiltersBtn.addEventListener('click', () => {
        filters = { query: '', status: 'all', category: 'all', building: 'all', sort: 'newest' };
        renderBrowseView(main);
      });
    }

    bindCardActions(main);
  }

  function renderDetailView(main, id) {
    const item = items.find(i => i.id === id);
    if (!item) {
      main.innerHTML = `
        <a href="#/browse" class="back-link">&larr; Back to Browse</a>
        <div class="empty-state">
          <h2>Item not found</h2>
          <p>This listing may have been removed or the link is outdated.</p>
          <a href="#/browse" class="btn btn-primary">Browse All Items</a>
        </div>
      `;
      return;
    }

    const style = CATEGORY_STYLES[item.category] || CATEGORY_STYLES.Accessories;
    const isSaved = savedIds.has(item.id);

    main.innerHTML = `
      <a href="#/browse" class="back-link">&larr; Back to Browse Listings</a>
      <article class="detail-layout">
        <div class="detail-media" style="background:${style.bg}">
          ${item.photo
            ? `<img src="${escapeHtml(item.photo)}" alt="${escapeHtml(item.title)}" />`
            : `<div style="color:${style.color}; transform: scale(1.6);">${getCategoryIcon(item.category)}</div>`}
          <span class="card-status-badge badge-${escapeHtml(item.status)}">${statusLabel(item.status)}</span>
        </div>

        <div class="detail-info">
          <div class="card-category">${escapeHtml(item.category)}</div>
          <h1>${escapeHtml(item.title)}</h1>
          <p class="detail-desc">${escapeHtml(item.description)}</p>

          <div class="detail-specs">
            <div class="spec-box">
              <div class="spec-label">Building</div>
              <div class="spec-value">${escapeHtml(item.building)}</div>
            </div>
            <div class="spec-box">
              <div class="spec-label">Exact Spot</div>
              <div class="spec-value">${escapeHtml(item.spot || 'Not specified')}</div>
            </div>
            <div class="spec-box">
              <div class="spec-label">Date</div>
              <div class="spec-value">${formatDate(item.date)} (${escapeHtml(item.date)})</div>
            </div>
            <div class="spec-box">
              <div class="spec-label">Color / Detail</div>
              <div class="spec-value">${escapeHtml(item.color || 'Not specified')}</div>
            </div>
            <div class="spec-box">
              <div class="spec-label">Posted By</div>
              <div class="spec-value">${escapeHtml(item.reporterName)}</div>
            </div>
            <div class="spec-box">
              <div class="spec-label">Listing ID</div>
              <div class="spec-value">${escapeHtml(item.id.toUpperCase())}</div>
            </div>
          </div>

          <div class="handover-box">
            <strong>Handover / Pickup Info:</strong> ${escapeHtml(item.handover || 'Message the poster to coordinate pickup on campus.')}
          </div>

          <div class="detail-actions">
            ${item.status !== 'reunited'
              ? `<button type="button" class="btn btn-primary" id="open-contact-btn">${item.status === 'found' ? 'Claim This Item' : 'I Found This Item'}</button>`
              : ''}
            <button type="button" class="btn btn-secondary" id="detail-save-btn">
              ${isSaved ? 'Saved' : 'Save Item'}
            </button>
            <button type="button" class="btn btn-secondary" id="toggle-reunited-btn">
              ${item.status === 'reunited' ? 'Reopen Listing' : 'Mark as Reunited'}
            </button>
          </div>
        </div>
      </article>
    `;

    const contactBtn = document.getElementById('open-contact-btn');
    if (contactBtn) {
      contactBtn.addEventListener('click', () => openContactModal(item));
    }

    document.getElementById('detail-save-btn').addEventListener('click', () => toggleSave(item.id));

    document.getElementById('toggle-reunited-btn').addEventListener('click', () => {
      if (item.status === 'reunited') {
        item.status = 'found';
        showToast('Listing reopened as Found');
      } else {
        item.status = 'reunited';
        showToast('Awesome! Marked as Reunited', 'success');
      }
      saveItems();
      renderDetailView(main, item.id);
    });
  }

  function renderReportView(main, initialType = 'lost') {
    let reportType = initialType === 'found' ? 'found' : 'lost';
    let photoDataUrl = '';
    const today = new Date().toISOString().slice(0, 10);

    function draw() {
      main.innerHTML = `
        <div class="page-header">
          <h1>Report an Item</h1>
          <p>Share a few details so fellow Westbrook students can help get it back to its owner.</p>
        </div>

        <form class="form-card" id="report-form" novalidate>
          <div class="type-toggle" role="group" aria-label="Report type">
            <button type="button" class="type-option ${reportType === 'lost' ? 'active-lost' : ''}" data-report-type="lost">
              <strong>I Lost an Item</strong>
              <span>Alert campus that something is missing</span>
            </button>
            <button type="button" class="type-option ${reportType === 'found' ? 'active-found' : ''}" data-report-type="found">
              <strong>I Found an Item</strong>
              <span>Help return a belonging you spotted</span>
            </button>
          </div>

          <div class="form-grid">
            <div class="field field-full">
              <label for="item-title">Item Name <span class="req">*</span></label>
              <input type="text" id="item-title" name="title" placeholder="e.g., Black North Face Backpack, AirPods Case" required />
            </div>

            <div class="field">
              <label for="item-category">Category <span class="req">*</span></label>
              <select id="item-category" name="category" required>
                ${CATEGORIES.map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('')}
              </select>
            </div>

            <div class="field">
              <label for="item-date">Date ${reportType === 'lost' ? 'Lost' : 'Found'} <span class="req">*</span></label>
              <input type="date" id="item-date" name="date" value="${today}" max="${today}" required />
            </div>

            <div class="field">
              <label for="item-building">Campus Building / Zone <span class="req">*</span></label>
              <select id="item-building" name="building" required>
                ${BUILDINGS.map(b => `<option value="${escapeHtml(b)}">${escapeHtml(b)}</option>`).join('')}
              </select>
            </div>

            <div class="field">
              <label for="item-spot">Specific Spot</label>
              <input type="text" id="item-spot" name="spot" placeholder="e.g., 2nd floor table near printer" />
            </div>

            <div class="field field-full">
              <label for="item-color">Color / Brand / Distinguishing Mark</label>
              <input type="text" id="item-color" name="color" placeholder="e.g., Matte black, small scratch on lid, frog sticker" />
            </div>

            <div class="field field-full">
              <label for="item-description">Description <span class="req">*</span></label>
              <textarea id="item-description" name="description" rows="4" placeholder="Include helpful details without giving away secret proof of ownership." required></textarea>
            </div>

            <div class="field field-full">
              <label for="item-photo">Photo (optional)</label>
              <input type="file" id="item-photo" accept="image/*" />
              <span class="field-hint">Images stay in your browser for this prototype.</span>
              <div id="photo-preview-wrap"></div>
            </div>

            ${reportType === 'found' ? `
              <div class="field field-full">
                <label for="item-handover">Where is the item right now?</label>
                <select id="item-handover" name="handover">
                  <option value="Kept with me — message to arrange campus pickup.">Keeping it with me for now</option>
                  <option value="Turned in at Main Library Front Desk.">Dropped off at Main Library Front Desk</option>
                  <option value="Dropped off at Student Union Welcome Center.">Dropped off at Student Union Welcome Center</option>
                  <option value="Turned in at Rec Center Equipment Desk.">Dropped off at Rec Center Equipment Desk</option>
                  <option value="Dropped off at Campus Safety & Security (Alder Hall 102).">Dropped off at Campus Safety (Alder Hall 102)</option>
                </select>
              </div>
            ` : ''}

            <div class="field">
              <label for="reporter-name">Your Name <span class="req">*</span></label>
              <input type="text" id="reporter-name" name="reporterName" placeholder="e.g., Alex Morgan" required />
            </div>

            <div class="field">
              <label for="reporter-email">Campus Email <span class="req">*</span></label>
              <input type="email" id="reporter-email" name="reporterEmail" placeholder="you@westbrook.edu" required />
            </div>
          </div>

          <div id="form-error" style="color: var(--lost); font-size: 0.88rem; font-weight: 600; margin-top: 14px;" role="alert"></div>

          <div class="form-actions">
            <a href="#/browse" class="btn btn-secondary">Cancel</a>
            <button type="submit" class="btn ${reportType === 'lost' ? 'btn-lost' : 'btn-found'}">
              Post ${reportType === 'lost' ? 'Lost' : 'Found'} Item
            </button>
          </div>
        </form>
      `;

      main.querySelectorAll('[data-report-type]').forEach(btn => {
        btn.addEventListener('click', () => {
          reportType = btn.dataset.reportType;
          draw();
        });
      });

      document.getElementById('item-photo').addEventListener('change', e => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = ev => {
          photoDataUrl = ev.target.result;
          document.getElementById('photo-preview-wrap').innerHTML =
            `<img class="photo-preview" src="${escapeHtml(photoDataUrl)}" alt="Preview of uploaded item" />`;
        };
        reader.readAsDataURL(file);
      });

      document.getElementById('report-form').addEventListener('submit', e => {
        e.preventDefault();
        const form = e.currentTarget;
        const title = form.title.value.trim();
        const description = form.description.value.trim();
        const reporterName = form.reporterName.value.trim();
        const reporterEmail = form.reporterEmail.value.trim();
        const errorEl = document.getElementById('form-error');

        if (!title || !description || !reporterName || !reporterEmail) {
          errorEl.textContent = 'Please fill out all required fields marked with *.';
          return;
        }
        if (!reporterEmail.includes('@')) {
          errorEl.textContent = 'Please enter a valid campus email address.';
          return;
        }

        const newItem = {
          id: `cf-${Date.now().toString().slice(-6)}`,
          status: reportType,
          title,
          category: form.category.value,
          building: form.building.value,
          spot: form.spot.value.trim() || 'General area',
          date: form.date.value || today,
          color: form.color.value.trim() || 'Not specified',
          description,
          reporterName,
          reporterEmail,
          handover: reportType === 'found'
            ? form.handover.value
            : 'Please send a message via CampusFind if you have seen this item.',
          photo: photoDataUrl || ''
        };

        items.unshift(newItem);
        saveItems();
        showToast(`${statusLabel(reportType)} item posted!`, 'success');
        window.location.hash = `#/item/${newItem.id}`;
      });
    }

    draw();
  }

  function renderSavedView(main) {
    const savedItems = items.filter(i => savedIds.has(i.id));
    main.innerHTML = `
      <div class="page-header">
        <h1>Saved Items</h1>
        <p>Keep track of listings you want to check back on.</p>
      </div>
      ${savedItems.length > 0
        ? `<section class="items-grid" aria-label="Saved item listings">${savedItems.map(renderCard).join('')}</section>`
        : `
          <div class="empty-state">
            <h2>No saved items yet</h2>
            <p>Tap the heart icon on any listing to save it here for quick access.</p>
            <a href="#/browse" class="btn btn-primary">Browse Listings</a>
          </div>
        `}
    `;
    bindCardActions(main);
  }

  function renderLocationsView(main) {
    main.innerHTML = `
      <div class="page-header">
        <h1>Campus Drop-off Desks</h1>
        <p>Found something valuable? Turn it in at any official Westbrook University lost-and-found desk.</p>
      </div>
      <section class="locations-grid" aria-label="Campus drop-off locations">
        ${DROP_OFF_DESKS.map(desk => `
          <article class="location-card">
            <h2>${escapeHtml(desk.name)}</h2>
            <div class="location-room">${escapeHtml(desk.room)}</div>
            <div class="location-meta">
              <div><strong>Hours:</strong> ${escapeHtml(desk.hours)}</div>
              <div><strong>Phone:</strong> ${escapeHtml(desk.phone)}</div>
              <div><strong>Email:</strong> ${escapeHtml(desk.email)}</div>
              <div style="margin-top:4px; color: var(--text-muted);">${escapeHtml(desk.note)}</div>
            </div>
          </article>
        `).join('')}
      </section>
    `;
  }

  function bindCardActions(container) {
    container.querySelectorAll('[data-save-id]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        toggleSave(btn.dataset.saveId);
      });
    });

    container.querySelectorAll('[data-open-item]').forEach(el => {
      el.addEventListener('click', () => {
        window.location.hash = `#/item/${el.dataset.openItem}`;
      });
    });
  }

  function openContactModal(item) {
    activeModalItemId = item.id;
    document.getElementById('contact-modal-title').textContent =
      item.status === 'found' ? 'Claim This Item' : 'Contact Owner';
    document.getElementById('contact-modal-item-name').textContent = item.title;
    document.getElementById('contact-form').reset();
    document.getElementById('contact-modal').hidden = false;
    document.getElementById('contact-sender-name').focus();
  }

  function closeContactModal() {
    activeModalItemId = null;
    document.getElementById('contact-modal').hidden = true;
  }

  function updateActiveNav(route) {
    document.querySelectorAll('[data-route]').forEach(link => {
      link.classList.toggle('active', link.dataset.route === route);
    });
  }

  function closeMobileMenu() {
    const mobileNav = document.getElementById('mobile-nav');
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    mobileNav.hidden = true;
    toggleBtn.setAttribute('aria-expanded', 'false');
  }

  function renderRoute() {
    const rawHash = window.location.hash || '#/browse';
    const [pathPart, queryPart] = rawHash.replace(/^#/, '').split('?');
    const parts = pathPart.split('/').filter(Boolean);
    const route = parts[0] || 'browse';
    const params = new URLSearchParams(queryPart || '');
    const main = document.getElementById('main-content');

    closeMobileMenu();
    updateSavedCounts();

    if (route === 'report') {
      updateActiveNav('report');
      renderReportView(main, params.get('type') || 'lost');
    } else if (route === 'saved') {
      updateActiveNav('saved');
      renderSavedView(main);
    } else if (route === 'locations') {
      updateActiveNav('locations');
      renderLocationsView(main);
    } else if (route === 'item' && parts[1]) {
      updateActiveNav('browse');
      renderDetailView(main, parts[1]);
    } else {
      updateActiveNav('browse');
      renderBrowseView(main);
    }
  }

  // Global listeners
  window.addEventListener('hashchange', () => {
    renderRoute();
    window.scrollTo({ top: 0, behavior: 'instant' });
  });

  document.getElementById('mobile-menu-toggle').addEventListener('click', () => {
    const mobileNav = document.getElementById('mobile-nav');
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const willOpen = mobileNav.hidden;
    mobileNav.hidden = !willOpen;
    toggleBtn.setAttribute('aria-expanded', String(willOpen));
  });

  document.getElementById('close-contact-modal').addEventListener('click', closeContactModal);
  document.getElementById('cancel-contact-modal').addEventListener('click', closeContactModal);
  document.getElementById('contact-modal').addEventListener('click', e => {
    if (e.target.id === 'contact-modal') closeContactModal();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !document.getElementById('contact-modal').hidden) {
      closeContactModal();
    }
  });

  document.getElementById('contact-form').addEventListener('submit', e => {
    e.preventDefault();
    const item = items.find(i => i.id === activeModalItemId);
    closeContactModal();
    showToast(`Message sent to ${item ? item.reporterName : 'poster'} (demo)!`, 'success');
  });

  document.getElementById('reset-demo-btn').addEventListener('click', () => {
    items = SAMPLE_ITEMS.slice();
    savedIds = new Set();
    saveItems();
    persistSavedIds();
    showToast('Demo data reset to original sample listings');
    window.location.hash = '#/browse';
    renderRoute();
  });

  // Initial render
  renderRoute();
})();
